/**
 * Fallback determinístico de curadoria de concursos de TI (sem dependência de LLM).
 *
 * Acionado automaticamente quando o Gemini sofre timeout, erro de rede/cota ou chave ausente.
 * Princípios inegociáveis:
 * 1. Só promove sinais com evidência explícita de TI (nunca transforma listagens genéricas
 *    de prefeituras/secretarias/bancas sem TI em cards de concurso de TI).
 * 2. Nunca inventa cargo específico, número de vagas, salário, banca ou prazo: extrai
 *    apenas dados literais presentes nos sinais validados (`confirm` + `discover`) e usa
 *    rótulos neutros ("Conforme edital" / "A confirmar no edital" / "A definir") quando ausentes.
 * 3. Suporta 0, 1-3 ou 4+ concursos validados sem quebrar e sem preservar placeholders antigos.
 */

import {
  TI_KEYWORDS_REGEX,
  GENERIC_ROUNDUP_REGEX,
  AUXILIARY_SUBNEWS_REGEX,
  extractDeadlineHint,
  inferStatusHint,
  matchesTargetOrgan,
} from './adapters.mjs';
import {
  isDeadlineExpired,
  parseDeadlineToIso,
  inferPublisherNameFromUrl,
  isHollowPlaceholderItem,
  reconcileConcursosList,
} from './reconcile.mjs';

const KNOWN_BANCAS = [
  ['FGV', /\b(?:fgv|funda[cç][aã]o getulio vargas)\b/i],
  ['Cebraspe', /\b(?:cebraspe|cespe)\b/i],
  ['Cesgranrio', /\bcesgranrio\b/i],
  ['FCC', /\b(?:fcc|funda[cç][aã]o carlos chagas)\b/i],
  ['Vunesp', /\bvunesp\b/i],
  ['IBFC', /\bibfc\b/i],
  ['IDECAN', /\bidecan\b/i],
  ['Quadrix', /\bquadrix\b/i],
  ['Instituto AOCP', /\b(?:instituto\s+)?aocp\b/i],
  ['Fundatec', /\bfundatec\b/i],
  ['Selecon', /\bselecon\b/i],
  ['IADES', /\biades\b/i],
  ['Consulplan', /\b(?:instituto\s+)?consulplan\b/i],
  ['Instituto Access', /\binstituto\s+access\b/i],
  ['FEPESE', /\bfepese\b/i],
];

const BRAZIL_UF_CODES = new Set([
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS',
  'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC',
  'SP', 'SE', 'TO',
]);

const EXPLICIT_TI_CARGO_PATTERNS = [
  /\b(Auditor(?:\s+Federal)?(?:\s+de\s+Controle\s+Externo)?\s*(?:[-–—]\s*)?(?:[ÁA]rea\s+de\s+|Especialidade\s+)?(?:Tecnologia da Informa[cç][aã]o|TI))\b/i,
  /\b(Perito\s+Criminal(?:\s+Federal)?\s*(?:[-–—]\s*)?(?:[ÁA]rea\s+)?(?:de\s+|em\s+)?Inform[aá]tica)\b/i,
  /\b(Analista(?:\s+Judici[aá]rio|\s+T[eé]cnico|\s+do\s+Seguro\s+Social|\s+Ministerial)?\s*(?:[-–—]\s*)?(?:de\s+|em\s+|Especialidade\s+)?(?:Tecnologia da Informa[cç][aã]o(?:\s+e\s+Comunica[cç][aã]o)?|TI|Sistemas|Dados|Seguran[cç]a da Informa[cç][aã]o|Infraestrutura(?:\s+de\s+TI)?|Suporte(?:\s+em\s+TI)?))\b/i,
  /\b(T[eé]cnico(?:\s+Judici[aá]rio|\s+Ministerial)?\s*(?:[-–—]\s*)?(?:de\s+|em\s+)?(?:Tecnologia da Informa[cç][aã]o(?:\s+e\s+Comunica[cç][aã]o)?|Inform[aá]tica|TI|Sistemas|Suporte))\b/i,
  /\b(Especialista\s+(?:em\s+|de\s+)?(?:Tecnologia da Informa[cç][aã]o|TI|Seguran[cç]a da Informa[cç][aã]o|Dados|Infraestrutura))\b/i,
  /\b(Engenheiro\s+de\s+(?:Software|Dados|Seguran[cç]a|Sistemas))\b/i,
  /\b(Cientista\s+de\s+Dados)\b/i,
  /\b(Desenvolvedor(?:a)?(?:\s+de\s+Sistemas|\s+de\s+Software)?)\b/i,
  /\b(Programador(?:a)?(?:\s+de\s+Sistemas)?)\b/i,
];

function slugifyId(text) {
  return String(text || 'concurso-ti')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

/**
 * Extrai salário APENAS se constar literalmente no texto da fonte (nunca inventa).
 */
export function extractFactualSalary(text) {
  const clean = String(text || '');
  const match = clean.match(
    /(?:at[eé]\s+)?R\$\s*\d{1,3}(?:\.\d{3})*(?:,\d{2})?(?:\s*mil)?/i
  );
  if (!match) return 'Conforme edital';
  return match[0].replace(/\s+/g, ' ').trim();
}

/**
 * Extrai vagas APENAS se constar número explícito na fonte (nunca inventa).
 */
export function extractFactualVacancies(text) {
  const clean = String(text || '');
  const match = clean.match(
    /\b(\d{1,4}(?:\.\d{3})?)\s+vagas?(?:\s*(?:\+|e)\s*(?:CR|cadastro\s+de\s+reserva))?/i
  );
  if (!match) return 'A confirmar no edital';
  return match[0].replace(/\s+/g, ' ').trim();
}

/**
 * Extrai banca organizadora APENAS se explicitamente citada no sinal.
 */
export function extractFactualBanca(signal) {
  const hint = String(signal?.bancaHint || '').trim();
  if (hint) return hint;
  const combined = `${signal?.title || ''} ${signal?.snippet || ''}`;
  for (const [label, regex] of KNOWN_BANCAS) {
    if (regex.test(combined)) return label;
  }
  return 'A definir';
}

/**
 * Extrai UF apenas se presente no sinal ou inferível por órgão nacional conhecido.
 */
export function extractFactualUf(signal, organMatch) {
  const hint = String(signal?.ufHint || '').trim().toUpperCase();
  if (hint && (BRAZIL_UF_CODES.has(hint) || hint === 'NACIONAL')) {
    return hint === 'NACIONAL' ? 'Nacional' : hint;
  }
  const combined = `${signal?.title || ''} ${signal?.snippet || ''}`;
  const ufMatch = combined.match(/(?:\(|\/|-\s*)([A-Z]{2})(?:\)|\b)/);
  if (ufMatch && BRAZIL_UF_CODES.has(ufMatch[1])) {
    return ufMatch[1];
  }
  if (organMatch?.scope && ['federal', 'tribunal-federal', 'empresa-ti'].includes(organMatch.scope)) {
    return 'Nacional';
  }
  return 'A confirmar';
}

/**
 * Extrai cargo explícito de TI do título/snippet; nunca inventa "Analista de TI" se não constar.
 */
export function extractFactualTiCargo(signal, organMatch) {
  const combined = `${signal?.title || ''} ${signal?.snippet || ''}`;
  for (const rx of EXPLICIT_TI_CARGO_PATTERNS) {
    const match = combined.match(rx);
    if (match && match[1]) {
      return match[1].replace(/\s+/g, ' ').trim();
    }
  }
  if (organMatch?.scope === 'empresa-ti' || TI_KEYWORDS_REGEX.test(combined)) {
    return 'Cargos de Tecnologia da Informação (ver edital)';
  }
  return '';
}

/**
 * Extrai nome limpo do órgão a partir de `orgaoHint`, catálogo alvo ou título da notícia.
 */
export function extractFactualOrgao(signal, organMatch) {
  if (organMatch?.name) return organMatch.name;
  const hint = String(signal?.orgaoHint || '').trim();
  if (hint && hint.length >= 3 && !/^(concurso|edital|noticia|notícia)$/i.test(hint)) {
    return hint.slice(0, 90);
  }
  const rawTitle = String(signal?.title || '').trim();
  const cleaned = rawTitle
    .replace(/^Concurso\s+(?:P[uú]blico\s+)?(?:da\s+|do\s+|de\s+|para\s+)?/i, '')
    .split(/\s*(?:[-–—:|]|abre|publica|lan[cç]a|divulga|tem|autoriza|prev[eê]|com\s+\d+)\s*/i)[0]
    .trim();
  if (cleaned.length >= 3 && cleaned.length <= 90) return cleaned;
  return '';
}

function selectTopicAndStudyPlan(text, blogCatalog = []) {
  const combined = String(text || '');
  const validSlugs = new Set((blogCatalog || []).map((b) => b.slug));
  const pickSlugs = (candidates) => candidates.filter((s) => validSlugs.has(s)).slice(0, 3);

  if (/\b(seguran[cç]a|ciber|lgpd|criptografia|iso\s*27002|perito|forense)\b/i.test(combined)) {
    return {
      topicoRecomendado: 'Segurança da Informação',
      materiasDestaque: ['Segurança da Informação', 'ISO/IEC 27002:2022', 'LGPD', 'Redes de Computadores'],
      artigosRelacionados: pickSlugs([
        'iso-27002-2022-4-temas-93-controles',
        'criptografia-simetrica-assimetrica-assinatura-digital',
        '7-principios-da-lgpd',
      ]),
    };
  }
  if (/\b(banco de dados|sql|dados|business intelligence|bi|cientista de dados|engenheiro de dados)\b/i.test(combined)) {
    return {
      topicoRecomendado: 'Bancos de Dados',
      materiasDestaque: ['Bancos de Dados & SQL', 'Modelagem & Normalização', 'Ciência de Dados', 'LGPD'],
      artigosRelacionados: pickSlugs([
        'normalizacao-banco-de-dados-1fn-2fn-3fn',
        'hash-vs-arvore-b-mais',
        '7-principios-da-lgpd',
      ]),
    };
  }
  if (/\b(governan[cç]a|cobit|itil|auditor|controle externo|gest[aã]o de ti)\b/i.test(combined)) {
    return {
      topicoRecomendado: 'Governança & Gestão de TI',
      materiasDestaque: ['COBIT 2019', 'ITIL 4', 'Gestão & Contratação de TI', 'LGPD'],
      artigosRelacionados: pickSlugs([
        'cobit-2019-governanca-vs-gestao-edm',
        'itil4-cadeia-de-valor',
        '7-principios-da-lgpd',
      ]),
    };
  }
  if (/\b(cloud|kubernetes|docker|infraestrutura|redes|devops|suporte)\b/i.test(combined)) {
    return {
      topicoRecomendado: 'Arquitetura de Software',
      materiasDestaque: ['Cloud Computing', 'Redes TCP/IP & OSI', 'Docker & Kubernetes', 'Segurança da Informação'],
      artigosRelacionados: pickSlugs([
        'cloud-computing-iaas-paas-saas-modelos-servico',
        'modelo-osi-vs-tcp-ip-portas-protocolos',
        'docker-compose-yml-containers-principais-comandos',
      ]),
    };
  }
  if (/\b(java|python|desenvolvedor|programador|desenvolvimento)\b/i.test(combined)) {
    return {
      topicoRecomendado: 'Linguagens (Java/Python)',
      materiasDestaque: ['Java & Python', 'Engenharia de Software', 'Padrões GoF', 'Bancos de Dados'],
      artigosRelacionados: pickSlugs([
        'list-vs-set-vs-map-java',
        'python-list-dict-try-except',
        'gof-3-padroes-fgv',
      ]),
    };
  }

  return {
    topicoRecomendado: 'Engenharia de Software',
    materiasDestaque: ['Engenharia de Software', 'Bancos de Dados', 'Segurança da Informação', 'Governança de TI'],
    artigosRelacionados: pickSlugs([
      'gof-3-padroes-fgv',
      'normalizacao-banco-de-dados-1fn-2fn-3fn',
      'itil4-cadeia-de-valor',
    ]),
  };
}

/**
 * Verifica se um sinal bruto possui evidência real e explícita de TI para originar um card.
 */
export function hasExplicitTiSignalEvidence(signal) {
  if (!signal || typeof signal !== 'object') return false;
  const title = String(signal.title || '').trim();
  const snippet = String(signal.snippet || '').trim();
  if (!title) return false;
  if (GENERIC_ROUNDUP_REGEX.test(title) || AUXILIARY_SUBNEWS_REGEX.test(title)) {
    return false;
  }
  const combined = `${title} ${snippet}`;
  const organMatch = matchesTargetOrgan(combined);
  if (organMatch?.scope === 'empresa-ti') return true;
  if (signal.hasExplicitTiEvidence === true && TI_KEYWORDS_REGEX.test(combined)) return true;
  return TI_KEYWORDS_REGEX.test(combined);
}

/**
 * Constrói uma lista determinística de concursos de TI a partir de sinais `confirm` + `discover`
 * já coletados, sem inventar nenhum dado objetivo e aplicando toda a camada de reconciliação.
 */
export function buildDeterministicConcursosFromSignals({
  signals = [],
  confirmationSignals = [],
  previousConcursos = [],
  blogCatalog = [],
  referenceIsoDate,
  checkedAtIso,
  logger = console,
} = {}) {
  const todayIso = String(referenceIsoDate || new Date().toISOString().slice(0, 10)).slice(0, 10);
  const nowIso = checkedAtIso || new Date().toISOString();
  const allSignals = [...(confirmationSignals || []), ...(signals || [])];

  const eligibleSignals = allSignals.filter((sig) => hasExplicitTiSignalEvidence(sig));
  const rawCandidates = [];

  for (const sig of eligibleSignals) {
    const combined = `${sig.title || ''} ${sig.snippet || ''}`;
    const organMatch = matchesTargetOrgan(combined);
    const orgao = extractFactualOrgao(sig, organMatch);
    const cargo = extractFactualTiCargo(sig, organMatch);
    const linkEdital = sig.officialUrl || sig.link;
    if (!orgao || !cargo || !linkEdital) continue;

    const rawDeadline = sig.deadlineHint || extractDeadlineHint(combined);
    const validDeadlineIso = parseDeadlineToIso(rawDeadline);
    if (validDeadlineIso && isDeadlineExpired(rawDeadline, todayIso)) {
      logger?.warn?.(
        `[fallback-deterministico] Descartado sinal com prazo vencido (${rawDeadline}): ${orgao}`
      );
      continue;
    }

    const salario = extractFactualSalary(combined);
    const vagas = extractFactualVacancies(combined);
    const prazoInscricao = validDeadlineIso ? rawDeadline : 'A definir';
    const banca = extractFactualBanca(sig);
    const uf = extractFactualUf(sig, organMatch);
    const status = sig.statusHint || inferStatusHint(combined) || 'Previsto';
    const studyPlan = selectTopicAndStudyPlan(combined, blogCatalog);
    const publisher = sig.source || inferPublisherNameFromUrl(linkEdital);

    const bancaText = banca !== 'A definir' ? `com banca ${banca}` : 'com banca a confirmar no edital';
    const resumoEditorial =
      `Oportunidade identificada com evidência de TI para ${orgao} (${cargo}), ${bancaText}. ` +
      `Priorize a revisão ativa em ${studyPlan.topicoRecomendado} e confirme requisitos, vagas, remuneração e cronograma diretamente na fonte oficial.`;

    rawCandidates.push({
      id: slugifyId(`${orgao}-${cargo}`),
      orgao,
      cargo,
      banca,
      uf,
      salario,
      vagas,
      status,
      prazoInscricao,
      linkEdital,
      fonteNome: publisher,
      resumoEditorial,
      topicoRecomendado: studyPlan.topicoRecomendado,
      materiasDestaque: studyPlan.materiasDestaque,
      artigosRelacionados: studyPlan.artigosRelacionados,
    });
  }

  const reconciled = reconcileConcursosList(rawCandidates, {
    confirmationSignals,
    sourceSignals: allSignals,
    previousConcursos,
    referenceIsoDate: todayIso,
    checkedAtIso: nowIso,
    dropExpired: true,
    dropHollowWithoutTiSignal: true,
    requireTiEvidence: true,
  });

  // No fallback determinístico, se um item só foi visto em fonte secundária (unconfirmed)
  // E não trouxe nenhum dado objetivo (salário, vagas e prazo todos placeholders), descartamos
  // para evitar cards vazios sem substância.
  const filteredConcursos = [];
  const droppedWeakUnconfirmed = [];
  for (const item of reconciled.concursos) {
    if (isHollowPlaceholderItem(item) && item.verificationStatus === 'unconfirmed') {
      droppedWeakUnconfirmed.push({
        id: item.id,
        orgao: item.orgao,
        reason: 'Fonte secundária sem confirmação oficial e sem dados objetivos (salário, vagas ou prazo).',
      });
      continue;
    }
    filteredConcursos.push(item);
  }

  const finalConcursos = filteredConcursos.slice(0, 10);
  const panoramaEditorial = buildEditorialPanoramaForCount(finalConcursos.length);

  logger?.log?.(
    `[fallback-deterministico] Sinais analisados: ${allSignals.length} | Com evidência TI: ${eligibleSignals.length} | ` +
      `Publicáveis após reconciliação: ${finalConcursos.length} (vencidos: ${reconciled.droppedExpired.length}, ` +
      `ocos sem TI: ${reconciled.droppedHollow.length}, secundários sem dados: ${droppedWeakUnconfirmed.length}).`
  );

  return {
    concursos: finalConcursos,
    panoramaEditorial,
    stats: {
      totalSignals: allSignals.length,
      eligibleTiSignals: eligibleSignals.length,
      droppedExpired: reconciled.droppedExpired.length,
      droppedHollow: reconciled.droppedHollow.length,
      droppedNoTiEvidence: reconciled.droppedNoTiEvidence.length,
      droppedWeakUnconfirmed: droppedWeakUnconfirmed.length,
      publishedCount: finalConcursos.length,
    },
  };
}

export function buildEditorialPanoramaForCount(count) {
  if (count === 0) {
    return [
      'Na coleta automatizada de hoje, nenhum novo edital de Tecnologia da Informação passou por todos os critérios de verificação de evidência de TI e prazo vigente. Por transparência editorial, não publicamos cards genéricos de prefeituras, secretarias ou concursos sem comprovação de vagas ou cargos de TI.',
      'Enquanto aguardamos novas publicações verificadas no Diário Oficial e nas bancas organizadoras, aproveite os guias permanentes por órgão abaixo (MPU, TCU, TJ-PE e Polícia Federal), o mini-simulado comentado e os flashcards de repetição espaçada (SRS) para fortalecer o núcleo mais cobrado em provas de TI.',
    ];
  }
  if (count <= 3) {
    return [
      `Na coleta de hoje, ${count === 1 ? '1 seleção de Tecnologia da Informação passou' : `${count} seleções de Tecnologia da Informação passaram`} pela checagem rigorosa de evidência de TI e prazo ativo. Mantemos apenas editais com vínculo comprovado à área de TI, descartando listagens genéricas ou sem dados verificáveis.`,
      'Além das oportunidades validadas acima, utilize os guias permanentes de órgãos de referência (MPU, TCU, TJ-PE e Polícia Federal), os cadernos teóricos e os flashcards SRS para manter sua preparação contínua mesmo em dias com poucos editais publicados.',
    ];
  }
  return [
    'O radar de concursos de Tecnologia da Informação reúne seleções verificadas com evidência explícita de cargos ou área de TI no setor público brasileiro, priorizando editais com inscrições abertas, publicação oficial recente e bancas identificadas.',
    'Cada card abaixo conecta o concurso às matérias prioritárias da banca, aos artigos técnicos comentados e aos flashcards de repetição espaçada (SRS) do Flash Concurso TI. Valide sempre datas, requisitos e eventuais retificações diretamente no edital oficial.',
  ];
}
