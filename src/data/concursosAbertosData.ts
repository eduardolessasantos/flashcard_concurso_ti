import { Topico } from '../types';

export type ConcursoStatus =
  | 'Inscrições Abertas'
  | 'Edital Publicado'
  | 'Edital Iminente'
  | 'Autorizado'
  | 'Previsto';

export type VerificationStatus =
  | 'confirmed_official'
  | 'confirmed_banca'
  | 'unconfirmed';

export interface ConcursoItem {
  id: string;
  orgao: string;
  cargo: string;
  banca: string;
  uf: string;
  salario: string;
  vagas: string;
  status: ConcursoStatus;
  prazoInscricao: string;
  linkEdital: string;
  fonteNome: string;
  resumoEditorial: string;
  topicoRecomendado: Topico;
  materiasDestaque: string[];
  artigosRelacionados?: string[];
  sourceName?: string;
  sourceUrl?: string;
  officialUrl?: string;
  evidenceUrl?: string;
  confidence?: number;
  verificationStatus?: VerificationStatus;
  lastCheckedAt?: string;
  firstSeenAt?: string;
  statusEvidence?: string;
  dataQualityWarnings?: string[];
}

export interface ConcursosFeedPayload {
  updatedAt: string;
  updatedAtLabel: string;
  lastCheckedAt?: string;
  fonteResumo: string;
  panoramaEditorial: string[];
  concursos: ConcursoItem[];
}

export function getStatusBadgeStyle(status: ConcursoStatus): string {
  switch (status) {
    case 'Inscrições Abertas':
      return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35';
    case 'Edital Publicado':
      return 'bg-sky-500/15 text-sky-300 border-sky-500/35';
    case 'Edital Iminente':
      return 'bg-indigo-500/15 text-indigo-300 border-indigo-500/35';
    case 'Autorizado':
      return 'bg-amber-500/15 text-amber-300 border-amber-500/35';
    case 'Previsto':
    default:
      return 'bg-cyan-500/15 text-cyan-300 border-cyan-500/35';
  }
}

export const FALLBACK_CONCURSOS_FEED: ConcursosFeedPayload = {
  updatedAt: '2026-12-16',
  updatedAtLabel: '16/12/2026',
  fonteResumo:
    'Monitoramento diário automatizado de editais e portais públicos de concursos de TI, com curadoria editorial focada nas disciplinas cobradas por FGV, Cebraspe e Cesgranrio.',
  panoramaEditorial: [
    'O radar de concursos de Tecnologia da Informação reúne seleções com inscrições abertas, editais publicados e certames autorizados ou iminentes para cargos de Analista de TI, Desenvolvedor, Especialista em Dados e Perito em Informática no setor público brasileiro.',
    'Mais do que listar vagas e salários, cada card abaixo traduz o foco técnico da banca examinadora e conecta o concurso diretamente aos flashcards de repetição espaçada (SRS) e artigos com macetes do Flash Concurso TI para você montar seu ciclo de revisão sem perder tempo.',
  ],
  concursos: [
    {
      id: 'trt-1-rj-analista-ti',
      orgao: 'Tribunais Regionais do Trabalho (TRTs) — Referência',
      cargo: 'Analista Judiciário — Especialidade Tecnologia da Informação',
      banca: 'A confirmar',
      uf: 'Nacional',
      salario: 'Consultar Lei 11.416/2006 e edital oficial',
      vagas: 'A confirmar no edital',
      status: 'Previsto',
      prazoInscricao: 'Confira cronograma no portal do tribunal',
      linkEdital: 'https://conhecimento.fgv.br/concursos',
      fonteNome: 'FGV Conhecimento',
      resumoEditorial:
        'Seleções de tribunais costumam cobrar estudos de caso de Engenharia de Software, Padrões GoF, Governança (ITIL 4 e COBIT 2019), Java e Segurança da Informação (ISO 27002:2022). Priorize questões situacionais e revisão de arquitetura em camadas.',
      topicoRecomendado: 'Engenharia de Software',
      materiasDestaque: ['Engenharia de Software', 'Java & Padrões GoF', 'ITIL 4 & COBIT 2019', 'ISO 27002:2022'],
      artigosRelacionados: ['gof-3-padroes-fgv', 'list-vs-set-vs-map-java', 'itil4-cadeia-de-valor'],
    },
    {
      id: 'bacen-analista-ti',
      orgao: 'Banco Central do Brasil (Bacen)',
      cargo: 'Analista — Área Tecnologia da Informação',
      banca: 'A confirmar',
      uf: 'Nacional (DF)',
      salario: 'Consultar Portal da Transparência / edital oficial',
      vagas: 'A confirmar no edital',
      status: 'Previsto',
      prazoInscricao: 'Acompanhe editais e avisos oficiais',
      linkEdital: 'https://www.cebraspe.org.br/concursos/',
      fonteNome: 'Cebraspe',
      resumoEditorial:
        'Os maiores pesos em provas recentes do Bacen ficam em Bancos de Dados (indexação, ACID e isolamento), Cloud Computing (IaaS/PaaS/SaaS), mensageria, segurança cibernética e ciência de dados.',
      topicoRecomendado: 'Bancos de Dados',
      materiasDestaque: ['Bancos de Dados & SQL', 'Cloud Computing', 'Mensageria & Microsserviços', 'Segurança Cibernética'],
      artigosRelacionados: [
        'hash-vs-arvore-b-mais',
        'cloud-computing-iaas-paas-saas-modelos-servico',
        'mensageria-tipos-de-exchange-filas',
      ],
    },
    {
      id: 'tcu-auditor-ti',
      orgao: 'Tribunal de Contas da União (TCU)',
      cargo: 'Auditor Federal de Controle Externo — Tecnologia da Informação',
      banca: 'A confirmar',
      uf: 'Nacional (DF)',
      salario: 'Consultar Portal do TCU / edital oficial',
      vagas: 'A confirmar no edital',
      status: 'Previsto',
      prazoInscricao: 'A definir após publicação do edital',
      linkEdital: 'https://portal.tcu.gov.br/concursos/',
      fonteNome: 'Portal TCU',
      resumoEditorial:
        'Edital de alto nível técnico com foco em Governança de TI (COBIT 2019 e ITIL 4), Auditoria de Dados, Python, SQL avançado, contratação de TI e proteção de dados (LGPD). Ideal começar o ciclo de flashcards com antecedência.',
      topicoRecomendado: 'Governança & Gestão de TI',
      materiasDestaque: ['COBIT 2019', 'Python & Ciência de Dados', 'LGPD & Contratação de TI', 'Normalização & ACID'],
      artigosRelacionados: ['cobit-2019-governanca-vs-gestao-edm', 'python-list-dict-try-except', '7-principios-da-lgpd'],
    },
    {
      id: 'dataprev-analista-ti',
      orgao: 'Dataprev (Empresa de Tecnologia da Previdência)',
      cargo: 'Analista de Tecnologia da Informação (Dev, Infra e Dados)',
      banca: 'A confirmar',
      uf: 'Nacional (RJ/DF/RN/SC/CE)',
      salario: 'Consultar Acordo Coletivo / edital oficial',
      vagas: 'A confirmar no edital',
      status: 'Previsto',
      prazoInscricao: 'Acompanhe avisos oficiais da Dataprev',
      linkEdital: 'https://portal.dataprev.gov.br/concursos',
      fonteNome: 'Portal Dataprev',
      resumoEditorial:
        'Concurso muito visado por profissionais de desenvolvimento e infraestrutura. As provas costumam cobrar Cloud Computing, contêineres Docker e Kubernetes, mensageria (RabbitMQ/Kafka), desenvolvimento Java/Web e Blockchain.',
      topicoRecomendado: 'Arquitetura de Software',
      materiasDestaque: ['Docker & Kubernetes', 'Cloud Computing', 'Blockchain & Mensageria', 'Java & Web (HTML/CSS/JS)'],
      artigosRelacionados: [
        'blockchain-concursos-ti-conceitos-aplicacoes',
        'docker-compose-yml-containers-principais-comandos',
        'kubernetes-k8s-arquitetura-configuracao-funcionamento',
      ],
    },
    {
      id: 'pf-perito-informatica',
      orgao: 'Polícia Federal (PF)',
      cargo: 'Perito Criminal Federal — Área Informática',
      banca: 'A confirmar',
      uf: 'Nacional',
      salario: 'Consultar legislação federal / edital oficial',
      vagas: 'A confirmar no edital',
      status: 'Previsto',
      prazoInscricao: 'A definir após publicação do edital',
      linkEdital: 'https://www.gov.br/pf/pt-br/assuntos/concursos',
      fonteNome: 'Polícia Federal',
      resumoEditorial:
        'Exige base sólida em Redes de Computadores (OSI, TCP/IP, sub-redes IPv4/IPv6), Criptografia simétrica/assimétrica, assinatura digital, normas ISO 27002 e sistemas operacionais Linux. Treinar questões estilo Cebraspe diariamente faz toda a diferença.',
      topicoRecomendado: 'Segurança da Informação',
      materiasDestaque: ['Criptografia & ICP-Brasil', 'ISO/IEC 27002:2022', 'Redes OSI/TCP-IP & IPv4/IPv6', 'Forense Computacional'],
      artigosRelacionados: [
        'criptografia-simetrica-assimetrica-assinatura-digital',
        'iso-27002-2022-4-temas-93-controles',
        'ipv4-ipv6-calculo-mascara-subredes-concursos',
      ],
    },
    {
      id: 'inss-analista-ti',
      orgao: 'INSS (Instituto Nacional do Seguro Social)',
      cargo: 'Analista do Seguro Social — Tecnologia da Informação',
      banca: 'Cebraspe',
      uf: 'Nacional',
      salario: 'R$ 9.850,00 + benefícios',
      vagas: 'Pedido de 150 vagas para TI em análise',
      status: 'Autorizado',
      prazoInscricao: 'A definir',
      linkEdital: 'https://www.gov.br/inss/pt-br',
      fonteNome: 'Portal Gov.br / INSS',
      resumoEditorial:
        'Excelente porta de entrada para carreiras federais de TI. Os editais da área previdenciária priorizam LGPD, Redes de Computadores, Banco de Dados Relacional (normalização e SQL) e fundamentos de segurança da informação.',
      topicoRecomendado: 'Legislação & Proteção de Dados',
      materiasDestaque: ['LGPD & LAI', 'Modelo OSI & TCP/IP', 'Normalização de BD', 'Segurança da Informação'],
      artigosRelacionados: [
        '7-principios-da-lgpd',
        'modelo-osi-vs-tcp-ip-portas-protocolos',
        'normalizacao-banco-de-dados-1fn-2fn-3fn',
      ],
    },
  ],
};

export async function loadConcursosFeed(): Promise<ConcursosFeedPayload> {
  try {
    const res = await fetch('/data/concursos-abertos.json', { cache: 'no-cache' });
    if (!res.ok) return FALLBACK_CONCURSOS_FEED;
    const data = (await res.json()) as Partial<ConcursosFeedPayload>;
    if (!data || !Array.isArray(data.concursos) || data.concursos.length === 0) {
      return FALLBACK_CONCURSOS_FEED;
    }
    return {
      updatedAt: data.updatedAt || FALLBACK_CONCURSOS_FEED.updatedAt,
      updatedAtLabel: data.updatedAtLabel || FALLBACK_CONCURSOS_FEED.updatedAtLabel,
      fonteResumo: data.fonteResumo || FALLBACK_CONCURSOS_FEED.fonteResumo,
      panoramaEditorial:
        Array.isArray(data.panoramaEditorial) && data.panoramaEditorial.length > 0
          ? data.panoramaEditorial
          : FALLBACK_CONCURSOS_FEED.panoramaEditorial,
      concursos: data.concursos,
    };
  } catch {
    return FALLBACK_CONCURSOS_FEED;
  }
}
