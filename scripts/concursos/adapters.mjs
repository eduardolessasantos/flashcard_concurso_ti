/**
 * Adaptadores isolados de coleta para o pipeline de 3 camadas:
 * - Camada 1 (Descoberta): PCI Concursos, Ache Concursos, Google News segmentado, RSS editoriais
 * - Camada 2 (Confirmação Oficial): Querido Diário (OKBR), FGV, FCC, Cebraspe (parser pronto), DOU (Dados Abertos XML/JSON)
 *
 * Princípios:
 * - Todos os parsers são funções puras (testáveis offline com fixtures).
 * - Cada fonte roda isolada: timeout/403/5xx em uma fonte nunca quebra o pipeline.
 * - Nunca copia textos extensos de terceiros (apenas título, metadados objetivos e snippet curto de referência).
 */

import fs from 'node:fs';
import path from 'node:path';
import {
  PUBLIC_SOURCES,
  TARGET_ORGANS,
  classifySourceUrlTier,
  getActiveSources,
} from './sources.mjs';
import { fetchWithCacheAndRetry } from './http-cache.mjs';

export const TI_KEYWORDS_REGEX =
  /\b(tecnologia da informa[cç][aã]o|analista de ti|t[eé]cnico em ti|t[eé]cnico de ti|analista de sistemas|desenvolvimento de sistemas|desenvolvedor|engenheiro de software|engenharia de software|ci[eê]ncia de dados|cientista de dados|engenheiro de dados|seguran[cç]a da informa[cç][aã]o|infraestrutura de ti|banco de dados|redes de computadores|suporte t[eé]cnico|inform[aá]tica|processamento de dados|computa[cç][aã]o|especialista em ti|auditor de ti|perito criminal.*inform[aá]tica|dataprev|serpro|prodesp|prodam|celepar|procergs|prodemge|ciber(?:seguran[cç]a|n[eé]tica)|devops|sistemas de informa[cç][aã]o)\b/i;

export const CONCURSO_KEYWORDS_REGEX =
  /\b(concurso|edital|inscri[cç][oõ]es|banca|vagas|processo seletivo|retifica[cç][aã]o|prorroga[cç][aã]o|comiss[aã]o formada|autorizado|sele[cç][aã]o p[uú]blica|homologa[cç][aã]o)\b/i;

export const GENERIC_ROUNDUP_REGEX =
  /(concursos abertos|concursos previstos|concursos p[uú]blicos \d{4}|concursos(?: de)? ti(?: \d{4})?|editais previstos|calend[aá]rio de concursos|confira os editais|lista de concursos|melhores concursos|concursos em \w+ com \d+|oportunidades nesta semana|edital hoje|concursos com inscri[cç][oõ]es abertas|ranking de concursos|panorama de concursos|saiba quais concursos|veja os concursos|vagas em todo o pa[ií]s|diversos [oó]rg[aã]os|v[aá]rios [oó]rg[aã]os|estados e prefeituras|guia completo de concursos)/i;

export const AUXILIARY_SUBNEWS_REGEX =
  /\b(gabarito|gabaritos|resultado preliminar|resultado final|homologa[cç][aã]o final|locais? de prova|local de prova|cart[aã]o de confirma[cç][aã]o|caderno de provas|cadernos? de quest[oõ]es|prova comentada|corre[cç][aã]o da prova|nota de corte|classifica[cç][aã]o preliminar|recursos? contra o gabarito|curso de forma[cç][aã]o|heteroidentifica[cç][aã]o|nomea[cç][aã]o|convoca[cç][aã]o para posse)\b/i;

export function decodeHtmlEntities(input) {
  if (!input) return '';
  return String(input)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&ndash;/gi, '–')
    .replace(/&mdash;/gi, '—')
    .replace(/&aacute;/gi, 'á')
    .replace(/&eacute;/gi, 'é')
    .replace(/&iacute;/gi, 'í')
    .replace(/&oacute;/gi, 'ó')
    .replace(/&uacute;/gi, 'ú')
    .replace(/&atilde;/gi, 'ã')
    .replace(/&otilde;/gi, 'õ')
    .replace(/&ccedil;/gi, 'ç')
    .replace(/&#(\d+);/g, (_, code) => {
      const num = Number(code);
      return Number.isFinite(num) ? String.fromCharCode(num) : '';
    })
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const num = parseInt(hex, 16);
      return Number.isFinite(num) ? String.fromCharCode(num) : '';
    });
}

export function stripHtml(input) {
  return decodeHtmlEntities(String(input || ''))
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizeText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function resolveSafeHttpUrl(href, baseUrl) {
  const raw = String(href || '').trim();
  if (!raw || raw.startsWith('#') || /^javascript:/i.test(raw) || /^mailto:/i.test(raw)) {
    return '';
  }
  try {
    const resolved = baseUrl ? new URL(raw, baseUrl) : new URL(raw);
    if (!['http:', 'https:'].includes(resolved.protocol)) return '';
    return resolved.toString();
  } catch {
    return '';
  }
}

export function extractDeadlineHint(text) {
  const clean = String(text || '');
  const match = clean.match(
    /(?:at[eé]|prorrogad[ao]s?\s+at[eé]|prazo(?:\s+de\s+inscri[cç][aã]o)?(?:\s+at[eé])?)\s*(\d{2}\/\d{2}\/\d{4})/i
  );
  if (match) return match[1];
  const anyDate = clean.match(/\b(\d{2}\/\d{2}\/20\d{2})\b/);
  return anyDate ? anyDate[1] : '';
}

export function inferStatusHint(text) {
  const norm = normalizeText(text);
  if (/\b(inscricoes abertas|inscricoes prorrogadas|inscricao aberta|abertas as inscricoes)\b/.test(norm)) {
    return 'Inscrições Abertas';
  }
  if (/\b(edital publicado|saiu o edital|edital de abertura|abre concurso|abre processo seletivo|edital n)\b/.test(norm)) {
    return 'Edital Publicado';
  }
  if (/\b(banca definida|banca escolhida|banca contratada|dispensa de licitacao|extrato de contrato|edital iminente)\b/.test(norm)) {
    return 'Edital Iminente';
  }
  if (/\b(autorizado|autorizacao do concurso|comissao formada|comissao instituida)\b/.test(norm)) {
    return 'Autorizado';
  }
  return 'Previsto';
}

export function matchesTargetOrgan(text) {
  const norm = normalizeText(text);
  if (!norm) return null;
  for (const organ of TARGET_ORGANS) {
    for (const alias of organ.aliases) {
      const cleanAlias = normalizeText(alias);
      if (!cleanAlias) continue;
      const pattern = new RegExp(`(?:^|\\s)${cleanAlias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:\\s|$)`);
      if (pattern.test(norm)) {
        return organ;
      }
    }
  }
  return null;
}

function makeBaseSignal(source, overrides) {
  const link = overrides.link || '';
  const tierInfo = classifySourceUrlTier(link);
  return {
    sourceId: source.id || 'unknown',
    source: source.name || 'Fonte pública',
    sourceRole: source.role || 'discover',
    sourceTrust: typeof source.trust === 'number' ? source.trust : 50,
    sourceScope: source.scope || 'geral',
    title: String(overrides.title || '').trim(),
    link,
    officialUrl: overrides.officialUrl || (tierInfo.isOfficial ? link : ''),
    evidenceUrl: overrides.evidenceUrl || (tierInfo.isOfficial ? link : ''),
    pubDate: String(overrides.pubDate || '').trim(),
    snippet: String(overrides.snippet || '').trim().slice(0, 520),
    orgaoHint: String(overrides.orgaoHint || '').trim(),
    bancaHint: String(overrides.bancaHint || '').trim(),
    ufHint: String(overrides.ufHint || '').trim(),
    deadlineHint: String(overrides.deadlineHint || '').trim(),
    statusHint: String(overrides.statusHint || '').trim(),
    isRectification: Boolean(overrides.isRectification),
    hasExplicitTiEvidence:
      typeof overrides.hasExplicitTiEvidence === 'boolean'
        ? overrides.hasExplicitTiEvidence
        : TI_KEYWORDS_REGEX.test(`${overrides.title || ''} ${overrides.snippet || ''}`),
    verificationTier:
      overrides.verificationTier ||
      (tierInfo.tier === 'official'
        ? 'confirmed_official'
        : tierInfo.tier === 'banca'
          ? 'confirmed_banca'
          : 'unconfirmed'),
  };
}

// ============================================================================
// PARSERS DE DESCOBERTA (CAMADA 1)
// ============================================================================

export function parsePciInformaticaHtml(html, source) {
  const items = [];
  const seen = new Set();
  const maxItems = source?.maxItems || 20;

  // Formato 1: blocos div.ca (cards de vagas/concursos)
  const blockRegex = /<div[^>]+class="[^"]*\bca\b[^"]*"[^>]*>([\s\S]*?)<\/div>\s*<\/div>/gi;
  let match;
  while ((match = blockRegex.exec(html)) !== null && items.length < maxItems) {
    const block = match[1];
    const linkMatch = block.match(/<a[^>]+href="(https?:\/\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/i);
    if (!linkMatch) continue;
    const link = resolveSafeHttpUrl(linkMatch[1]);
    const title = stripHtml(linkMatch[2]);
    if (!title || !link || title.length < 4 || seen.has(link)) continue;
    if (GENERIC_ROUNDUP_REGEX.test(title) || AUXILIARY_SUBNEWS_REGEX.test(title)) continue;

    seen.add(link);
    const fullText = stripHtml(block).slice(0, 420);
    items.push(
      makeBaseSignal(source, {
        title,
        link,
        snippet: fullText,
        orgaoHint: title,
        deadlineHint: extractDeadlineHint(fullText),
        statusHint: inferStatusHint(`${title} ${fullText}`),
        verificationTier: 'unconfirmed',
      })
    );
  }

  // Formato 2: listagem de notícias em /concursos/informatica/ (<a href=".../noticias/..." title="...">)
  const anchorRegex =
    /<a\b([^>]*href="(https?:\/\/(?:www\.)?pciconcursos\.com\.br\/noticias\/[^"]+)"[^>]*)>([\s\S]*?)<\/a>/gi;
  while ((match = anchorRegex.exec(html)) !== null && items.length < maxItems) {
    const attrs = match[1] || '';
    const link = resolveSafeHttpUrl(match[2]);
    const title = stripHtml(match[3]);
    const titleAttr = decodeHtmlEntities((attrs.match(/\btitle="([^"]+)"/i) || [])[1] || '').trim();
    if (!title || !link || title.length < 6 || seen.has(link)) continue;
    if (GENERIC_ROUNDUP_REGEX.test(title) || AUXILIARY_SUBNEWS_REGEX.test(title)) continue;

    const snippet = (titleAttr || title).slice(0, 420);
    const combined = `${title} ${snippet}`;
    const organMatch = matchesTargetOrgan(combined);
    const hasTiSignal =
      TI_KEYWORDS_REGEX.test(combined) || Boolean(organMatch && organMatch.scope === 'empresa-ti');
    if (!hasTiSignal) continue;

    seen.add(link);
    items.push(
      makeBaseSignal(source, {
        title,
        link,
        snippet,
        orgaoHint: organMatch?.name || title.split(/[-–:]/)[0].trim(),
        deadlineHint: extractDeadlineHint(combined),
        statusHint: inferStatusHint(combined),
        hasExplicitTiEvidence: true,
        verificationTier: 'unconfirmed',
      })
    );
  }

  return items;
}

export function parseRssItems(xml, source) {
  const items = [];
  const itemRegex = /<item\b[^>]*>([\s\S]*?)<\/item>/gi;
  let match;
  const maxItems = source?.maxItems || 15;

  while ((match = itemRegex.exec(xml)) !== null) {
    const block = match[1];
    const rawTitle = (block.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '';
    const rawLink = (block.match(/<link\b[^>]*>([\s\S]*?)<\/link>/i) || [])[1] || '';
    const rawDate = (block.match(/<pubDate\b[^>]*>([\s\S]*?)<\/pubDate>/i) || [])[1] || '';
    const rawDesc = (block.match(/<description\b[^>]*>([\s\S]*?)<\/description>/i) || [])[1] || '';
    const rawContent =
      (block.match(/<content:encoded\b[^>]*>([\s\S]*?)<\/content:encoded>/i) || [])[1] || '';
    const rawSourceTag = (block.match(/<source\b[^>]*>([\s\S]*?)<\/source>/i) || [])[1] || '';

    const title = stripHtml(rawTitle);
    const link = resolveSafeHttpUrl(stripHtml(rawLink));
    const descText = stripHtml(rawDesc);
    const contentText = stripHtml(rawContent);
    const description = (contentText.length > descText.length ? contentText : descText).slice(0, 420);
    const pubDate = stripHtml(rawDate);
    const publisherHint = stripHtml(rawSourceTag);

    if (!title || !link) continue;
    if (GENERIC_ROUNDUP_REGEX.test(title) || AUXILIARY_SUBNEWS_REGEX.test(title)) continue;

    const combined = `${title} ${description}`;
    const isGoogleNews = source?.type === 'rss-google-news';
    if (!isGoogleNews) {
      if (!TI_KEYWORDS_REGEX.test(combined) || !CONCURSO_KEYWORDS_REGEX.test(combined)) {
        continue;
      }
    } else if (!CONCURSO_KEYWORDS_REGEX.test(combined)) {
      continue;
    }

    const organMatch = matchesTargetOrgan(combined);
    items.push(
      makeBaseSignal(source, {
        title,
        link,
        pubDate,
        snippet: publisherHint ? `${description} (Publicado em: ${publisherHint})`.trim() : description,
        orgaoHint: organMatch?.name || '',
        deadlineHint: extractDeadlineHint(combined),
        statusHint: inferStatusHint(combined),
        isRectification: /\b(retifica[cç][aã]o|prorroga[cç][aã]o|reabertura)\b/i.test(combined),
        verificationTier: 'unconfirmed',
      })
    );

    if (items.length >= maxItems) break;
  }

  return items;
}

export function parseAcheConcursosHtml(html, source) {
  const items = [];
  const seen = new Set();
  const maxItems = source?.maxItems || 15;
  const linkRegex = /<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match;

  while ((match = linkRegex.exec(html)) !== null && items.length < maxItems) {
    const link = resolveSafeHttpUrl(match[1], 'https://www.acheconcursos.com.br/');
    const title = stripHtml(match[2]);
    if (!link || !title || title.length < 12) continue;
    if (!/acheconcursos\.com\.br\/concursos-[a-z-]+\//i.test(link)) continue;
    if (seen.has(link)) continue;
    if (GENERIC_ROUNDUP_REGEX.test(title) || AUXILIARY_SUBNEWS_REGEX.test(title)) continue;

    const organMatch = matchesTargetOrgan(title);
    const isTi = TI_KEYWORDS_REGEX.test(title) || Boolean(organMatch && organMatch.scope === 'empresa-ti');
    if (!isTi) continue;

    seen.add(link);
    items.push(
      makeBaseSignal(source, {
        title,
        link,
        snippet: title,
        orgaoHint: organMatch?.name || '',
        deadlineHint: extractDeadlineHint(title),
        statusHint: inferStatusHint(title),
        isRectification: /\b(retifica[cç][aã]o|prorroga[cç][aã]o)\b/i.test(title),
        verificationTier: 'unconfirmed',
      })
    );
  }

  return items;
}

// ============================================================================
// PARSERS DE CONFIRMAÇÃO OFICIAL (CAMADA 2)
// ============================================================================

export function parseQueridoDiarioJson(payload, source) {
  const data = typeof payload === 'string' ? JSON.parse(payload) : payload;
  const gazettes = Array.isArray(data?.gazettes) ? data.gazettes : [];
  const items = [];
  const seen = new Set();
  const maxItems = source?.maxItems || 20;

  for (const gazette of gazettes) {
    if (items.length >= maxItems) break;
    const territory = String(gazette.territory_name || '').trim();
    const uf = String(gazette.state_code || '').trim().toUpperCase();
    const date = String(gazette.date || '').trim();
    const officialUrl = resolveSafeHttpUrl(gazette.url || gazette.txt_url || '');
    const excerpts = Array.isArray(gazette.excerpts)
      ? gazette.excerpts.map((e) => stripHtml(e)).filter(Boolean)
      : [];
    const snippet = excerpts.join(' ... ').slice(0, 500);

    if (!territory || !officialUrl || !snippet) continue;
    if (!CONCURSO_KEYWORDS_REGEX.test(snippet)) continue;
    if (!TI_KEYWORDS_REGEX.test(snippet)) continue;
    if (AUXILIARY_SUBNEWS_REGEX.test(snippet) && !/\b(edital de abertura|inscri[cç][oõ]es abertas|prorroga[cç][aã]o das inscri[cç][oõ]es|retifica[cç][aã]o)\b/i.test(snippet)) {
      continue;
    }

    const dedupKey = `${normalizeText(territory)}::${uf}::${date}::${officialUrl}`;
    if (seen.has(dedupKey)) continue;
    seen.add(dedupKey);

    const isRectification =
      /\b(retifica[cç][aã]o|retificad[ao]s?|prorroga[cç][aã]o|prorrogad[ao]s?|reabertura)\b/i.test(
        snippet
      );
    const orgaoLabel = `Prefeitura de ${territory}${uf ? ` (${uf})` : ''}`;

    items.push(
      makeBaseSignal(source, {
        title: `Diário Oficial de ${territory}${uf ? `/${uf}` : ''} — ${isRectification ? 'Retificação/Prorrogação' : 'Edital de Concurso TI'}`,
        link: officialUrl,
        officialUrl,
        evidenceUrl: officialUrl,
        pubDate: date,
        snippet,
        orgaoHint: orgaoLabel,
        ufHint: uf,
        deadlineHint: extractDeadlineHint(snippet),
        statusHint: inferStatusHint(snippet),
        isRectification,
        verificationTier: 'confirmed_official',
      })
    );
  }

  return items;
}

export function parseFgvConcursosHtml(html, source) {
  const items = [];
  const seen = new Set();
  const maxItems = source?.maxItems || 25;
  const linkRegex = /<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match;

  while ((match = linkRegex.exec(html)) !== null && items.length < maxItems) {
    const rawHref = match[1].trim();
    if (!rawHref || rawHref.includes('#') || /nosso-portfolio|fale-conosco|politica|trabalhe/i.test(rawHref)) {
      continue;
    }
    if (!/^\/(?:concursos\/[a-z0-9_-]+|cpnu[a-z0-9_-]*)/i.test(rawHref) && !/conhecimento\.fgv\.br\/concursos\/[a-z0-9_-]+/i.test(rawHref)) {
      continue;
    }

    const link = resolveSafeHttpUrl(rawHref, 'https://conhecimento.fgv.br/');
    const title = stripHtml(match[2]);
    if (!link || !title || title.length < 6) continue;
    if (seen.has(link)) continue;
    if (AUXILIARY_SUBNEWS_REGEX.test(title)) continue;

    const organMatch = matchesTargetOrgan(title);
    const hasExplicitTi =
      TI_KEYWORDS_REGEX.test(title) || Boolean(organMatch && organMatch.scope === 'empresa-ti');
    const isRelevant = hasExplicitTi || Boolean(organMatch) || /tribunal|fazenda|sefaz|controladoria|defensoria|minist[eé]rio p[uú]blico|prefeitura|secretaria|banco|pol[ií]cia|assembleia|c[aâ]mara/i.test(title);
    if (!isRelevant) continue;

    seen.add(link);
    items.push(
      makeBaseSignal(source, {
        title,
        link,
        officialUrl: link,
        evidenceUrl: link,
        snippet: `Portal oficial da banca FGV Conhecimento: ${title}.`,
        orgaoHint: organMatch?.name || title.replace(/^Concurso P[uú]blico\s+(?:para\s+(?:o|a)\s+)?/i, '').trim(),
        bancaHint: 'FGV',
        deadlineHint: extractDeadlineHint(title),
        statusHint: 'Edital Publicado',
        isRectification: /\bretifica[cç][aã]o\b/i.test(title),
        hasExplicitTiEvidence: hasExplicitTi,
        verificationTier: 'confirmed_banca',
      })
    );
  }

  return items;
}

export function parseFccConcursosHtml(html, source) {
  const items = [];
  const seen = new Set();
  const maxItems = source?.maxItems || 25;
  const linkRegex = /<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match;

  while ((match = linkRegex.exec(html)) !== null && items.length < maxItems) {
    const rawHref = match[1].trim();
    if (!/\/concursos\/[a-z0-9_-]+\/index\.html/i.test(rawHref)) continue;

    const link = resolveSafeHttpUrl(rawHref, 'https://www.concursosfcc.com.br/');
    const title = stripHtml(match[2]);
    if (!link || !title || title.length < 5) continue;
    if (seen.has(link)) continue;
    if (AUXILIARY_SUBNEWS_REGEX.test(title)) continue;

    const organMatch = matchesTargetOrgan(title);
    const hasExplicitTi =
      TI_KEYWORDS_REGEX.test(title) || Boolean(organMatch && organMatch.scope === 'empresa-ti');
    seen.add(link);
    items.push(
      makeBaseSignal(source, {
        title,
        link,
        officialUrl: link,
        evidenceUrl: link,
        snippet: `Portal oficial da banca FCC: ${title}.`,
        orgaoHint: organMatch?.name || title.split(' - ')[0].trim(),
        bancaHint: 'FCC',
        deadlineHint: extractDeadlineHint(title),
        statusHint: 'Edital Publicado',
        isRectification: /\bretifica[cç][aã]o\b/i.test(title),
        hasExplicitTiEvidence: hasExplicitTi,
        verificationTier: 'confirmed_banca',
      })
    );
  }

  return items;
}

export function parseCebraspeConcursosHtml(rawContent, source) {
  const items = [];
  const seen = new Set();
  const maxItems = source?.maxItems || 20;
  const trimmed = String(rawContent || '').trim();

  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed);
      const list = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.concursos) ? parsed.concursos : [];
      for (const entry of list) {
        if (items.length >= maxItems) break;
        const title = stripHtml(entry.titulo || entry.nome || entry.descricao || '');
        const link = resolveSafeHttpUrl(entry.url || entry.link || '', 'https://www.cebraspe.org.br/');
        if (!title || !link || seen.has(link)) continue;
        seen.add(link);
        const organMatch = matchesTargetOrgan(title);
        items.push(
          makeBaseSignal(source, {
            title,
            link,
            officialUrl: link,
            evidenceUrl: link,
            snippet: stripHtml(entry.resumo || entry.situacao || `Portal oficial Cebraspe: ${title}`),
            orgaoHint: organMatch?.name || title,
            bancaHint: 'Cebraspe',
            deadlineHint: extractDeadlineHint(String(entry.prazo || entry.resumo || '')),
            statusHint: inferStatusHint(`${title} ${entry.situacao || ''}`),
            verificationTier: 'confirmed_banca',
          })
        );
      }
      return items;
    } catch {
      return [];
    }
  }

  const linkRegex = /<a[^>]+href=["']([^"']*\/concursos\/[a-z0-9_-]+[^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match;
  while ((match = linkRegex.exec(trimmed)) !== null && items.length < maxItems) {
    const link = resolveSafeHttpUrl(match[1], 'https://www.cebraspe.org.br/');
    const title = stripHtml(match[2]);
    if (!link || !title || title.length < 5 || seen.has(link)) continue;
    if (AUXILIARY_SUBNEWS_REGEX.test(title)) continue;
    seen.add(link);
    const organMatch = matchesTargetOrgan(title);
    items.push(
      makeBaseSignal(source, {
        title,
        link,
        officialUrl: link,
        evidenceUrl: link,
        snippet: `Portal oficial Cebraspe: ${title}.`,
        orgaoHint: organMatch?.name || title,
        bancaHint: 'Cebraspe',
        deadlineHint: extractDeadlineHint(title),
        statusHint: inferStatusHint(title),
        verificationTier: 'confirmed_banca',
      })
    );
  }

  return items;
}

/**
 * Parser oficial de Dados Abertos do DOU (Opção A):
 * Aceita XML oficial da Imprensa Nacional (<article ...><body ...><Identifica>...</Identifica><Texto>...</Texto>)
 * ou JSON estruturado ({ items: [...] } / [...]).
 */
export function parseDouOpenData(rawContent, source) {
  const items = [];
  const maxItems = source?.maxItems || 25;
  const trimmed = String(rawContent || '').trim();
  if (!trimmed) return items;

  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed);
      const list = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed?.items)
          ? parsed.items
          : Array.isArray(parsed?.articles)
            ? parsed.articles
            : [];
      for (const entry of list) {
        if (items.length >= maxItems) break;
        const title = stripHtml(entry.title || entry.identifica || entry.name || '');
        const body = stripHtml(entry.text || entry.texto || entry.abstract || entry.ementa || '');
        const combined = `${title} ${body}`;
        if (!combined || !CONCURSO_KEYWORDS_REGEX.test(combined) || !TI_KEYWORDS_REGEX.test(combined)) {
          continue;
        }
        const officialUrl = resolveSafeHttpUrl(entry.url || entry.pdfPage || source.url);
        const organMatch = matchesTargetOrgan(`${entry.orgao || ''} ${combined}`);
        items.push(
          makeBaseSignal(source, {
            title: title || `DOU — ${organMatch?.name || 'Edital Federal de TI'}`,
            link: officialUrl,
            officialUrl,
            evidenceUrl: officialUrl,
            pubDate: String(entry.pubDate || entry.date || '').trim(),
            snippet: body.slice(0, 480),
            orgaoHint: String(entry.orgao || organMatch?.name || '').trim(),
            deadlineHint: extractDeadlineHint(combined),
            statusHint: inferStatusHint(combined),
            isRectification: /\b(retifica[cç][aã]o|prorroga[cç][aã]o)\b/i.test(combined),
            verificationTier: 'confirmed_official',
          })
        );
      }
      return items;
    } catch {
      return [];
    }
  }

  const articleRegex = /<article\b([^>]*)>([\s\S]*?)<\/article>/gi;
  let match;
  while ((match = articleRegex.exec(trimmed)) !== null && items.length < maxItems) {
    const attrs = match[1] || '';
    const inner = match[2] || '';
    const getAttr = (name) => {
      const m = attrs.match(new RegExp(`${name}=["']([^"']+)["']`, 'i'));
      return m ? decodeHtmlEntities(m[1]).trim() : '';
    };
    const getTag = (tag) => {
      const m = inner.match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
      return m ? stripHtml(m[1]) : '';
    };

    const pubDate = getAttr('pubDate');
    const pdfPage = getAttr('pdfPage');
    const artCategory = getAttr('artCategory');
    const identifies = getTag('Identifica') || getAttr('name');
    const ementa = getTag('Ementa');
    const texto = getTag('Texto');
    const combined = `${artCategory} ${identifies} ${ementa} ${texto}`;

    if (!CONCURSO_KEYWORDS_REGEX.test(combined) || !TI_KEYWORDS_REGEX.test(combined)) {
      continue;
    }

    const officialUrl = resolveSafeHttpUrl(pdfPage || source.url);
    const organMatch = matchesTargetOrgan(combined);
    items.push(
      makeBaseSignal(source, {
        title: identifies || `DOU — ${artCategory || organMatch?.name || 'Concurso Federal TI'}`,
        link: officialUrl,
        officialUrl,
        evidenceUrl: officialUrl,
        pubDate,
        snippet: (ementa || texto).slice(0, 480),
        orgaoHint: organMatch?.name || artCategory.split('/').pop()?.trim() || '',
        deadlineHint: extractDeadlineHint(combined),
        statusHint: inferStatusHint(combined),
        isRectification: /\b(retifica[cç][aã]o|prorroga[cç][aã]o)\b/i.test(combined),
        verificationTier: 'confirmed_official',
      })
    );
  }

  return items;
}

// ============================================================================
// ORQUESTRADOR ISOLADO DE COLETA EM 2 CAMADAS (DESCOBERTA + CONFIRMAÇÃO)
// ============================================================================

function getIsoDateDaysAgo(daysAgo, nowMs = Date.now()) {
  const dt = new Date(nowMs - daysAgo * 24 * 60 * 60 * 1000);
  return dt.toISOString().slice(0, 10);
}

async function runSingleSource(source, options) {
  const startedAt = Date.now();
  const { cacheDir, bypassCache, fetchImpl, env = process.env, nowMs = Date.now() } = options;

  try {
    if (source.type === 'dou-open-data') {
      const localDir = env?.DOU_OPEN_DATA_DIR;
      const remoteUrl = env?.DOU_OPEN_DATA_URL;
      const collected = [];
      let fromCache = false;

      if (localDir && fs.existsSync(localDir)) {
        const files = fs
          .readdirSync(localDir)
          .filter((f) => /\.(xml|json)$/i.test(f))
          .slice(0, 20);
        for (const file of files) {
          const raw = fs.readFileSync(path.join(localDir, file), 'utf8');
          collected.push(...parseDouOpenData(raw, source));
        }
        return {
          ok: true,
          fromCache: true,
          status: 200,
          items: collected.slice(0, source.maxItems || 25),
          durationMs: Date.now() - startedAt,
        };
      }

      if (remoteUrl) {
        const res = await fetchWithCacheAndRetry(remoteUrl, {
          timeoutMs: source.timeoutMs,
          cacheTtlHours: source.cacheTtlHours,
          accept: 'application/json,application/xml,text/xml;q=0.9,*/*;q=0.8',
          cacheDir,
          bypassCache,
          fetchImpl,
          nowMs,
        });
        if (!res.ok) {
          return {
            ok: false,
            fromCache: false,
            status: res.status,
            error: res.error,
            items: [],
            durationMs: Date.now() - startedAt,
          };
        }
        fromCache = res.fromCache;
        return {
          ok: true,
          fromCache,
          status: res.status,
          items: parseDouOpenData(res.body, source),
          durationMs: Date.now() - startedAt,
        };
      }

      return {
        ok: true,
        fromCache: false,
        status: 0,
        items: [],
        skippedReason: 'DOU_OPEN_DATA_DIR/DOU_OPEN_DATA_URL não configurados (Opção A).',
        durationMs: Date.now() - startedAt,
      };
    }

    if (source.type === 'api-querido-diario') {
      const publishedSince = getIsoDateDaysAgo(45, nowMs);
      const queries = [
        '"concurso" "tecnologia da informação" edital',
        '"concurso" "analista de sistemas" edital',
      ];
      const merged = [];
      let anyOk = false;
      let anyFromCache = false;
      let lastError = '';
      let lastStatus = 0;

      for (const q of queries) {
        const params = new URLSearchParams({
          querystring: q,
          published_since: publishedSince,
          sort_by: 'descending_date',
          size: '12',
          excerpt_size: '350',
          number_of_excerpts: '2',
        });
        const queryUrl = `${source.url}?${params.toString()}`;
        const res = await fetchWithCacheAndRetry(queryUrl, {
          timeoutMs: source.timeoutMs,
          cacheTtlHours: source.cacheTtlHours,
          accept: 'application/json',
          cacheDir,
          bypassCache,
          fetchImpl,
          nowMs,
        });
        lastStatus = res.status;
        if (!res.ok) {
          lastError = res.error || `HTTP ${res.status}`;
          continue;
        }
        anyOk = true;
        anyFromCache = anyFromCache || res.fromCache;
        merged.push(...parseQueridoDiarioJson(res.body, source));
      }

      return {
        ok: anyOk,
        fromCache: anyFromCache,
        status: lastStatus,
        error: anyOk ? '' : lastError,
        items: merged.slice(0, source.maxItems || 20),
        durationMs: Date.now() - startedAt,
      };
    }

    const res = await fetchWithCacheAndRetry(source.url, {
      timeoutMs: source.timeoutMs,
      cacheTtlHours: source.cacheTtlHours,
      charsetHint: source.type === 'html-fcc' ? 'latin1' : 'utf-8',
      cacheDir,
      bypassCache,
      fetchImpl,
      nowMs,
    });

    if (!res.ok) {
      return {
        ok: false,
        fromCache: false,
        status: res.status,
        error: res.error || `HTTP ${res.status}`,
        items: [],
        durationMs: Date.now() - startedAt,
      };
    }

    let items = [];
    switch (source.type) {
      case 'html-pci':
        items = parsePciInformaticaHtml(res.body, source);
        break;
      case 'html-ache':
        items = parseAcheConcursosHtml(res.body, source);
        break;
      case 'rss':
      case 'rss-google-news':
        items = parseRssItems(res.body, source);
        break;
      case 'html-fgv':
        items = parseFgvConcursosHtml(res.body, source);
        break;
      case 'html-fcc':
        items = parseFccConcursosHtml(res.body, source);
        break;
      case 'html-cebraspe':
        items = parseCebraspeConcursosHtml(res.body, source);
        break;
      default:
        items = [];
        break;
    }

    return {
      ok: true,
      fromCache: res.fromCache,
      status: res.status,
      items: items.slice(0, source.maxItems || 20),
      durationMs: Date.now() - startedAt,
    };
  } catch (error) {
    return {
      ok: false,
      fromCache: false,
      status: 0,
      error: error instanceof Error ? error.message : String(error),
      items: [],
      durationMs: Date.now() - startedAt,
    };
  }
}

export function deduplicateSignals(signals) {
  const seenUrl = new Set();
  const seenTitle = new Set();
  const deduped = [];

  // Ordena por maior confiança primeiro para que confirmação oficial prevaleça na deduplicação
  const sorted = [...signals].sort((a, b) => (b.sourceTrust || 0) - (a.sourceTrust || 0));

  for (const sig of sorted) {
    const normUrl = String(sig.link || '')
      .toLowerCase()
      .replace(/^https?:\/\//, '')
      .replace(/\/+$/, '');
    const normTitle = normalizeText(String(sig.title || '').replace(/\s*[-–|]\s*[^-–|]+$/, ''));
    if (!normUrl || seenUrl.has(normUrl)) continue;
    if (normTitle && normTitle.length > 10 && seenTitle.has(normTitle)) continue;

    seenUrl.add(normUrl);
    if (normTitle) seenTitle.add(normTitle);
    deduped.push(sig);
  }

  return deduped;
}

/**
 * Executa todas as fontes ativas com isolamento de falhas, cache e logs claros.
 */
export async function collectLayeredSignals({
  sources = PUBLIC_SOURCES,
  cacheDir,
  bypassCache = false,
  fetchImpl = globalThis.fetch,
  env = process.env,
  nowMs = Date.now(),
  logger = console,
} = {}) {
  const activeSources = getActiveSources(sources, env);
  const discoveryRaw = [];
  const confirmationRaw = [];
  const sourceStats = [];
  const checkedAt = new Date(nowMs).toISOString();

  let googleNewsSeen = 0;
  for (const source of activeSources) {
    if (source.type === 'rss-google-news' && googleNewsSeen > 0 && fetchImpl === globalThis.fetch) {
      // Espaçamento gentil para evitar HTTP 429 em consultas sequenciais ao Google News
      await new Promise((resolve) => setTimeout(resolve, 450));
    }
    if (source.type === 'rss-google-news') {
      googleNewsSeen++;
    }

    const result = await runSingleSource(source, {
      cacheDir,
      bypassCache,
      fetchImpl,
      env,
      nowMs,
    });

    const stat = {
      sourceId: source.id,
      name: source.name,
      role: source.role,
      trust: source.trust,
      ok: result.ok,
      status: result.status,
      fromCache: result.fromCache,
      count: result.items.length,
      durationMs: result.durationMs,
      error: result.error || '',
      skippedReason: result.skippedReason || '',
    };
    sourceStats.push(stat);

    if (result.ok) {
      logger?.log?.(
        `[concursos][${source.role}] ${source.name}: ${result.items.length} sinais (${result.fromCache ? 'cache' : 'rede'}, ${result.durationMs}ms)`
      );
      if (source.role === 'discover' || source.role === 'both') {
        discoveryRaw.push(...result.items);
      }
      if (source.role === 'confirm' || source.role === 'both') {
        confirmationRaw.push(...result.items);
      }
    } else {
      logger?.warn?.(
        `[concursos][${source.role}] FALHA ISOLADA em ${source.name}: ${result.error || `HTTP ${result.status}`}`
      );
    }
  }

  const discoverySignals = deduplicateSignals(discoveryRaw);
  const confirmationSignals = deduplicateSignals(confirmationRaw);
  const allSignals = deduplicateSignals([...confirmationSignals, ...discoverySignals]);

  return {
    checkedAt,
    discoverySignals,
    confirmationSignals,
    allSignals,
    sourceStats,
  };
}
