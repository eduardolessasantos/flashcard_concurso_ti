/**
 * Catálogo estruturado de fontes públicas (Camada de Descoberta + Camada de Confirmação)
 * e registro de órgãos-alvo prioritários para concursos de TI no Brasil.
 *
 * Regras de governança:
 * - Fontes secundárias (agregadores, blogs, Google News) têm role: 'discover' e trust <= 60.
 *   Elas NUNCA confirmam sozinhas status como "Inscrições Abertas" ou "Edital Publicado".
 * - Fontes oficiais (DOU/diários oficiais, Querido Diário, portais oficiais de bancas)
 *   têm role: 'confirm' ou 'both' e trust >= 85.
 * - Fontes com bloqueio WAF/403, login obrigatório, robots.txt restritivo ou SPA client-side
 *   permanecem cadastradas com enabled: false e justificativa explícita em notes.
 */

export const BOT_USER_AGENT =
  'FlashConcursoTI-Bot/1.0 (+https://flashconcursoti.com.br/concursos-abertos/)';

export const BANCA_DOMAINS = [
  'cebraspe.org.br',
  'cespe.unb.br',
  'fgv.br',
  'conhecimento.fgv.br',
  'concursosfcc.com.br',
  'fcc.org.br',
  'vunesp.com.br',
  'cesgranrio.org.br',
  'ibfc.org.br',
  'institutoaocp.org.br',
  'quadrix.org.br',
  'idecan.org.br',
  'institutoconsulplan.org.br',
  'institutoaccess.org.br',
  'access.org.br',
  'fundatec.org.br',
  'iades.com.br',
  'institutoavalie.org.br',
  'selecon.org.br',
];

export const OFFICIAL_GOV_SUFFIXES = [
  '.gov.br',
  '.jus.br',
  '.mp.br',
  '.leg.br',
  '.def.br',
  '.tc.br',
];

export const OFFICIAL_DIARY_DOMAINS = [
  'in.gov.br',
  'queridodiario.ok.org.br',
  'api.queridodiario.org.br',
  'data.queridodiario.ok.org.br',
  'imprensaoficial.com.br',
  'ioerj.com.br',
  'diariooficial.sp.gov.br',
];

export const SECONDARY_NEWS_DOMAINS = [
  'pciconcursos.com.br',
  'acheconcursos.com.br',
  'news.google.com',
  'blog.grancursosonline.com.br',
  'grancursosonline.com.br',
  'estrategiaconcursos.com.br',
  'concursos.estrategia.com',
  'concursosnobrasil.com',
  'folha.qconcursos.com',
  'qconcursos.com',
  'direcaoconcursos.com.br',
  'jcconcursos.com.br',
];

/**
 * Órgãos prioritários monitorados para TI no serviço público brasileiro.
 * Usados para normalização de entidades, matching entre Descoberta e Confirmação
 * e consultas segmentadas.
 */
export const TARGET_ORGANS = [
  {
    id: 'mpu',
    name: 'MPU',
    fullName: 'Ministério Público da União',
    sphere: 'federal',
    scope: 'ministerio-publico',
    officialDomains: ['mpu.mp.br', 'mpf.mp.br'],
    aliases: ['mpu', 'ministerio publico da uniao'],
  },
  {
    id: 'tcu',
    name: 'TCU',
    fullName: 'Tribunal de Contas da União',
    sphere: 'federal',
    scope: 'controle',
    officialDomains: ['portal.tcu.gov.br', 'tcu.gov.br'],
    aliases: ['tcu', 'tribunal de contas da uniao'],
  },
  {
    id: 'cgu',
    name: 'CGU',
    fullName: 'Controladoria-Geral da União',
    sphere: 'federal',
    scope: 'controle',
    officialDomains: ['gov.br/cgu', 'cgu.gov.br'],
    aliases: ['cgu', 'controladoria geral da uniao'],
  },
  {
    id: 'pf',
    name: 'Polícia Federal',
    fullName: 'Polícia Federal',
    sphere: 'federal',
    scope: 'seguranca-publica',
    officialDomains: ['gov.br/pf', 'pf.gov.br'],
    aliases: ['policia federal', 'dpf'],
  },
  {
    id: 'prf',
    name: 'PRF',
    fullName: 'Polícia Rodoviária Federal',
    sphere: 'federal',
    scope: 'seguranca-publica',
    officialDomains: ['gov.br/prf', 'prf.gov.br'],
    aliases: ['prf', 'policia rodoviaria federal'],
  },
  {
    id: 'bacen',
    name: 'Banco Central (BCB)',
    fullName: 'Banco Central do Brasil',
    sphere: 'federal',
    scope: 'financeiro',
    officialDomains: ['bcb.gov.br'],
    aliases: ['bcb', 'bacen', 'banco central', 'banco central do brasil'],
  },
  {
    id: 'bndes',
    name: 'BNDES',
    fullName: 'Banco Nacional de Desenvolvimento Econômico e Social',
    sphere: 'federal',
    scope: 'financeiro',
    officialDomains: ['bndes.gov.br'],
    aliases: ['bndes'],
  },
  {
    id: 'bb',
    name: 'Banco do Brasil',
    fullName: 'Banco do Brasil S.A.',
    sphere: 'federal',
    scope: 'empresa-publica',
    officialDomains: ['bb.com.br'],
    aliases: ['banco do brasil'],
  },
  {
    id: 'caixa',
    name: 'Caixa Econômica Federal',
    fullName: 'Caixa Econômica Federal',
    sphere: 'federal',
    scope: 'empresa-publica',
    officialDomains: ['caixa.gov.br'],
    aliases: ['caixa', 'caixa economica federal', 'cef'],
  },
  {
    id: 'petrobras',
    name: 'Petrobras',
    fullName: 'Petróleo Brasileiro S.A.',
    sphere: 'federal',
    scope: 'empresa-publica',
    officialDomains: ['petrobras.com.br'],
    aliases: ['petrobras'],
  },
  {
    id: 'serpro',
    name: 'SERPRO',
    fullName: 'Serviço Federal de Processamento de Dados',
    sphere: 'federal',
    scope: 'empresa-ti',
    officialDomains: ['serpro.gov.br'],
    aliases: ['serpro'],
  },
  {
    id: 'dataprev',
    name: 'Dataprev',
    fullName: 'Empresa de Tecnologia e Informações da Previdência',
    sphere: 'federal',
    scope: 'empresa-ti',
    officialDomains: ['dataprev.gov.br'],
    aliases: ['dataprev'],
  },
  {
    id: 'prodesp',
    name: 'Prodesp',
    fullName: 'Companhia de Processamento de Dados do Estado de São Paulo',
    sphere: 'estadual',
    scope: 'empresa-ti',
    officialDomains: ['prodesp.sp.gov.br'],
    aliases: ['prodesp'],
  },
  {
    id: 'prodam',
    name: 'Prodam',
    fullName: 'Empresa de Tecnologia da Informação e Comunicação do Município de São Paulo',
    sphere: 'municipal',
    scope: 'empresa-ti',
    officialDomains: ['prodam.sp.gov.br', 'prodam.am.gov.br'],
    aliases: ['prodam', 'prodam-sp', 'prodam-am'],
  },
  {
    id: 'celepar',
    name: 'Celepar',
    fullName: 'Companhia de Tecnologia da Informação e Comunicação do Paraná',
    sphere: 'estadual',
    scope: 'empresa-ti',
    officialDomains: ['celepar.pr.gov.br'],
    aliases: ['celepar'],
  },
  {
    id: 'procergs',
    name: 'Procergs',
    fullName: 'Centro de Tecnologia da Informação e Comunicação do Estado do Rio Grande do Sul',
    sphere: 'estadual',
    scope: 'empresa-ti',
    officialDomains: ['procergs.rs.gov.br'],
    aliases: ['procergs'],
  },
  {
    id: 'prodemge',
    name: 'Prodemge',
    fullName: 'Companhia de Tecnologia da Informação do Estado de Minas Gerais',
    sphere: 'estadual',
    scope: 'empresa-ti',
    officialDomains: ['prodemge.gov.br'],
    aliases: ['prodemge'],
  },
  {
    id: 'inss',
    name: 'INSS',
    fullName: 'Instituto Nacional do Seguro Social',
    sphere: 'federal',
    scope: 'previdencia',
    officialDomains: ['gov.br/inss'],
    aliases: ['inss', 'instituto nacional do seguro social'],
  },
  {
    id: 'rfb',
    name: 'Receita Federal',
    fullName: 'Secretaria Especial da Receita Federal do Brasil',
    sphere: 'federal',
    scope: 'fiscal',
    officialDomains: ['gov.br/receitafederal'],
    aliases: ['receita federal', 'rfb'],
  },
  {
    id: 'stj',
    name: 'STJ',
    fullName: 'Superior Tribunal de Justiça',
    sphere: 'federal',
    scope: 'judiciario',
    officialDomains: ['stj.jus.br'],
    aliases: ['stj', 'superior tribunal de justica'],
  },
  {
    id: 'stf',
    name: 'STF',
    fullName: 'Supremo Tribunal Federal',
    sphere: 'federal',
    scope: 'judiciario',
    officialDomains: ['stf.jus.br'],
    aliases: ['stf', 'supremo tribunal federal'],
  },
  {
    id: 'tj-pe',
    name: 'TJ-PE',
    fullName: 'Tribunal de Justiça de Pernambuco',
    sphere: 'estadual',
    scope: 'judiciario',
    officialDomains: ['tjpe.jus.br'],
    aliases: ['tj-pe', 'tjpe', 'tribunal de justica de pernambuco'],
  },
  {
    id: 'dpdf',
    name: 'DPDF',
    fullName: 'Defensoria Pública do Distrito Federal',
    sphere: 'distrital',
    scope: 'defensoria',
    officialDomains: ['defensoria.df.gov.br'],
    aliases: ['dpdf', 'defensoria publica do distrito federal'],
  },
  {
    id: 'sefaz',
    name: 'SEFAZ',
    fullName: 'Secretarias Estaduais de Fazenda',
    sphere: 'estadual',
    scope: 'fiscal',
    officialDomains: ['.fazenda.', '.sefaz.'],
    aliases: ['sefaz', 'secretaria de fazenda', 'secretaria da fazenda'],
  },
  {
    id: 'tribunais',
    name: 'Tribunais (TJ / TRF / TRT / TRE)',
    fullName: 'Poder Judiciário (TJ, TRF, TRT, TRE)',
    sphere: 'misto',
    scope: 'judiciario',
    officialDomains: ['.jus.br'],
    aliases: ['tribunal de justica', 'trf', 'trt', 'tre'],
  },
];

/**
 * Catálogo completo de fontes públicas com metadados de camada, confiança e saúde.
 */
export const PUBLIC_SOURCES = [
  // =========================================================================
  // CAMADA 1 — DESCOBERTA (fontes existentes preservadas com trust secundário)
  // =========================================================================
  {
    id: 'pci-informatica',
    name: 'PCI Concursos — Informática & TI',
    url: 'https://www.pciconcursos.com.br/concursos/informatica/',
    type: 'html-pci',
    role: 'discover',
    trust: 55,
    scope: 'nacional-ti',
    enabled: true,
    timeoutMs: 12000,
    cacheTtlHours: 6,
    maxItems: 20,
    notes: 'Agregador secundário de editais de TI; útil para descoberta rápida, exige confirmação oficial para status definitivo.',
  },
  {
    id: 'google-news-editais-ti',
    name: 'Google News — Editais de TI',
    url: 'https://news.google.com/rss/search?q=concurso+%22tecnologia+da+informa%C3%A7%C3%A3o%22+OR+%22analista+de+TI%22+OR+%22analista+de+sistemas%22+edital+when:21d&hl=pt-BR&gl=BR&ceid=BR:pt-419',
    type: 'rss-google-news',
    role: 'discover',
    trust: 45,
    scope: 'nacional-ti',
    enabled: true,
    timeoutMs: 12000,
    cacheTtlHours: 6,
    maxItems: 12,
    notes: 'Feed RSS de descoberta ampla de notícias sobre editais de TI (últimos 21 dias).',
  },
  {
    id: 'google-news-orgaos-ti',
    name: 'Google News — Órgãos Públicos de TI',
    url: 'https://news.google.com/rss/search?q=concurso+(dataprev+OR+serpro+OR+prodesp+OR+prodam+OR+celepar+OR+procergs+OR+prodemge+OR+%22perito+criminal%22+informatica)+when:30d&hl=pt-BR&gl=BR&ceid=BR:pt-419',
    type: 'rss-google-news',
    role: 'discover',
    trust: 45,
    scope: 'empresas-ti-pericia',
    enabled: true,
    timeoutMs: 12000,
    cacheTtlHours: 6,
    maxItems: 12,
    notes: 'Feed RSS de descoberta para empresas públicas de TI e perícia criminal em informática.',
  },
  {
    id: 'gran-cursos-rss',
    name: 'Gran Cursos Blog — Feed RSS',
    url: 'https://blog.grancursosonline.com.br/feed/',
    type: 'rss',
    role: 'discover',
    trust: 50,
    scope: 'editorial-secundario',
    enabled: true,
    timeoutMs: 12000,
    cacheTtlHours: 6,
    maxItems: 15,
    notes: 'Blog preparatório secundário; filtrado por termos de TI e usado apenas para descoberta.',
  },
  {
    id: 'estrategia-rss',
    name: 'Estratégia Concursos — Feed RSS',
    url: 'https://www.estrategiaconcursos.com.br/blog/feed/',
    type: 'rss',
    role: 'discover',
    trust: 50,
    scope: 'editorial-secundario',
    enabled: true,
    timeoutMs: 12000,
    cacheTtlHours: 6,
    maxItems: 15,
    notes: 'Blog preparatório secundário; filtrado por termos de TI e usado apenas para descoberta.',
  },
  {
    id: 'concursos-brasil-rss',
    name: 'Concursos no Brasil — Feed RSS',
    url: 'https://concursosnobrasil.com/feed/',
    type: 'rss',
    role: 'discover',
    trust: 50,
    scope: 'agregador-secundario',
    enabled: true,
    timeoutMs: 12000,
    cacheTtlHours: 6,
    maxItems: 15,
    notes: 'Agregador secundário; filtrado por termos de TI e usado apenas para descoberta.',
  },

  // =========================================================================
  // CAMADA 1B — EXPANSÃO SEGURA DE DESCOBERTA
  // =========================================================================
  {
    id: 'ache-concursos-abertos',
    name: 'Ache Concursos — Concursos Abertos (Filtro TI)',
    url: 'https://www.acheconcursos.com.br/concursos-abertos',
    type: 'html-ache',
    role: 'discover',
    trust: 50,
    scope: 'agregador-secundario',
    enabled: true,
    timeoutMs: 12000,
    cacheTtlHours: 6,
    maxItems: 15,
    notes: 'HTML público acessível (robots.txt permite bots de indexação/citação); filtrado estritamente para TI.',
  },
  {
    id: 'google-news-cargos-ti',
    name: 'Google News — Cargos Especialistas de TI',
    url: 'https://news.google.com/rss/search?q=concurso+(%22especialista+em+TI%22+OR+%22engenheiro+de+software%22+OR+%22seguran%C3%A7a+da+informa%C3%A7%C3%A3o%22+OR+%22ci%C3%AAncia+de+dados%22+OR+%22banco+de+dados%22+OR+%22desenvolvedor%22)+edital+when:21d&hl=pt-BR&gl=BR&ceid=BR:pt-419',
    type: 'rss-google-news',
    role: 'discover',
    trust: 45,
    scope: 'cargos-ti',
    enabled: true,
    timeoutMs: 12000,
    cacheTtlHours: 6,
    maxItems: 10,
    notes: 'Descoberta segmentada por cargos específicos de TI (software, segurança, dados, infraestrutura).',
  },
  {
    id: 'google-news-status-ti',
    name: 'Google News — Status e Retificações de TI',
    url: 'https://news.google.com/rss/search?q=concurso+%22tecnologia+da+informa%C3%A7%C3%A3o%22+(%22edital+publicado%22+OR+%22inscri%C3%A7%C3%B5es+abertas%22+OR+%22comiss%C3%A3o+formada%22+OR+%22banca+definida%22+OR+%22retifica%C3%A7%C3%A3o%22+OR+%22prorroga%C3%A7%C3%A3o%22)+when:14d&hl=pt-BR&gl=BR&ceid=BR:pt-419',
    type: 'rss-google-news',
    role: 'discover',
    trust: 45,
    scope: 'status-ti',
    enabled: true,
    timeoutMs: 12000,
    cacheTtlHours: 6,
    maxItems: 10,
    notes: 'Descoberta segmentada por eventos de status, banca definida, comissão formada, retificação e prorrogação.',
  },
  {
    id: 'google-news-orgaos-alvo-ti',
    name: 'Google News — Órgãos-Alvo (Tribunais, Controle, Fisco, Bancos)',
    url: 'https://news.google.com/rss/search?q=concurso+(MPU+OR+TCU+OR+CGU+OR+BACEN+OR+BNDES+OR+%22Banco+do+Brasil%22+OR+Caixa+OR+Petrobras+OR+SEFAZ+OR+TRF+OR+TRT+OR+TRE+OR+STJ)+(%22tecnologia+da+informa%C3%A7%C3%A3o%22+OR+TI+OR+inform%C3%A1tica)+when:21d&hl=pt-BR&gl=BR&ceid=BR:pt-419',
    type: 'rss-google-news',
    role: 'discover',
    trust: 45,
    scope: 'orgaos-alvo',
    enabled: true,
    timeoutMs: 12000,
    cacheTtlHours: 6,
    maxItems: 12,
    notes: 'Descoberta segmentada para grandes órgãos federais, judiciário, controle, fisco e bancos públicos.',
  },

  // =========================================================================
  // CAMADA 2 — CONFIRMAÇÃO OFICIAL (Diários Oficiais + Bancas estáveis)
  // =========================================================================
  {
    id: 'querido-diario-api',
    name: 'Querido Diário (OKBR) — Diários Oficiais Municipais',
    url: 'https://api.queridodiario.org.br/gazettes',
    type: 'api-querido-diario',
    role: 'confirm',
    trust: 95,
    scope: 'municipal-oficial',
    enabled: true,
    timeoutMs: 15000,
    cacheTtlHours: 12,
    maxItems: 20,
    notes: 'API pública aberta da Open Knowledge Brasil (HTTP 200 JSON sem login) para confirmar editais e retificações em diários oficiais municipais.',
  },
  {
    id: 'banca-fgv',
    name: 'FGV Conhecimento — Portal Oficial de Concursos',
    url: 'https://conhecimento.fgv.br/concursos',
    type: 'html-fgv',
    role: 'confirm',
    trust: 90,
    scope: 'banca-oficial',
    enabled: true,
    timeoutMs: 14000,
    cacheTtlHours: 12,
    maxItems: 25,
    notes: 'Portal oficial da banca FGV com HTML estável renderizado no servidor (HTTP 200). Usado apenas para confirmação oficial (role: confirm) porque a listagem geral inclui certames sem cargo de TI e sem salário/vagas/prazo.',
  },
  {
    id: 'banca-fcc',
    name: 'FCC — Portal Oficial de Concursos',
    url: 'https://www.concursosfcc.com.br/',
    type: 'html-fcc',
    role: 'confirm',
    trust: 90,
    scope: 'banca-oficial',
    enabled: true,
    timeoutMs: 14000,
    cacheTtlHours: 12,
    maxItems: 25,
    notes: 'Portal oficial da Fundação Carlos Chagas com HTML estável (ISO-8859-1, HTTP 200). Usado apenas para confirmação oficial (role: confirm) para não injetar certames genéricos sem evidência de TI na descoberta.',
  },
  {
    id: 'dou-imprensa-nacional',
    name: 'DOU — Imprensa Nacional (Dados Abertos / XML)',
    url: 'https://www.in.gov.br/acesso-a-informacao/dados-abertos/base-de-dados',
    type: 'dou-open-data',
    role: 'confirm',
    trust: 100,
    scope: 'federal-oficial',
    enabled: false,
    timeoutMs: 15000,
    cacheTtlHours: 12,
    maxItems: 25,
    notes: 'Opção A: in.gov.br/robots.txt retorna "Disallow: /", INLABS exige login e dados.gov.br exige token. Adaptador pronto para ingerir XML/JSON oficial de dados abertos via DOU_OPEN_DATA_DIR ou DOU_OPEN_DATA_URL quando habilitado; mantido enabled: false por padrão sem bypass.',
  },

  // =========================================================================
  // BANCAS CADASTRADAS COMO DESATIVADAS POR RESTRIÇÃO TÉCNICA (WAF / SPA)
  // =========================================================================
  {
    id: 'banca-cebraspe',
    name: 'Cebraspe — Portal Oficial de Concursos',
    url: 'https://www.cebraspe.org.br/concursos/',
    type: 'html-cebraspe',
    role: 'confirm',
    trust: 90,
    scope: 'banca-oficial',
    enabled: false,
    timeoutMs: 12000,
    cacheTtlHours: 12,
    maxItems: 20,
    notes: 'Desativada por padrão: página é SPA renderizada apenas no cliente (JS) sem listagem HTML estática; parser implementado para HTML estático/fixtures caso um endpoint público estável seja disponibilizado.',
  },
  {
    id: 'banca-idecan',
    name: 'IDECAN — Portal de Editais',
    url: 'https://concurso.idecan.org.br/editais',
    type: 'html-generic-banca',
    role: 'confirm',
    trust: 85,
    scope: 'banca-oficial',
    enabled: false,
    timeoutMs: 12000,
    cacheTtlHours: 12,
    maxItems: 20,
    notes: 'Desativada por padrão: subdomínio de editais retorna HTTP 403 (WAF). Sem bypass.',
  },
  {
    id: 'banca-cesgranrio',
    name: 'Fundação Cesgranrio — Concursos',
    url: 'https://www.cesgranrio.org.br/concursos/principal.aspx',
    type: 'html-generic-banca',
    role: 'confirm',
    trust: 90,
    scope: 'banca-oficial',
    enabled: false,
    timeoutMs: 12000,
    cacheTtlHours: 12,
    maxItems: 20,
    notes: 'Desativada por padrão: retorna HTTP 403 (WAF/Cloudflare). Sem bypass.',
  },
  {
    id: 'banca-vunesp',
    name: 'Fundação VUNESP — Concursos',
    url: 'https://www.vunesp.com.br/',
    type: 'html-generic-banca',
    role: 'confirm',
    trust: 90,
    scope: 'banca-oficial',
    enabled: false,
    timeoutMs: 12000,
    cacheTtlHours: 12,
    maxItems: 20,
    notes: 'Desativada por padrão: retorna HTTP 403 (WAF). Sem bypass.',
  },
  {
    id: 'banca-access',
    name: 'Instituto Access — Concursos',
    url: 'https://concursos.access.org.br/',
    type: 'html-generic-banca',
    role: 'confirm',
    trust: 85,
    scope: 'banca-oficial',
    enabled: false,
    timeoutMs: 12000,
    cacheTtlHours: 12,
    maxItems: 20,
    notes: 'Desativada por padrão: domínio principal sofre timeout e portal de concursos retorna HTTP 403.',
  },
  {
    id: 'banca-quadrix',
    name: 'Instituto Quadrix — Concursos',
    url: 'https://site.quadrix.org.br/',
    type: 'html-generic-banca',
    role: 'confirm',
    trust: 85,
    scope: 'banca-oficial',
    enabled: false,
    timeoutMs: 12000,
    cacheTtlHours: 12,
    maxItems: 20,
    notes: 'Desativada por padrão: retorna HTTP 403 (WAF). Sem bypass.',
  },
  {
    id: 'banca-ibfc',
    name: 'IBFC — Concursos',
    url: 'https://www.ibfc.org.br/',
    type: 'html-generic-banca',
    role: 'confirm',
    trust: 85,
    scope: 'banca-oficial',
    enabled: false,
    timeoutMs: 12000,
    cacheTtlHours: 12,
    maxItems: 20,
    notes: 'Desativada por padrão: retorna HTTP 403 (WAF). Sem bypass.',
  },
  {
    id: 'banca-consulplan',
    name: 'Instituto Consulplan — Concursos',
    url: 'https://www.institutoconsulplan.org.br/',
    type: 'html-generic-banca',
    role: 'confirm',
    trust: 85,
    scope: 'banca-oficial',
    enabled: false,
    timeoutMs: 12000,
    cacheTtlHours: 12,
    maxItems: 20,
    notes: 'Desativada por padrão: retorna HTTP 403 (WAF). Sem bypass.',
  },
  {
    id: 'banca-aocp',
    name: 'Instituto AOCP — Concursos',
    url: 'https://www.institutoaocp.org.br/',
    type: 'html-generic-banca',
    role: 'confirm',
    trust: 85,
    scope: 'banca-oficial',
    enabled: false,
    timeoutMs: 12000,
    cacheTtlHours: 12,
    maxItems: 20,
    notes: 'Desativada por padrão: retorna HTTP 403 (WAF). Sem bypass.',
  },
];

/**
 * Classifica o tipo de origem de uma URL (oficial de órgão/diário, banca oficial ou secundária).
 */
export function classifySourceUrlTier(rawUrl) {
  const safe = String(rawUrl || '').trim();
  if (!safe) {
    return { tier: 'unknown', isOfficial: false, isBanca: false, host: '' };
  }
  try {
    const parsed = new URL(safe);
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return { tier: 'unknown', isOfficial: false, isBanca: false, host: '' };
    }
    const host = parsed.hostname.toLowerCase();

    if (
      OFFICIAL_DIARY_DOMAINS.some((d) => host === d || host.endsWith(`.${d}`)) ||
      OFFICIAL_GOV_SUFFIXES.some((suffix) => host.endsWith(suffix))
    ) {
      return { tier: 'official', isOfficial: true, isBanca: false, host };
    }

    if (BANCA_DOMAINS.some((d) => host === d || host.endsWith(`.${d}`))) {
      return { tier: 'banca', isOfficial: true, isBanca: true, host };
    }

    if (
      TARGET_ORGANS.some((organ) =>
        organ.officialDomains.some((d) => {
          const clean = d.replace(/\/.*$/, '');
          return clean.startsWith('.') ? host.includes(clean) : host === clean || host.endsWith(`.${clean}`);
        })
      )
    ) {
      return { tier: 'official', isOfficial: true, isBanca: false, host };
    }

    return { tier: 'secondary', isOfficial: false, isBanca: false, host };
  } catch {
    return { tier: 'unknown', isOfficial: false, isBanca: false, host: '' };
  }
}

export function getActiveSources(sources = PUBLIC_SOURCES, env = process.env) {
  const douEnabledViaEnv = Boolean(env?.DOU_OPEN_DATA_DIR || env?.DOU_OPEN_DATA_URL);
  return sources.filter((src) => {
    if (src.id === 'dou-imprensa-nacional' && douEnabledViaEnv) {
      return true;
    }
    return src.enabled === true;
  });
}
