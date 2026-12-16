#!/usr/bin/env node
/**
 * Atualização diária automatizada da seção "Concursos Abertos de TI" (Custo R$ 0)
 *
 * Fluxo:
 * 1. Coleta sinais públicos gratuitos (páginas/feeds RSS abertos de concursos no Brasil).
 * 2. Filtra oportunidades relacionadas a Tecnologia da Informação (TI).
 * 3. Faz 1 única chamada diária ao Gemini Free Tier (`gemini-4-hydrogen`) via `@google/genai`
 *    (Interactions API com JSON Schema) para deduplicar, estruturar e redigir análises
 *    editoriais originais conectadas aos flashcards e artigos do blog (AdSense-safe).
 * 4. Valida rigorosamente o JSON; em caso de falha de rede/API, preserva o arquivo anterior.
 * 5. Atualiza `public/data/concursos-abertos.json` e regenera `public/concursos-abertos/index.html`.
 *
 * Modos de uso:
 *   node scripts/update-concursos-abertos.mjs              # Coleta + Gemini Free Tier + Render HTML
 *   node scripts/update-concursos-abertos.mjs --render-only # Apenas regenera o HTML a partir do JSON
 */

import fs from 'node:fs';
import path from 'node:path';
import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';

const ROOT = process.cwd();
const DATA_JSON_PATH = path.join(ROOT, 'public/data/concursos-abertos.json');
const STATIC_HTML_PATH = path.join(ROOT, 'public/concursos-abertos/index.html');
const BLOG_DATA_PATH = path.join(ROOT, 'src/data/blogArticlesData.ts');

const RENDER_ONLY = process.argv.includes('--render-only');
const STRICT_CI = process.argv.includes('--strict');
const GEMINI_MODEL = 'gemini-4-hydrogen';

const VALID_TOPICOS = [
  'Engenharia de Software',
  'Linguagens (Java/Python)',
  'Bancos de Dados',
  'Arquitetura de Software',
  'Segurança da Informação',
  'Governança & Gestão de TI',
  'Inteligência de Negócios (BI)',
  'Legislação & Proteção de Dados',
  'Atualidades & IA',
];

const VALID_STATUSES = [
  'Inscrições Abertas',
  'Edital Publicado',
  'Edital Iminente',
  'Autorizado',
  'Previsto',
];

const PUBLIC_SOURCES = [
  {
    name: 'PCI Concursos — Informática & TI',
    url: 'https://www.pciconcursos.com.br/concursos/informatica/',
    type: 'html-pci',
  },
  {
    name: 'PCI Concursos — Feed RSS',
    url: 'https://www.pciconcursos.com.br/rss/',
    type: 'rss',
  },
  {
    name: 'Folha Dirigida / QConcursos — Feed RSS',
    url: 'https://folha.qconcursos.com/feed',
    type: 'rss',
  },
  {
    name: 'Gran Cursos Blog — Feed RSS',
    url: 'https://blog.grancursosonline.com.br/feed/',
    type: 'rss',
  },
  {
    name: 'Estratégia Concursos — Feed RSS',
    url: 'https://www.estrategiaconcursos.com.br/blog/feed/',
    type: 'rss',
  },
];

const TI_KEYWORD_REGEX =
  /\b(ti|t\.i\.|tecnologia da informa[cç][aã]o|inform[aá]tica|sistemas|analista de sistemas|desenvolvedor|programa[cç][aã]o|dados|ciencia de dados|ci[eê]ncia de dados|seguran[cç]a da informa[cç][aã]o|infraestrutura|redes|suporte|dataprev|serpro|prodesp|prodemge|prodam|celepar|procergs|procempa|ciga|ati|perito.*inform[aá]tica|auditor.*ti|tribunal|bacen|tcu|inss|pol[ií]cia federal)\b/i;

function getTodayBrazil() {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const iso = formatter.format(now); // YYYY-MM-DD
  const [y, m, d] = iso.split('-');
  return { iso, br: `${d}/${m}/${y}` };
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHtmlTags(raw) {
  return String(raw ?? '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function sanitizeUrl(url, fallback = 'https://www.pciconcursos.com.br/concursos/informatica/') {
  try {
    const parsed = new URL(String(url || '').trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // ignore invalid URL
  }
  return fallback;
}

function slugifyId(text) {
  return String(text || 'concurso-ti')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

function loadExistingBlogCatalog() {
  if (!fs.existsSync(BLOG_DATA_PATH)) return [];
  const raw = fs.readFileSync(BLOG_DATA_PATH, 'utf8');
  const entries = [];
  const regex = /slug:\s*'([^']+)'[\s\S]{0,420}?title:\s*'([^']+)'/g;
  let match;
  while ((match = regex.exec(raw)) !== null) {
    entries.push({ slug: match[1], title: match[2] });
  }
  return entries;
}

async function fetchWithTimeout(url, timeoutMs = 12000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'FlashConcursoTI-RadarBot/1.0 (+https://flashconcursoti.com.br)',
        Accept: 'application/rss+xml, application/xml, text/xml, text/html;q=0.9, */*;q=0.8',
      },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

function parseRssItems(xml, sourceName) {
  const items = [];
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  for (const block of itemMatches.slice(0, 40)) {
    const title = stripHtmlTags((block.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '');
    const link = stripHtmlTags((block.match(/<link[^>]*>([\s\S]*?)<\/link>/i) || [])[1] || '');
    const pubDate = stripHtmlTags((block.match(/<pubDate[^>]*>([\s\S]*?)<\/pubDate>/i) || [])[1] || '');
    const desc = stripHtmlTags(
      (block.match(/<description[^>]*>([\s\S]*?)<\/description>/i) || [])[1] || ''
    ).slice(0, 260);
    if (!title || !link) continue;
    if (!TI_KEYWORD_REGEX.test(`${title} ${desc}`)) continue;
    items.push({
      source: sourceName,
      title,
      link: sanitizeUrl(link),
      pubDate,
      snippet: desc,
    });
  }
  return items;
}

function parsePciInformaticaHtml(html, sourceName) {
  const items = [];
  const blockRegex = /<div[^>]+class="[^"]*\bca\b[^"]*"[^>]*>([\s\S]*?)<\/div>\s*<\/div>/gi;
  let match;
  while ((match = blockRegex.exec(html)) !== null && items.length < 30) {
    const chunk = match[1];
    const linkMatch = chunk.match(/<a[^>]+href="(https?:\/\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/i);
    if (!linkMatch) continue;
    const link = sanitizeUrl(linkMatch[1]);
    const title = stripHtmlTags(linkMatch[2]);
    const snippet = stripHtmlTags(chunk).slice(0, 280);
    if (!title) continue;
    items.push({
      source: sourceName,
      title,
      link,
      pubDate: '',
      snippet,
    });
  }

  // Fallback generic anchor scan if PCI layout changes
  if (items.length === 0) {
    const anchorRegex = /<a[^>]+href="(https?:\/\/www\.pciconcursos\.com\.br\/noticias\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
    while ((match = anchorRegex.exec(html)) !== null && items.length < 25) {
      const link = sanitizeUrl(match[1]);
      const title = stripHtmlTags(match[2]);
      if (title.length < 10) continue;
      items.push({
        source: sourceName,
        title,
        link,
        pubDate: '',
        snippet: title,
      });
    }
  }
  return items;
}

async function collectPublicSignals() {
  const collected = [];
  const activeSources = [];

  for (const src of PUBLIC_SOURCES) {
    try {
      const body = await fetchWithTimeout(src.url);
      const parsed =
        src.type === 'html-pci'
          ? parsePciInformaticaHtml(body, src.name)
          : parseRssItems(body, src.name);
      if (parsed.length > 0) {
        activeSources.push(src.name);
        collected.push(...parsed);
      }
      console.log(`[coleta] ${src.name}: ${parsed.length} itens relevantes de TI`);
    } catch (err) {
      console.warn(`[coleta] Falha ignorada em ${src.name}: ${err.message}`);
    }
  }

  // Deduplicate by URL or normalized title
  const seen = new Set();
  const unique = [];
  for (const item of collected) {
    const key = `${item.link}|${item.title.toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(item);
  }

  return { items: unique.slice(0, 35), activeSources };
}

function buildResponseSchema(validBlogSlugs) {
  return {
    type: 'object',
    properties: {
      panoramaEditorial: {
        type: 'array',
        items: { type: 'string' },
        description:
          '2 parágrafos autorais em português do Brasil resumindo o momento atual dos concursos de TI com base nos itens coletados.',
      },
      concursos: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            id: { type: 'string', description: 'Identificador slug único em minúsculas com hífen.' },
            orgao: { type: 'string', description: 'Nome completo e sigla do órgão ou entidade pública.' },
            cargo: { type: 'string', description: 'Cargo específico da área de TI.' },
            banca: { type: 'string', description: 'Nome da banca organizadora ou "A definir".' },
            uf: { type: 'string', description: 'UF (ex: RJ, SP, DF) ou Nacional.' },
            salario: { type: 'string', description: 'Remuneração informada ou "Conforme edital".' },
            vagas: { type: 'string', description: 'Quantidade de vagas ou Cadastro Reserva.' },
            status: {
              type: 'string',
              enum: VALID_STATUSES,
              description: 'Situação atual do certame.',
            },
            prazoInscricao: {
              type: 'string',
              description: 'Data limite de inscrição ou status do cronograma.',
            },
            linkEdital: {
              type: 'string',
              description: 'URL oficial ou da fonte pública coletada (somente links reais presentes na entrada).',
            },
            fonteNome: { type: 'string', description: 'Nome curto da fonte consultada.' },
            resumoEditorial: {
              type: 'string',
              description:
                'Análise editorial 100% original (2 a 3 frases) explicando o perfil da prova e quais tópicos de TI priorizar.',
            },
            topicoRecomendado: {
              type: 'string',
              enum: VALID_TOPICOS,
              description: 'Tópico principal de flashcards recomendado para iniciar o estudo.',
            },
            materiasDestaque: {
              type: 'array',
              items: { type: 'string' },
              description: 'De 3 a 4 matérias de TI prioritárias para este concurso.',
            },
            artigosRelacionados: {
              type: 'array',
              items: {
                type: 'string',
                enum: validBlogSlugs.length > 0 ? validBlogSlugs : undefined,
              },
              description: 'Até 3 slugs reais de artigos do blog Flash Concurso TI relacionados ao edital.',
            },
          },
          required: [
            'id',
            'orgao',
            'cargo',
            'banca',
            'uf',
            'salario',
            'vagas',
            'status',
            'prazoInscricao',
            'linkEdital',
            'fonteNome',
            'resumoEditorial',
            'topicoRecomendado',
            'materiasDestaque',
            'artigosRelacionados',
          ],
        },
      },
    },
    required: ['panoramaEditorial', 'concursos'],
  };
}

async function curateWithGeminiFreeTier({ signals, previousFeed, blogCatalog, today }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY não configurada no ambiente.');
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const validBlogSlugs = blogCatalog.map((b) => b.slug);
  const schema = buildResponseSchema(validBlogSlugs);

  const systemInstruction = [
    'Você é o editor-chefe técnico do portal educacional Flash Concurso TI (Brasil).',
    'Sua tarefa é curar a lista diária de concursos públicos de Tecnologia da Informação (TI) a partir de sinais públicos coletados hoje e da lista anterior.',
    'REGRAS INEGOCIÁVEIS:',
    '1. NÃO invente concursos, vagas, salários nem URLs. Use apenas informações sustentadas nos sinais coletados hoje ou mantenha itens da lista anterior que continuem plausíveis/previstos sem prazo vencido.',
    '2. Remova qualquer concurso cujo prazo de inscrição já tenha vencido antes da data de hoje e remova notícias que não tenham relação direta com cargos de TI.',
    '3. Entregue entre 6 e 10 concursos de TI ordenados por relevância (Inscrições Abertas e Edital Publicado primeiro, seguidos por Edital Iminente, Autorizado e Previsto).',
    '4. Escreva `panoramaEditorial` e `resumoEditorial` com texto 100% autoral, didático e original (nunca copie frases literais das fontes), focado em orientar o estudante sobre o que priorizar em TI.',
    '5. Preencha `artigosRelacionados` usando EXCLUSIVAMENTE slugs presentes no catálogo de artigos fornecido.',
  ].join('\n');

  const inputPayload = {
    dataHojeBrasil: today.br,
    dataHojeISO: today.iso,
    sinaisColetadosHoje: signals,
    listaAnteriorReferencia: previousFeed?.concursos || [],
    catalogoArtigosBlogDisponiveis: blogCatalog,
  };

  let lastError;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: GEMINI_MODEL,
        system_instruction: systemInstruction,
        input: `Gere o JSON atualizado do Radar de Concursos Abertos de TI para hoje (${today.br}).\n\nDados de entrada:\n${JSON.stringify(inputPayload)}`,
        generation_config: {
          thinking_level: 'low',
        },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema,
        },
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        throw new Error('Gemini retornou output_text vazio.');
      }

      return JSON.parse(rawText);
    } catch (err) {
      lastError = err;
      const msg = String(err?.message || err);
      console.warn(`[gemini] Tentativa ${attempt}/3 falhou: ${msg}`);
      if (attempt < 3) {
        const delayMs = 2000 * attempt * attempt;
        await new Promise((r) => setTimeout(r, delayMs));
      }
    }
  }

  throw lastError;
}

function validateAndNormalizePayload(curated, { today, activeSources, blogCatalog }) {
  const validSlugSet = new Set(blogCatalog.map((b) => b.slug));
  const validTopicSet = new Set(VALID_TOPICOS);
  const validStatusSet = new Set(VALID_STATUSES);

  if (!curated || !Array.isArray(curated.concursos) || curated.concursos.length < 4) {
    throw new Error('Resposta curada contém menos de 4 concursos válidos.');
  }

  const seenIds = new Set();
  const normalizedConcursos = [];

  for (const item of curated.concursos.slice(0, 12)) {
    const orgao = String(item.orgao || '').trim();
    const cargo = String(item.cargo || '').trim();
    const resumoEditorial = String(item.resumoEditorial || '').trim();
    if (!orgao || !cargo || resumoEditorial.length < 30) continue;

    let id = slugifyId(item.id || `${orgao}-${cargo}`);
    if (seenIds.has(id)) {
      id = `${id}-${normalizedConcursos.length + 1}`;
    }
    seenIds.add(id);

    const status = validStatusSet.has(item.status) ? item.status : 'Previsto';
    const topicoRecomendado = validTopicSet.has(item.topicoRecomendado)
      ? item.topicoRecomendado
      : 'Engenharia de Software';

    const materiasDestaque = Array.isArray(item.materiasDestaque)
      ? item.materiasDestaque
          .map((m) => String(m || '').trim())
          .filter(Boolean)
          .slice(0, 4)
      : ['Engenharia de Software', 'Bancos de Dados', 'Segurança da Informação'];

    const artigosRelacionados = Array.isArray(item.artigosRelacionados)
      ? item.artigosRelacionados
          .map((s) => String(s || '').trim())
          .filter((s) => validSlugSet.has(s))
          .slice(0, 3)
      : [];

    normalizedConcursos.push({
      id,
      orgao,
      cargo,
      banca: String(item.banca || 'A definir').trim(),
      uf: String(item.uf || 'Nacional').trim(),
      salario: String(item.salario || 'Conforme edital').trim(),
      vagas: String(item.vagas || 'Cadastro Reserva').trim(),
      status,
      prazoInscricao: String(item.prazoInscricao || 'A definir').trim(),
      linkEdital: sanitizeUrl(item.linkEdital),
      fonteNome: String(item.fonteNome || 'Portal Oficial').trim(),
      resumoEditorial,
      topicoRecomendado,
      materiasDestaque,
      artigosRelacionados,
    });
  }

  if (normalizedConcursos.length < 4) {
    throw new Error('Menos de 4 concursos passaram na validação rigorosa.');
  }

  const panoramaEditorial =
    Array.isArray(curated.panoramaEditorial) && curated.panoramaEditorial.length >= 2
      ? curated.panoramaEditorial.map((p) => String(p || '').trim()).filter((p) => p.length > 40).slice(0, 3)
      : [
          'O radar de concursos de Tecnologia da Informação reúne seleções com inscrições abertas, editais publicados e certames autorizados ou iminentes para cargos de TI no setor público brasileiro.',
          'Cada oportunidade abaixo inclui análise editorial das matérias mais cobradas pela banca e atalhos diretos para revisar nos flashcards com repetição espaçada (SRS) e artigos técnicos do Flash Concurso TI.',
        ];

  const fonteResumo =
    activeSources.length > 0
      ? `Atualizado em ${today.br} a partir de monitoramento diário de fontes públicas (${activeSources.join(', ')}) com curadoria editorial para concursos de TI.`
      : `Atualizado em ${today.br} com curadoria editorial voltada para concursos públicos de Tecnologia da Informação.`;

  return {
    updatedAt: today.iso,
    updatedAtLabel: today.br,
    fonteResumo,
    panoramaEditorial,
    concursos: normalizedConcursos,
  };
}

function getStatusPillCss(status) {
  switch (status) {
    case 'Inscrições Abertas':
      return 'background:rgba(16,185,129,0.14);color:#6ee7b7;border-color:rgba(16,185,129,0.38);';
    case 'Edital Publicado':
      return 'background:rgba(14,165,233,0.14);color:#7dd3fc;border-color:rgba(14,165,233,0.38);';
    case 'Edital Iminente':
      return 'background:rgba(99,102,241,0.16);color:#a5b4fc;border-color:rgba(99,102,241,0.38);';
    case 'Autorizado':
      return 'background:rgba(245,158,11,0.14);color:#fcd34d;border-color:rgba(245,158,11,0.38);';
    default:
      return 'background:rgba(6,182,212,0.14);color:#67e8f9;border-color:rgba(6,182,212,0.38);';
  }
}

function renderStaticConcursosHtml(payload, blogTitleMap) {
  const year = payload.updatedAt ? payload.updatedAt.slice(0, 4) : '2026';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Concursos Abertos de TI ${year} – Editais, Salários e Vagas | Flash Concurso TI`,
    description:
      'Radar diário de concursos públicos abertos e previstos de Tecnologia da Informação no Brasil, com análise das bancas, salários, vagas e atalhos de estudo.',
    url: 'https://flashconcursoti.com.br/concursos-abertos/',
    dateModified: payload.updatedAt,
    inLanguage: 'pt-BR',
    publisher: {
      '@type': 'Organization',
      name: 'Flash Concurso TI',
      url: 'https://flashconcursoti.com.br/',
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: payload.concursos.length,
      itemListElement: payload.concursos.map((c, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${c.orgao} — ${c.cargo}`,
        url: c.linkEdital,
        description: c.resumoEditorial,
      })),
    },
  };

  const cardsHtml = payload.concursos
    .map((c) => {
      const materiasHtml = (c.materiasDestaque || [])
        .map((m) => `<span class="tag">${escapeHtml(m)}</span>`)
        .join('');

      const articlesHtml =
        Array.isArray(c.artigosRelacionados) && c.artigosRelacionados.length > 0
          ? `<div class="related-articles">
              <span class="related-label">Artigos recomendados para este edital:</span>
              <ul>
                ${c.artigosRelacionados
                  .map((slug) => {
                    const title = blogTitleMap.get(slug) || slug;
                    return `<li><a href="/blog/${escapeHtml(slug)}/">${escapeHtml(title)}</a></li>`;
                  })
                  .join('\n                ')}
              </ul>
            </div>`
          : '';

      return `        <article class="card">
          <div class="card-top">
            <div>
              <span class="banca">${escapeHtml(c.banca)} · ${escapeHtml(c.uf)}</span>
              <h3>${escapeHtml(c.orgao)}</h3>
            </div>
            <span class="status-pill" style="${getStatusPillCss(c.status)}">${escapeHtml(c.status)}</span>
          </div>

          <p class="cargo">${escapeHtml(c.cargo)}</p>

          <dl class="meta-box">
            <div><dt>Remuneração</dt><dd class="salary">${escapeHtml(c.salario)}</dd></div>
            <div><dt>Vagas</dt><dd>${escapeHtml(c.vagas)}</dd></div>
            <div><dt>Inscrições / Prazo</dt><dd>${escapeHtml(c.prazoInscricao)}</dd></div>
          </dl>

          <p class="editorial">${escapeHtml(c.resumoEditorial)}</p>

          <div class="tags-wrap">
            <span class="tags-label">Matérias prioritárias:</span>
            <div class="tags">${materiasHtml}</div>
          </div>
          ${articlesHtml}
          <div class="card-actions">
            <a href="${escapeHtml(c.linkEdital)}" target="_blank" rel="noopener noreferrer" class="link-source">Fonte: ${escapeHtml(c.fonteNome)} ↗</a>
            <a href="/flashcards" class="btn-primary">Treinar ${escapeHtml(c.topicoRecomendado)} →</a>
          </div>
        </article>`;
    })
    .join('\n\n');

  const panoramaHtml = (payload.panoramaEditorial || [])
    .map((p) => `        <p>${escapeHtml(p)}</p>`)
    .join('\n');

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Concursos Abertos de TI ${escapeHtml(year)} – Editais, Salários e Vagas | Flash Concurso TI</title>
  <meta name="description" content="Radar atualizado diariamente de concursos públicos abertos e previstos de Tecnologia da Informação (${escapeHtml(payload.updatedAtLabel)}): vagas, salários, bancas e guias de estudo para FGV, Cebraspe e Cesgranrio.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://flashconcursoti.com.br/concursos-abertos/">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Concursos Abertos de TI ${escapeHtml(year)} | Flash Concurso TI">
  <meta property="og:description" content="Acompanhe concursos abertos e previstos de TI com análise editorial de matérias, bancas e links diretos para revisão ativa.">
  <meta property="og:url" content="https://flashconcursoti.com.br/concursos-abertos/">
  <meta name="google-adsense-account" content="ca-pub-1242153191500402">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1242153191500402" crossorigin="anonymous"></script>
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-B91XT5E6VF"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-B91XT5E6VF');
  </script>
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; overflow-x: clip; background: #020617; color: #e2e8f0; font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif; font-size: 16px; line-height: 1.65; }
    a { color: inherit; text-decoration: none; }
    .container { max-width: 1120px; margin: 0 auto; padding: 0 20px; }
    .site-header { position: sticky; top: 0; z-index: 30; background: rgba(15,23,42,0.94); border-bottom: 1px solid #1e293b; backdrop-filter: blur(8px); }
    .header-inner { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 12px 0; flex-wrap: wrap; }
    .brand { display: inline-flex; align-items: center; gap: 10px; font-weight: 800; color: #fff; font-size: 1.05rem; min-height: 44px; }
    .brand-mark { width: 34px; height: 34px; border-radius: 10px; background: #4f46e5; display: inline-flex; align-items: center; justify-content: center; font-size: 0.85rem; color: #fff; }
    .top-nav { display: flex; flex-wrap: wrap; gap: 8px; }
    .top-nav a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 12px; border-radius: 10px; font-size: 0.9rem; color: #cbd5e1; font-weight: 600; }
    .top-nav a:hover, .top-nav a[aria-current="page"] { color: #fff; background: #1e293b; }
    .header-cta { display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 12px; background: #4f46e5; color: #fff; font-weight: 700; font-size: 0.9rem; }
    .header-cta:hover { background: #6366f1; }
    main { padding: 36px 0 56px; }
    .badge-update { display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 999px; background: rgba(16,185,129,0.12); border: 1px solid rgba(16,185,129,0.3); color: #6ee7b7; font-size: 0.85rem; font-weight: 700; }
    h1 { margin: 16px 0 18px; font-size: clamp(1.75rem, 3.6vw, 2.75rem); line-height: 1.2; color: #fff; font-weight: 800; }
    .panorama { background: #0f172a; border: 1px solid #1e293b; border-radius: 20px; padding: 24px; margin-bottom: 36px; }
    .panorama p { margin: 0 0 14px; color: #cbd5e1; }
    .panorama p:last-child { margin-bottom: 0; }
    .source-note { font-size: 0.88rem; color: #94a3b8; margin-top: 12px; padding-top: 12px; border-top: 1px solid #1e293b; }
    h2 { font-size: 1.5rem; color: #fff; margin: 0 0 20px; padding-bottom: 10px; border-bottom: 1px solid #1e293b; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(310px, 1fr)); gap: 20px; }
    .card { background: #0f172a; border: 1px solid #1e293b; border-radius: 20px; padding: 22px; display: flex; flex-direction: column; gap: 14px; }
    .card-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
    .banca { display: block; font-size: 0.8rem; font-weight: 700; color: #818cf8; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 4px; }
    .card h3 { margin: 0; font-size: 1.2rem; color: #fff; line-height: 1.3; }
    .status-pill { padding: 4px 10px; border-radius: 999px; font-size: 0.78rem; font-weight: 700; border: 1px solid transparent; white-space: nowrap; }
    .cargo { margin: 0; color: #cbd5e1; font-weight: 600; font-size: 0.96rem; }
    .meta-box { margin: 0; padding: 14px; border-radius: 14px; background: #020617; border: 1px solid #1e293b; display: grid; gap: 8px; }
    .meta-box > div { display: flex; justify-content: space-between; gap: 12px; font-size: 0.9rem; flex-wrap: wrap; }
    .meta-box dt { color: #94a3b8; }
    .meta-box dd { margin: 0; color: #f1f5f9; font-weight: 600; text-align: right; }
    .meta-box dd.salary { color: #34d399; font-weight: 700; }
    .editorial { margin: 0; color: #cbd5e1; font-size: 0.98rem; }
    .tags-wrap { display: grid; gap: 8px; }
    .tags-label, .related-label { font-size: 0.84rem; color: #94a3b8; font-weight: 700; }
    .tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .tag { padding: 4px 10px; border-radius: 8px; background: #1e293b; color: #e2e8f0; font-size: 0.82rem; font-weight: 600; }
    .related-articles { padding-top: 10px; border-top: 1px dashed #1e293b; }
    .related-articles ul { margin: 6px 0 0; padding-left: 18px; display: grid; gap: 6px; }
    .related-articles a { color: #818cf8; font-size: 0.9rem; font-weight: 600; }
    .related-articles a:hover { text-decoration: underline; color: #a5b4fc; }
    .card-actions { margin-top: auto; padding-top: 14px; border-top: 1px solid #1e293b; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    .link-source { display: inline-flex; align-items: center; min-height: 44px; font-size: 0.9rem; color: #94a3b8; text-decoration: underline; }
    .link-source:hover { color: #fff; }
    .btn-primary { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 0 16px; border-radius: 12px; background: #4f46e5; color: #fff; font-weight: 700; font-size: 0.9rem; }
    .btn-primary:hover { background: #6366f1; }
    .verse-banner { background: #1E3A8A; color: #ffffff; font-style: italic; font-size: 14px; text-align: center; padding: 10px 16px; border-radius: 8px; margin: 0 auto 20px; max-width: 1120px; }
    .site-footer { border-top: 1px solid #1e293b; background: #0f172a; padding: 28px 20px; font-size: 0.88rem; color: #94a3b8; }
    .footer-inner { max-width: 1120px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 14px; }
    .footer-links { display: flex; flex-wrap: wrap; gap: 14px; }
    .footer-links a:hover { color: #fff; }
  </style>
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a href="/" class="brand">
        <span class="brand-mark" aria-hidden="true">FC</span>
        <span>Flash Concurso TI</span>
      </a>
      <nav class="top-nav" aria-label="Navegação principal">
        <a href="/">Início</a>
        <a href="/blog/">Blog</a>
        <a href="/concursos-abertos/" aria-current="page">Concursos Abertos</a>
        <a href="/guias/">Cadernos Teóricos</a>
        <a href="/guia-carreira-ti/">Guia de Carreira</a>
        <a href="/sobre/">Sobre</a>
      </nav>
      <a href="/flashcards" class="header-cta">Praticar Flashcards →</a>
    </div>
  </header>

  <main class="container">
    <div class="badge-update">Radar Diário de TI · Atualizado em ${escapeHtml(payload.updatedAtLabel)}</div>
    <h1>Concursos Abertos e Previstos de TI (${escapeHtml(year)})</h1>

    <section class="panorama" aria-label="Panorama editorial">
${panoramaHtml}
      <p class="source-note">${escapeHtml(payload.fonteResumo)}</p>
    </section>

    <section aria-label="Lista de concursos monitorados">
      <h2>Principais Concursos de TI Monitorados (${payload.concursos.length})</h2>
      <div class="grid">
${cardsHtml}
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="verse-banner" role="note" aria-label="Versículo inspiracional">
      &ldquo;Consagre ao Senhor tudo o que você faz, e os seus planos serão bem-sucedidos.&rdquo; — Provérbios 16:3
    </div>
    <div class="footer-inner">
      <p style="margin:0;">© ${escapeHtml(year)} Flash Concurso TI. Plataforma educacional independente. Consulte sempre o edital oficial publicado pela banca.</p>
      <div class="footer-links">
        <a href="/blog/">Blog</a>
        <a href="/guias/">Cadernos Teóricos</a>
        <a href="/guia-carreira-ti/">Guia de Carreira TI</a>
        <a href="/sobre/">Sobre Nós</a>
        <a href="/privacidade/">Privacidade</a>
        <a href="/termos/">Termos</a>
        <a href="/contato/">Contato</a>
      </div>
    </div>
  </footer>
</body>
</html>
`;
}

async function main() {
  const today = getTodayBrazil();
  const blogCatalog = loadExistingBlogCatalog();
  const blogTitleMap = new Map(blogCatalog.map((b) => [b.slug, b.title]));

  let previousFeed = null;
  if (fs.existsSync(DATA_JSON_PATH)) {
    try {
      previousFeed = JSON.parse(fs.readFileSync(DATA_JSON_PATH, 'utf8'));
    } catch {
      previousFeed = null;
    }
  }

  let finalPayload = previousFeed;

  if (!RENDER_ONLY) {
    console.log(`[concursos] Iniciando atualização diária (${today.br})...`);
    const { items: signals, activeSources } = await collectPublicSignals();

    if (!process.env.GEMINI_API_KEY) {
      const msg =
        '[concursos] GEMINI_API_KEY ausente. Mantendo public/data/concursos-abertos.json anterior intacto e apenas re-renderizando HTML.';
      if (STRICT_CI) {
        console.error(msg);
        process.exit(1);
      }
      console.warn(msg);
    } else if (signals.length === 0 && !previousFeed) {
      throw new Error('Nenhum sinal público coletado e nenhum arquivo anterior encontrado.');
    } else {
      try {
        const curated = await curateWithGeminiFreeTier({
          signals,
          previousFeed,
          blogCatalog,
          today,
        });
        finalPayload = validateAndNormalizePayload(curated, {
          today,
          activeSources,
          blogCatalog,
        });
        fs.mkdirSync(path.dirname(DATA_JSON_PATH), { recursive: true });
        fs.writeFileSync(DATA_JSON_PATH, `${JSON.stringify(finalPayload, null, 2)}\n`, 'utf8');
        console.log(
          `[concursos] JSON atualizado com ${finalPayload.concursos.length} concursos via ${GEMINI_MODEL} (${today.br}).`
        );
      } catch (err) {
        const msg = `[concursos] Erro na curadoria via Gemini (${err.message}). Mantendo JSON anterior intacto para não quebrar a página.`;
        if (STRICT_CI) {
          console.error(msg);
          process.exit(1);
        }
        console.warn(msg);
      }
    }
  }

  if (!finalPayload || !Array.isArray(finalPayload.concursos) || finalPayload.concursos.length === 0) {
    throw new Error('Nenhum payload válido disponível em public/data/concursos-abertos.json para renderizar.');
  }

  const html = renderStaticConcursosHtml(finalPayload, blogTitleMap);
  fs.mkdirSync(path.dirname(STATIC_HTML_PATH), { recursive: true });
  fs.writeFileSync(STATIC_HTML_PATH, html, 'utf8');
  console.log(
    `[concursos] HTML estático gerado em public/concursos-abertos/index.html (${finalPayload.concursos.length} cards, data ${finalPayload.updatedAtLabel}).`
  );
}

main().catch((err) => {
  console.error('[concursos] Falha fatal:', err);
  process.exit(1);
});
