/**
 * Camada 3 — Reconciliação, Validação de Evidências, Expiração e Publicação Segura.
 *
 * Regras invioláveis implementadas aqui:
 * 1. Precedência oficial: fonte oficial (DOU / Querido Diário / .gov.br) > banca oficial > secundária.
 * 2. Nunca promover item sem confirmação oficial para "Inscrições Abertas" ou "Edital Publicado"
 *    (rebaixado automaticamente para "Previsto" com verificationStatus: "unconfirmed").
 * 3. Expiração determinística: prazos vencidos nunca permanecem como "Inscrições Abertas".
 * 4. Nunca inventar dados faltantes (banca, vagas, salário, prazo); registrar avisos claros.
 * 5. Sinalizar cargos que não são exclusivos de TI (ex.: Auditor Fiscal sem menção a TI).
 * 6. Deduplicação por órgão + cargo/edital, preservando múltiplos editais legítimos do mesmo órgão.
 * 7. Em caso de falha/baixa coleta, preservar o último JSON íntegro (nunca quebrar a publicação).
 */

import { TARGET_ORGANS, classifySourceUrlTier } from './sources.mjs';
import { normalizeText } from './adapters.mjs';

export const HIGH_CERTAINTY_STATUSES = new Set(['Inscrições Abertas', 'Edital Publicado']);

const PLACEHOLDER_REGEX =
  /^(a definir|a confirmar(?: no edital)?|ver(?: no)? edital|conforme edital|consulte o edital|consultar edital|n[aã]o informado|n[aã]o divulgado|em breve|previsto|cadastro de reserva e vagas|vagas e cadastro de reserva|cr e vagas|vagas \+ cr|-|--|—)$/i;

const TI_CARGO_REGEX =
  /\b(tecnologia da informa[cç][aã]o|ti|tic|sistemas|inform[aá]tica|software|dados|seguran[cç]a da informa[cç][aã]o|redes|infraestrutura|banco de dados|suporte|computa[cç][aã]o|desenvolvedor|devops|ciber(?:seguran[cç]a|n[eé]tica)|processamento de dados|perito.*inform[aá]tica|dataprev|serpro|prodesp|prodam|celepar|procergs|prodemge)\b/i;

const GENERIC_NON_TI_CARGO_REGEX =
  /\b(auditor fiscal|agente administrativo|t[eé]cnico administrativo|analista administrativo|assistente administrativo|soldado|professor|enfermeiro|m[eé]dico|procurador|defensor p[uú]blico|juiz|promotor|escriv[aã]o|investigador|agente de pol[ií]cia)\b/i;

const DOMAIN_TO_PUBLISHER = [
  ['pciconcursos.com.br', 'PCI Concursos'],
  ['acheconcursos.com.br', 'Ache Concursos'],
  ['blog.grancursosonline.com.br', 'Gran Cursos Blog'],
  ['grancursosonline.com.br', 'Gran Cursos'],
  ['estrategiaconcursos.com.br', 'Estratégia Concursos'],
  ['concursos.estrategia.com', 'Estratégia Concursos'],
  ['concursosnobrasil.com', 'Concursos no Brasil'],
  ['news.google.com', 'Google News'],
  ['conhecimento.fgv.br', 'FGV Conhecimento'],
  ['fgv.br', 'FGV'],
  ['concursosfcc.com.br', 'FCC'],
  ['cebraspe.org.br', 'Cebraspe'],
  ['queridodiario.ok.org.br', 'Querido Diário (Diário Oficial Municipal)'],
  ['api.queridodiario.org.br', 'Querido Diário (Diário Oficial Municipal)'],
  ['in.gov.br', 'Diário Oficial da União (DOU)'],
];

/**
 * Converte prazo textual ("18/05/2026", "Até 18/05/2026", "2026-05-18") para ISO YYYY-MM-DD.
 */
export function parseDeadlineToIso(rawDeadline) {
  const text = String(rawDeadline || '').trim();
  if (!text) return '';

  const isoMatch = text.match(/\b(20\d{2})-(\d{2})-(\d{2})\b/);
  if (isoMatch) {
    const [, y, m, d] = isoMatch;
    if (isValidCalendarDate(Number(y), Number(m), Number(d))) {
      return `${y}-${m}-${d}`;
    }
  }

  // Pega a última data DD/MM/YYYY no texto (útil em "01/04/2026 a 25/04/2026" ou "prorrogadas até 10/05/2026")
  const brMatches = [...text.matchAll(/\b(\d{2})\/(\d{2})\/(20\d{2})\b/g)];
  if (brMatches.length > 0) {
    const last = brMatches[brMatches.length - 1];
    const d = Number(last[1]);
    const m = Number(last[2]);
    const y = Number(last[3]);
    if (isValidCalendarDate(y, m, d)) {
      return `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    }
  }

  return '';
}

function isValidCalendarDate(year, month, day) {
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const dt = new Date(Date.UTC(year, month - 1, day));
  return (
    dt.getUTCFullYear() === year &&
    dt.getUTCMonth() === month - 1 &&
    dt.getUTCDate() === day
  );
}

export function isDeadlineExpired(rawDeadline, referenceIsoDate) {
  const deadlineIso = parseDeadlineToIso(rawDeadline);
  if (!deadlineIso || !referenceIsoDate) return false;
  return deadlineIso < String(referenceIsoDate).slice(0, 10);
}

export function inferPublisherNameFromUrl(url, fallback = '') {
  const safe = String(url || '').trim();
  if (!safe) return fallback || 'Fonte secundária';
  try {
    const host = new URL(safe).hostname.toLowerCase();
    for (const [domain, label] of DOMAIN_TO_PUBLISHER) {
      if (host === domain || host.endsWith(`.${domain}`)) {
        return label;
      }
    }
    const tier = classifySourceUrlTier(safe);
    if (tier.tier === 'official') return `Portal Oficial (${host.replace(/^www\./, '')})`;
    if (tier.tier === 'banca') return `Banca Oficial (${host.replace(/^www\./, '')})`;
    return fallback && !/^portal oficial$/i.test(fallback)
      ? fallback
      : host.replace(/^www\./, '');
  } catch {
    return fallback && !/^portal oficial$/i.test(fallback) ? fallback : 'Fonte secundária';
  }
}

export function normalizeOrganEntity(rawOrgao) {
  const norm = normalizeText(rawOrgao);
  if (!norm) return '';

  for (const organ of TARGET_ORGANS) {
    for (const alias of organ.aliases) {
      const cleanAlias = normalizeText(alias);
      if (!cleanAlias) continue;
      const rx = new RegExp(`(?:^|\\s)${cleanAlias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:\\s|$)`);
      if (rx.test(norm)) {
        return organ.id;
      }
    }
  }

  return norm
    .replace(/\b(20\d{2}|edital|concurso|publico|ti|tecnologia da informacao)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildDedupKey(item) {
  const organKey = normalizeOrganEntity(item.orgao || '');
  const cargoNorm = normalizeText(item.cargo || '')
    .replace(/\b(area de|especialidade|em|de|da|do|para|com|e)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Extrai número de edital se existir para distinguir dois editais do mesmo órgão
  const editalMatch = `${item.orgao || ''} ${item.cargo || ''} ${item.statusEvidence || ''}`.match(
    /edital\s*(?:n[º°o.]?\s*)?(\d{1,4}\s*\/\s*20\d{2})/i
  );
  const editalKey = editalMatch ? normalizeText(editalMatch[1]) : '';

  const cargoBucket = cargoNorm.split(' ').slice(0, 4).join('-') || 'geral';
  return editalKey ? `${organKey}::${editalKey}` : `${organKey}::${cargoBucket}`;
}

export function isNonExclusiveTiCargo(cargo) {
  const text = String(cargo || '').trim();
  if (!text) return false;
  if (TI_CARGO_REGEX.test(text)) return false;
  return GENERIC_NON_TI_CARGO_REGEX.test(text) || !TI_CARGO_REGEX.test(text);
}

function scoreConfirmationMatch(item, signal) {
  const itemOrgan = normalizeOrganEntity(item.orgao || '');
  const sigText = `${signal.orgaoHint || ''} ${signal.title || ''} ${signal.snippet || ''}`;
  const sigOrgan = normalizeOrganEntity(signal.orgaoHint || signal.title || '');

  let score = 0;

  // Match exato de entidade de órgão
  if (itemOrgan && sigOrgan && itemOrgan === sigOrgan) {
    score += 65;
  } else if (itemOrgan && itemOrgan.length >= 3) {
    const normSig = normalizeText(sigText);
    const rx = new RegExp(`(?:^|\\s)${itemOrgan.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:\\s|$)`);
    if (rx.test(normSig)) {
      score += 55;
    } else {
      // Sobreposição de tokens relevantes do nome do órgão
      const tokens = itemOrgan
        .split(' ')
        .filter((t) => t.length >= 4 && !['prefeitura', 'municipal', 'estado', 'secretaria', 'instituto', 'fundacao'].includes(t));
      if (tokens.length > 0 && tokens.every((t) => normSig.includes(t))) {
        score += 45;
      }
    }
  }

  if (score === 0) return 0;

  // Bônus se UF coincidir
  const itemUf = String(item.uf || '').trim().toUpperCase();
  const sigUf = String(signal.ufHint || '').trim().toUpperCase();
  if (itemUf && sigUf && itemUf !== 'NACIONAL') {
    if (itemUf === sigUf) {
      score += 15;
    } else {
      // UF divergente em prefeituras/órgãos estaduais reduz fortemente a chance de ser o mesmo concurso
      return 0;
    }
  }

  // Bônus se banca coincidir
  const itemBanca = normalizeText(item.banca || '');
  const sigBanca = normalizeText(signal.bancaHint || '');
  if (itemBanca && sigBanca && (itemBanca.includes(sigBanca) || sigBanca.includes(itemBanca))) {
    score += 15;
  }

  // Bônus por relevância de TI no sinal oficial
  if (TI_CARGO_REGEX.test(sigText)) {
    score += 10;
  }

  // Peso de confiança da fonte oficial
  score += Math.round((signal.sourceTrust || 85) / 10);

  return score;
}

/**
 * Encontra a melhor evidência oficial (diário oficial / órgão / banca) para um concurso.
 */
export function findBestOfficialConfirmation(item, confirmationSignals = []) {
  let best = null;
  let bestScore = 0;

  for (const sig of confirmationSignals) {
    if (!sig || !sig.officialUrl) continue;
    const score = scoreConfirmationMatch(item, sig);
    if (score >= 55 && score > bestScore) {
      best = sig;
      bestScore = score;
    }
  }

  return best ? { signal: best, matchScore: bestScore } : null;
}

function isPlaceholder(value) {
  const s = String(value || '').trim();
  return !s || PLACEHOLDER_REGEX.test(s);
}

/**
 * Retorna true quando os 3 campos objetivos principais (salário, vagas e prazo) são placeholders genéricos.
 */
export function isHollowPlaceholderItem(item) {
  if (!item || typeof item !== 'object') return true;
  return (
    isPlaceholder(item.salario) &&
    isPlaceholder(item.vagas) &&
    isPlaceholder(item.prazoInscricao)
  );
}

/**
 * Verifica se existe evidência real de TI nos sinais de origem correspondentes ao item.
 */
export function hasTiEvidenceInSignals(item, sourceSignals = []) {
  if (!Array.isArray(sourceSignals) || sourceSignals.length === 0) return true;
  const itemOrgan = normalizeOrganEntity(item?.orgao || '');
  const itemUrls = new Set(
    [item?.linkEdital, item?.officialUrl, item?.sourceUrl]
      .filter(Boolean)
      .map((u) => String(u).trim().replace(/\/+$/, '').toLowerCase())
  );

  for (const sig of sourceSignals) {
    if (!sig) continue;
    const sigUrl = String(sig.link || sig.officialUrl || '').trim().replace(/\/+$/, '').toLowerCase();
    const sameUrl = sigUrl && itemUrls.has(sigUrl);
    const sigOrgan = normalizeOrganEntity(sig.orgaoHint || sig.title || '');
    const sameOrgan = Boolean(itemOrgan && sigOrgan && itemOrgan === sigOrgan);
    if (!sameUrl && !sameOrgan) continue;

    if (sig.hasExplicitTiEvidence === true) return true;
    const combined = `${sig.title || ''} ${sig.snippet || ''}`;
    if (TI_CARGO_REGEX.test(combined)) return true;
  }
  return false;
}

/**
 * Reconcilia um único item com evidências oficiais, regras de status, expiração e alertas.
 */
export function reconcileConcursoItem(
  rawItem,
  {
    confirmationSignals = [],
    previousItem = null,
    referenceIsoDate,
    checkedAtIso,
  } = {}
) {
  const todayIso = String(referenceIsoDate || new Date().toISOString().slice(0, 10)).slice(0, 10);
  const nowIso = checkedAtIso || new Date().toISOString();

  const item = { ...rawItem };
  const warnings = new Set(Array.isArray(item.dataQualityWarnings) ? item.dataQualityWarnings : []);

  const originalLink = String(item.linkEdital || '').trim();
  const originalTier = classifySourceUrlTier(originalLink);
  const matchedOfficial = findBestOfficialConfirmation(item, confirmationSignals);

  let officialUrl = '';
  let sourceUrl = '';
  let evidenceUrl = '';
  let verificationStatus = 'unconfirmed';
  let confidence = 45;
  let statusEvidence = '';
  let sourceName = '';

  if (matchedOfficial) {
    const sig = matchedOfficial.signal;
    officialUrl = sig.officialUrl;
    evidenceUrl = sig.evidenceUrl || sig.officialUrl;
    verificationStatus =
      sig.verificationTier === 'confirmed_official' ? 'confirmed_official' : 'confirmed_banca';
    confidence = verificationStatus === 'confirmed_official' ? 95 : 85;
    statusEvidence = `${sig.source}${sig.pubDate ? ` (${sig.pubDate})` : ''}: ${sig.title}`.slice(0, 220);

    // Se o link original era secundário, preserva como sourceUrl de descoberta e promove o link oficial como principal
    if (!originalTier.isOfficial && originalLink) {
      sourceUrl = originalLink;
      sourceName = inferPublisherNameFromUrl(originalLink, item.fonteNome);
    } else {
      sourceUrl = officialUrl;
      sourceName = sig.source;
    }

    // Precedência oficial em banca e prazo/retificação
    if (sig.bancaHint && !isPlaceholder(sig.bancaHint)) {
      if (!isPlaceholder(item.banca) && normalizeText(item.banca) !== normalizeText(sig.bancaHint)) {
        warnings.add(
          `Divergência de banca entre fonte secundária (${item.banca}) e fonte oficial (${sig.bancaHint}); aplicada precedência oficial.`
        );
      }
      item.banca = sig.bancaHint;
    }

    if (sig.deadlineHint) {
      const officialIso = parseDeadlineToIso(sig.deadlineHint);
      const currentIso = parseDeadlineToIso(item.prazoInscricao);
      if (officialIso && currentIso && officialIso !== currentIso) {
        warnings.add(
          `Divergência de prazo entre fonte secundária (${item.prazoInscricao}) e fonte oficial (${sig.deadlineHint}); mantida a data oficial.`
        );
        item.prazoInscricao = sig.isRectification
          ? `Prorrogado até ${sig.deadlineHint}`
          : sig.deadlineHint;
      } else if (officialIso && !currentIso) {
        item.prazoInscricao = sig.isRectification
          ? `Prorrogado até ${sig.deadlineHint}`
          : sig.deadlineHint;
      }
    }

    item.linkEdital = officialUrl;
    item.fonteNome = sig.source;
  } else if (originalTier.isOfficial) {
    officialUrl = originalLink;
    evidenceUrl = originalLink;
    sourceUrl = originalLink;
    verificationStatus = originalTier.tier === 'banca' ? 'confirmed_banca' : 'confirmed_official';
    confidence = verificationStatus === 'confirmed_official' ? 92 : 85;
    sourceName = inferPublisherNameFromUrl(originalLink, item.fonteNome);
    item.fonteNome = sourceName;
    statusEvidence = `Link oficial verificado diretamente em ${sourceName}.`;
  } else {
    // Fonte exclusivamente secundária
    sourceUrl = originalLink;
    officialUrl = '';
    evidenceUrl = '';
    verificationStatus = 'unconfirmed';
    confidence = originalLink ? 45 : 30;
    sourceName = inferPublisherNameFromUrl(originalLink, item.fonteNome);
    item.fonteNome = sourceName;
    statusEvidence = `Descoberto apenas em fonte secundária (${sourceName}); aguardando confirmação em diário oficial, portal do órgão ou banca.`;
  }

  // Regra 1: Nunca publicar como "Inscrições Abertas" ou "Edital Publicado" sem confirmação oficial
  if (verificationStatus === 'unconfirmed' && HIGH_CERTAINTY_STATUSES.has(item.status)) {
    const previousStatus = item.status;
    item.status = 'Previsto';
    warnings.add(
      `Status "${previousStatus}" informado apenas em fonte secundária; rebaixado automaticamente para "Previsto" até confirmação em fonte oficial ou banca.`
    );
  }

  // Regra 2: Expiração determinística de prazos vencidos
  const expired = isDeadlineExpired(item.prazoInscricao, todayIso);
  if (expired) {
    warnings.add(
      `Prazo de inscrição (${item.prazoInscricao}) vencido em relação a ${todayIso}; item não pode permanecer com inscrições abertas.`
    );
    if (item.status === 'Inscrições Abertas') {
      item.status = 'Previsto';
    }
  }

  // Regra 3: Campos faltantes nunca são inventados
  if (isPlaceholder(item.banca)) item.banca = 'A definir';
  if (isPlaceholder(item.vagas)) item.vagas = 'A confirmar no edital';
  if (isPlaceholder(item.salario)) item.salario = 'Conforme edital';
  if (isPlaceholder(item.prazoInscricao)) item.prazoInscricao = 'A definir';

  // Regra 4: Ausência de prazo em concursos ativos/publicados (não inventar)
  if (HIGH_CERTAINTY_STATUSES.has(item.status) && !parseDeadlineToIso(item.prazoInscricao)) {
    item.prazoInscricao = 'A confirmar no edital';
    warnings.add('Prazo exato de inscrição não confirmado automaticamente; verifique o cronograma no edital oficial.');
  }

  // Regra 5: Sinalizar cargo não exclusivo de TI
  if (isNonExclusiveTiCargo(item.cargo)) {
    warnings.add(
      'Cargo não exclusivo de TI: confirme no edital oficial os requisitos de formação e o peso das disciplinas de Tecnologia da Informação.'
    );
  }

  // Regra 6: Sinalizar ausência simultânea dos 3 dados objetivos principais
  if (isHollowPlaceholderItem(item)) {
    warnings.add(
      'Dados objetivos (salário, vagas e prazo) ainda não confirmados automaticamente; consulte o edital oficial antes de se inscrever.'
    );
  }

  const firstSeenAt = previousItem?.firstSeenAt || previousItem?.lastCheckedAt || nowIso;

  return {
    expired,
    item: {
      ...item,
      sourceName,
      sourceUrl,
      officialUrl: officialUrl || undefined,
      evidenceUrl: evidenceUrl || undefined,
      confidence,
      verificationStatus,
      lastCheckedAt: nowIso,
      firstSeenAt,
      statusEvidence,
      dataQualityWarnings: [...warnings],
    },
  };
}

/**
/**
 * Verifica se o item possui evidência própria de TI no nome do órgão ou na evidência de origem
 * (sem confiar isoladamente em `cargo`, que pode ter sido inferido/alucinado em execuções antigas).
 */
export function hasOwnTiSourceEvidence(item) {
  if (!item || typeof item !== 'object') return false;
  if (item.hasVerifiedTiEvidence === true) return true;
  const sourceEvidenceText = `${item.orgao || ''} ${item.statusEvidence || ''}`;
  return TI_CARGO_REGEX.test(sourceEvidenceText);
}

/**
 * Filtra itens anteriores saudáveis: descarta vencidos, cards 100% ocos (placeholders)
 * e itens genéricos sem evidência de TI.
 */
export function filterHealthyPreviousConcursos(previousConcursos = [], referenceIsoDate = '') {
  if (!Array.isArray(previousConcursos)) return [];
  return previousConcursos.filter((item) => {
    if (!item || typeof item !== 'object') return false;
    if (!item.id || !item.orgao || !item.cargo || !item.linkEdital) return false;
    if (referenceIsoDate && isDeadlineExpired(item.prazoInscricao, referenceIsoDate)) {
      return false;
    }
    if (isHollowPlaceholderItem(item)) {
      return false;
    }
    if (isNonExclusiveTiCargo(item.cargo) && !hasOwnTiSourceEvidence(item)) {
      return false;
    }
    return true;
  });
}

/**
 * Reconcilia lista completa de concursos: deduplica com precedência oficial,
 * remove inscrições vencidas, descarta cards genéricos sem evidência de TI
 * e preserva compatibilidade com o front e validadores.
 */
export function reconcileConcursosList(
  rawItems,
  {
    confirmationSignals = [],
    sourceSignals = [],
    previousConcursos = [],
    referenceIsoDate,
    checkedAtIso,
    dropExpired = true,
    dropHollowWithoutTiSignal = false,
    requireTiEvidence = false,
  } = {}
) {
  const prevById = new Map();
  const prevByKey = new Map();
  for (const prev of previousConcursos || []) {
    if (prev?.id) prevById.set(prev.id, prev);
    const key = buildDedupKey(prev || {});
    if (key) prevByKey.set(key, prev);
  }

  const byKey = new Map();
  const droppedExpired = [];
  const droppedHollow = [];
  const droppedNoTiEvidence = [];
  const mergedDuplicates = [];

  for (const raw of rawItems || []) {
    const dedupKey = buildDedupKey(raw);
    const previousItem = prevById.get(raw.id) || prevByKey.get(dedupKey) || null;
    const { expired, item } = reconcileConcursoItem(raw, {
      confirmationSignals,
      previousItem,
      referenceIsoDate,
      checkedAtIso,
    });

    if (dropExpired && expired) {
      droppedExpired.push({
        id: item.id,
        orgao: item.orgao,
        prazoInscricao: item.prazoInscricao,
      });
      continue;
    }

    const hasSignalTiEvidence = hasTiEvidenceInSignals(item, sourceSignals);
    const hasPreviousHealthyTi = Boolean(
      previousItem && !isHollowPlaceholderItem(previousItem) && !isNonExclusiveTiCargo(previousItem.cargo)
    );

    if (
      dropHollowWithoutTiSignal &&
      isHollowPlaceholderItem(item) &&
      !hasSignalTiEvidence
    ) {
      droppedHollow.push({
        id: item.id,
        orgao: item.orgao,
        cargo: item.cargo,
        reason: 'Todos os campos objetivos são placeholders e a fonte original não menciona TI.',
      });
      continue;
    }

    if (
      requireTiEvidence &&
      Array.isArray(sourceSignals) &&
      sourceSignals.length > 0 &&
      !hasSignalTiEvidence &&
      !hasPreviousHealthyTi &&
      !TI_CARGO_REGEX.test(item.orgao || '')
    ) {
      droppedNoTiEvidence.push({
        id: item.id,
        orgao: item.orgao,
        cargo: item.cargo,
        reason: 'Nenhuma evidência explícita de TI encontrada nos sinais coletados.',
      });
      continue;
    }

    const existing = byKey.get(dedupKey);
    if (!existing) {
      byKey.set(dedupKey, item);
      continue;
    }

    // Conflito de duplicado: vence maior confiança (oficial > banca > secundária)
    mergedDuplicates.push({ key: dedupKey, kept: existing.confidence >= item.confidence ? existing.orgao : item.orgao });
    if ((item.confidence || 0) > (existing.confidence || 0)) {
      // Preserva sourceUrl secundária do anterior se o vencedor oficial não tiver
      if (!item.sourceUrl && existing.sourceUrl) {
        item.sourceUrl = existing.sourceUrl;
      }
      byKey.set(dedupKey, item);
    } else if (!existing.sourceUrl && item.sourceUrl) {
      existing.sourceUrl = item.sourceUrl;
    }
  }

  return {
    concursos: [...byKey.values()],
    droppedExpired,
    droppedHollow,
    droppedNoTiEvidence,
    mergedDuplicates,
  };
}

/**
 * Guardião de publicação segura:
 * - Aceita 0, 1-3 ou 4+ itens validados quando `minItems = 0` (padrão atual).
 * - NUNCA preserva um `previousPayload` contaminado por placeholders genéricos.
 * - Se o candidato estiver contaminado por placeholders, descarta os placeholders em vez
 *   de preservar lixo anterior (publica estado vazio honesto ou apenas itens objetivos válidos).
 */
export function selectSafePublishPayload({
  candidatePayload,
  previousPayload,
  minItems = 0,
  maxHollowRatio = 0.75,
  referenceIsoDate = '',
  allowEmpty = true,
  preferCandidateOverPrevious = true,
} = {}) {
  const candidateList = Array.isArray(candidatePayload?.concursos) ? candidatePayload.concursos : [];
  const previousList = Array.isArray(previousPayload?.concursos) ? previousPayload.concursos : [];

  const candidateHollowCount = candidateList.filter((c) => isHollowPlaceholderItem(c)).length;
  const candidateHollowRatio =
    candidateList.length > 0 ? candidateHollowCount / candidateList.length : 0;

  const previousHollowCount = previousList.filter((c) => isHollowPlaceholderItem(c)).length;
  const previousHollowRatio =
    previousList.length > 0 ? previousHollowCount / previousList.length : 0;
  const previousExpiredCount = referenceIsoDate
    ? previousList.filter((c) => isDeadlineExpired(c.prazoInscricao, referenceIsoDate)).length
    : 0;
  const previousIsContaminated =
    previousList.length === 0 ||
    previousHollowCount > 0 ||
    previousHollowRatio > maxHollowRatio ||
    previousExpiredCount > 0;
  const previousIsHealthyAndEnough =
    !previousIsContaminated && previousList.length >= Math.max(1, minItems);

  const candidateIsHollowContaminated =
    candidateList.length > 0 && candidateHollowRatio > maxHollowRatio;
  const candidateMeetsMin =
    candidateList.length >= minItems && (allowEmpty || candidateList.length > 0);

  if (candidatePayload && candidateMeetsMin && !candidateIsHollowContaminated) {
    if (candidateList.length === 0 && !preferCandidateOverPrevious && previousIsHealthyAndEnough) {
      return {
        payload: previousPayload,
        preservedPrevious: true,
        reason: `Falha técnica sem novos itens; preservado último JSON íntegro anterior (${previousList.length} concursos sem placeholders).`,
      };
    }

    return {
      payload: candidatePayload,
      preservedPrevious: false,
      reason:
        candidateList.length === 0
          ? 'Nenhum concurso de TI passou na validação hoje; publicado estado vazio editorial honesto.'
          : `Novo payload validado com sucesso (${candidateList.length} concurso(s) de TI).`,
    };
  }

  // Só preserva o JSON anterior se ele for 100% livre de placeholders e expirados
  if (previousIsHealthyAndEnough) {
    return {
      payload: previousPayload,
      preservedPrevious: true,
      reason: candidateIsHollowContaminated
        ? `Novo payload tem ${candidateHollowCount}/${candidateList.length} cards apenas com placeholders genéricos; preservado payload anterior íntegro sem placeholders.`
        : `Novo payload insuficiente (${candidateList.length} itens < mínimo ${minItems}); preservado último JSON íntegro anterior sem placeholders.`,
    };
  }

  // Nunca preservar JSON anterior com placeholders: publica somente itens limpos ou estado vazio honesto
  if (candidatePayload) {
    const cleanItems = candidateList.filter((c) => !isHollowPlaceholderItem(c));
    return {
      payload: {
        ...candidatePayload,
        concursos: cleanItems,
      },
      preservedPrevious: false,
      reason:
        cleanItems.length > 0
          ? `Descartados ${candidateList.length - cleanItems.length} cards placeholder; publicados ${cleanItems.length} concurso(s) validado(s) sem preservar JSON anterior com placeholders.`
          : 'Nenhum card objetivo válido sobreviveu e JSON anterior continha placeholders; publicado estado vazio editorial honesto.',
    };
  }

  return {
    payload: null,
    preservedPrevious: false,
    reason: 'Nem o novo payload nem o anterior são válidos sem placeholders.',
  };
}
