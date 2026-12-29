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
  updatedAt: '2026-12-29',
  updatedAtLabel: '29/12/2026',
  fonteResumo:
    'Monitoramento diário automatizado em camadas (descoberta e confirmação oficial) voltado exclusivamente para concursos públicos com evidência de cargos ou área de Tecnologia da Informação.',
  panoramaEditorial: [
    'Na coleta automatizada mais recente, nenhum novo edital de Tecnologia da Informação passou por todos os critérios de verificação de evidência de TI e prazo vigente. Por transparência editorial, não exibimos cards genéricos sem confirmação de vagas ou cargos de TI.',
    'Enquanto aguardamos novas publicações verificadas no Diário Oficial e nas bancas organizadoras, utilize os guias permanentes por órgão (MPU, TCU, TJ-PE e Polícia Federal), o mini-simulado comentado e os flashcards de repetição espaçada (SRS) para fortalecer o núcleo mais cobrado nas provas de TI.',
  ],
  concursos: [],
};

export async function loadConcursosFeed(): Promise<ConcursosFeedPayload> {
  try {
    const res = await fetch('/data/concursos-abertos.json', { cache: 'no-cache' });
    if (!res.ok) return FALLBACK_CONCURSOS_FEED;
    const data = (await res.json()) as Partial<ConcursosFeedPayload>;
    if (!data || !Array.isArray(data.concursos)) {
      return FALLBACK_CONCURSOS_FEED;
    }
    return {
      updatedAt: data.updatedAt || FALLBACK_CONCURSOS_FEED.updatedAt,
      updatedAtLabel: data.updatedAtLabel || FALLBACK_CONCURSOS_FEED.updatedAtLabel,
      lastCheckedAt: data.lastCheckedAt,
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
