import React, { useEffect, useMemo, useState } from 'react';
import {
  Briefcase,
  Search,
  ExternalLink,
  Calendar,
  Building2,
  DollarSign,
  ArrowLeft,
  GraduationCap,
  MapPin,
  BookOpen,
  ShieldCheck,
  Info,
  HelpCircle,
  Compass,
} from 'lucide-react';
import { Topico } from '../types';
import { CURRENT_YEAR } from '../utils/currentYear';
import { BLOG_ARTICLES } from '../data/blogArticlesData';
import {
  ConcursoItem,
  ConcursoStatus,
  ConcursosFeedPayload,
  FALLBACK_CONCURSOS_FEED,
  getStatusBadgeStyle,
  loadConcursosFeed,
} from '../data/concursosAbertosData';

export type { ConcursoItem };

interface ConcursosAbertosViewProps {
  onSelectTopicForStudy: (topic: Topico) => void;
  onNavigateHome: () => void;
  onSelectBlogArticle?: (slug: string) => void;
}

type StatusGroupKey = 'abertas' | 'publicado' | 'previsto';

interface OrganGuideLink {
  key: string;
  matchRegex: RegExp;
  sigla: string;
  title: string;
  description: string;
  url: string;
}

const ORGAN_GUIDE_LINKS: OrganGuideLink[] = [
  {
    key: 'mpu',
    matchRegex: /\bmpu\b|minist[eé]rio p[úu]blico da uni[aã]o/i,
    sigla: 'MPU TI',
    title: 'Concurso MPU TI — Técnico em Tecnologia da Informação e Comunicação',
    description:
      'Guia de revisão com núcleo de Engenharia de Software, Bancos de Dados, Redes, Segurança e Governança em flashcards SRS.',
    url: 'https://flashconcursoti.com.br/concursos/mpu-tecnico-tecnologia-informacao-comunicacao-2025/',
  },
  {
    key: 'tcu',
    matchRegex: /\btcu\b|tribunal de contas da uni[aã]o/i,
    sigla: 'TCU TI',
    title: 'Concurso TCU TI — Auditor Federal de Controle Externo (TI)',
    description:
      'Trilha focada em COBIT 2019, Governança de TI, LGPD, Python, SQL e Bancos de Dados com artigos comentados.',
    url: 'https://flashconcursoti.com.br/concursos/tcu-auditor-federal-controle-externo-tecnologia-informacao-2025/',
  },
  {
    key: 'tj-pe',
    matchRegex: /\btj-?pe\b|tribunal de justi[cç]a de pernambuco/i,
    sigla: 'TJ-PE TI',
    title: 'Concurso TJ-PE TI — Técnico Judiciário (Tecnologia da Informação)',
    description:
      'Revisão direcionada do núcleo de TI cobrado em tribunais estaduais com flashcards gratuitos e cadernos teóricos.',
    url: 'https://flashconcursoti.com.br/concursos/tj-pe-tecnico-judiciario-tecnologia-informacao-2025/',
  },
  {
    key: 'policia-federal',
    matchRegex: /\bpol[ií]cia federal\b|\bpf\b/i,
    sigla: 'Polícia Federal TI',
    title: 'Concurso Polícia Federal — Revisão de TI para Agente e Informática',
    description:
      'Estudo ativo em Redes, Segurança da Informação, Banco de Dados, Python e legislação aplicada às provas do Cebraspe.',
    url: 'https://flashconcursoti.com.br/concursos/policia-federal-agente-policia-federal-2025/',
  },
];

const OFFICIAL_SOURCE_DOMAINS = [
  '.gov.br',
  '.jus.br',
  '.mp.br',
  '.leg.br',
  '.def.br',
  '.tc.br',
  'fgv.br',
  'cebraspe.org.br',
  'cesgranrio.org.br',
  'fcc.org.br',
  'vunesp.com.br',
  'ibfc.org.br',
  'idecan.org.br',
  'quadrix.org.br',
  'institutoaccess.org.br',
  'aocp.com.br',
  'fundatec.org.br',
  'selecon.org.br',
  'iades.com.br',
  'consulplan.net',
];

function classifySourceUrl(rawUrl: string): { isOfficial: boolean; badge: string } {
  try {
    const host = new URL(rawUrl).hostname.toLowerCase();
    const isOfficial = OFFICIAL_SOURCE_DOMAINS.some((d) =>
      d.startsWith('.') ? host.endsWith(d) : host === d || host.endsWith(`.${d}`)
    );
    return {
      isOfficial,
      badge: isOfficial ? 'Confirmado em fonte oficial' : 'A confirmar no edital oficial',
    };
  } catch {
    return { isOfficial: false, badge: 'A confirmar no edital oficial' };
  }
}

function getVerificationDisplay(concurso: ConcursoItem): {
  tier: 'official' | 'banca' | 'unconfirmed';
  badge: string;
} {
  if (concurso.verificationStatus === 'confirmed_official') {
    return { tier: 'official', badge: 'Confirmado em fonte oficial' };
  }
  if (concurso.verificationStatus === 'confirmed_banca') {
    return { tier: 'banca', badge: 'Confirmado na banca' };
  }
  if (concurso.verificationStatus === 'unconfirmed') {
    return { tier: 'unconfirmed', badge: 'A confirmar no edital oficial' };
  }
  const fallback = classifySourceUrl(concurso.officialUrl || concurso.linkEdital);
  return {
    tier: fallback.isOfficial ? 'official' : 'unconfirmed',
    badge: fallback.badge,
  };
}

function formatLastCheckedLabel(iso?: string): string {
  if (!iso) return '';
  try {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return '';
    const datePart = new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(dt);
    const timePart = new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit',
      minute: '2-digit',
    }).format(dt);
    return `${datePart} às ${timePart}`;
  } catch {
    return '';
  }
}

function formatEditorialField(value: string | undefined, fallback = 'A confirmar no edital'): string {
  const clean = String(value || '').trim();
  if (!clean) return fallback;
  if (/^(a definir|ver edital|conforme edital|n[aã]o informado|a confirmar|-|—)$/i.test(clean)) {
    return fallback;
  }
  return clean;
}

function normalizeDisplayText(text: string): string {
  return String(text || '').replace(/Tecnologia da Information/g, 'Tecnologia da Informação');
}

function normalizeKey(value: string): string {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function getStatusGroupKey(status: ConcursoStatus): StatusGroupKey {
  if (status === 'Inscrições Abertas') return 'abertas';
  if (status === 'Edital Publicado') return 'publicado';
  return 'previsto';
}

function parseDeadlineTimestamp(prazo: string): number {
  const match = String(prazo || '').match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (!match) return Number.POSITIVE_INFINITY;
  const ts = Date.UTC(Number(match[3]), Number(match[2]) - 1, Number(match[1]));
  return Number.isNaN(ts) ? Number.POSITIVE_INFINITY : ts;
}

function computeTiRelevanceScore(item: ConcursoItem): number {
  const cargo = String(item.cargo || '').toLowerCase();
  const materias = (item.materiasDestaque || []).join(' ').toLowerCase();
  if (
    /tecnologia da informa|analista de ti|sistemas|desenvolv|software|dados|redes|seguran[cç]a|inform[aá]tica|computa[cç][aã]o|infraestrutura|perito/.test(
      cargo
    )
  ) {
    return 2;
  }
  if (/engenharia de software|bancos de dados|cloud|governan[cç]a|seguran[cç]a|itil|cobit|lgpd/.test(materias)) {
    return 1;
  }
  return 0;
}

function findMatchingOrganGuide(item: ConcursoItem): OrganGuideLink | null {
  const haystack = `${item.orgao || ''} ${item.cargo || ''} ${item.id || ''}`;
  return ORGAN_GUIDE_LINKS.find((g) => g.matchRegex.test(haystack)) || null;
}

const GROUP_PRIORITY: Record<StatusGroupKey, number> = {
  abertas: 0,
  publicado: 1,
  previsto: 2,
};

export const ConcursosAbertosView: React.FC<ConcursosAbertosViewProps> = ({
  onSelectTopicForStudy,
  onNavigateHome,
  onSelectBlogArticle,
}) => {
  const [feed, setFeed] = useState<ConcursosFeedPayload>(FALLBACK_CONCURSOS_FEED);
  const [filterBanca, setFilterBanca] = useState<string>('TODAS');
  const [filterGroup, setFilterGroup] = useState<'TODOS' | StatusGroupKey>('TODOS');
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    let active = true;
    loadConcursosFeed().then((loaded) => {
      if (active) setFeed(loaded);
    });
    return () => {
      active = false;
    };
  }, []);

  const blogTitleMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const article of BLOG_ARTICLES) {
      map.set(article.slug, article.title);
    }
    return map;
  }, []);

  const sortedConcursos = useMemo(() => {
    const seen = new Set<string>();
    const deduped: ConcursoItem[] = [];
    for (const item of feed.concursos) {
      const key = `${normalizeKey(item.orgao)}::${normalizeKey(item.cargo)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      deduped.push(item);
    }

    return deduped.sort((a, b) => {
      const ga = GROUP_PRIORITY[getStatusGroupKey(a.status)] ?? 2;
      const gb = GROUP_PRIORITY[getStatusGroupKey(b.status)] ?? 2;
      if (ga !== gb) return ga - gb;
      const da = parseDeadlineTimestamp(a.prazoInscricao);
      const db = parseDeadlineTimestamp(b.prazoInscricao);
      if (da !== db) return da - db;
      const ra = computeTiRelevanceScore(a);
      const rb = computeTiRelevanceScore(b);
      if (ra !== rb) return rb - ra;
      return a.orgao.localeCompare(b.orgao, 'pt-BR');
    });
  }, [feed.concursos]);

  const counts = useMemo(() => {
    const open = sortedConcursos.filter((c) => getStatusGroupKey(c.status) === 'abertas');
    const published = sortedConcursos.filter((c) => getStatusGroupKey(c.status) === 'publicado');
    const predicted = sortedConcursos.filter((c) => getStatusGroupKey(c.status) === 'previsto');
    return {
      total: sortedConcursos.length,
      open,
      published,
      predicted,
    };
  }, [sortedConcursos]);

  const bancaOptions = useMemo(() => {
    const seen = new Set<string>();
    for (const item of sortedConcursos) {
      const clean = formatEditorialField(item.banca, '');
      if (clean) seen.add(clean);
    }
    const sorted = [...seen].sort((a, b) => a.localeCompare(b, 'pt-BR'));
    return ['TODAS', ...sorted];
  }, [sortedConcursos]);

  useEffect(() => {
    if (filterBanca !== 'TODAS' && !bancaOptions.includes(filterBanca)) {
      setFilterBanca('TODAS');
    }
  }, [bancaOptions, filterBanca]);

  const filteredConcursos = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return sortedConcursos.filter((item) => {
      const bancaClean = formatEditorialField(item.banca, '');
      const matchesBanca =
        filterBanca === 'TODAS' || bancaClean.toLowerCase() === filterBanca.toLowerCase();
      const matchesGroup =
        filterGroup === 'TODOS' || getStatusGroupKey(item.status) === filterGroup;
      const matchesSearch =
        !q ||
        item.orgao.toLowerCase().includes(q) ||
        item.cargo.toLowerCase().includes(q) ||
        item.uf.toLowerCase().includes(q) ||
        item.resumoEditorial.toLowerCase().includes(q) ||
        item.materiasDestaque.some((m) => m.toLowerCase().includes(q));
      return matchesBanca && matchesGroup && matchesSearch;
    });
  }, [sortedConcursos, filterBanca, filterGroup, searchTerm]);

  const groupedFiltered = useMemo(() => {
    return [
      {
        key: 'abertas' as StatusGroupKey,
        id: 'inscricoes-abertas',
        title: 'Inscrições abertas',
        subtitle:
          'Seleções com período de inscrição ativo — confira o prazo final e os requisitos diretamente no edital oficial.',
        items: filteredConcursos.filter((c) => getStatusGroupKey(c.status) === 'abertas'),
      },
      {
        key: 'publicado' as StatusGroupKey,
        id: 'edital-publicado',
        title: 'Edital publicado',
        subtitle:
          'Editais já divulgados para cargos de TI ou carreiras com cobrança técnica — priorize o núcleo de maior peso da banca.',
        items: filteredConcursos.filter((c) => getStatusGroupKey(c.status) === 'publicado'),
      },
      {
        key: 'previsto' as StatusGroupKey,
        id: 'autorizados-previstos',
        title: 'Autorizados e previstos',
        subtitle:
          'Certames com comissão formada, autorização ou previsão — fase ideal para construir base teórica antes do edital.',
        items: filteredConcursos.filter((c) => getStatusGroupKey(c.status) === 'previsto'),
      },
    ].filter((g) => g.items.length > 0);
  }, [filteredConcursos]);

  const yearLabel = feed.updatedAt ? feed.updatedAt.slice(0, 4) : String(CURRENT_YEAR);

  const faqItems = useMemo(() => {
    const openOrgansText =
      counts.open.length > 0
        ? counts.open.map((c) => `${c.orgao} (${c.cargo})`).join('; ')
        : 'nenhum certame com período de inscrição confirmado no radar de hoje';
    const publishedOrgansText =
      counts.published.length > 0
        ? counts.published.map((c) => `${c.orgao} (${c.cargo})`).join('; ')
        : 'nenhum edital publicado listado no momento';
    const predictedOrgansText =
      counts.predicted.length > 0
        ? counts.predicted.map((c) => `${c.orgao} (${c.cargo})`).join('; ')
        : 'nenhum certame previsto listado no radar de hoje';

    return [
      {
        question: `Quais concursos de TI estão abertos em ${yearLabel}?`,
        answer:
          counts.total === 0
            ? `Na atualização de ${feed.updatedAtLabel}, nenhum novo edital de TI passou por todos os critérios de verificação de evidência de TI e prazo vigente no radar automático. Por transparência editorial, não exibimos cards genéricos sem confirmação de vagas de TI; consulte os guias permanentes por órgão (MPU, TCU, TJ-PE e Polícia Federal) e os portais oficiais das bancas.`
            : `Na atualização de ${feed.updatedAtLabel}, o radar monitora ${counts.total} ${counts.total === 1 ? 'seleção verificada' : 'seleções verificadas'}: ${counts.open.length} com inscrições abertas (${openOrgansText}) e ${counts.published.length} com edital publicado (${publishedOrgansText}). Antes de se inscrever, confirme datas, requisitos e eventuais retificações no edital oficial da banca.`,
      },
      {
        question: `Quais concursos de TI estão previstos ou autorizados para ${yearLabel}?`,
        answer: `No radar diário atual há ${counts.predicted.length} ${counts.predicted.length === 1 ? 'seleção classificada' : 'seleções classificadas'} como autorizada ou prevista (${predictedOrgansText}). Além disso, mantemos guias de revisão dedicados para órgãos de referência em TI como MPU, TCU, TJ-PE e Polícia Federal, que podem ser acessados na seção de guias por órgão desta página.`,
      },
      {
        question: 'O que estudar primeiro para concursos de TI?',
        answer:
          'Comece pelo núcleo comum que se repete na maioria dos editais de Analista e Técnico de TI: Engenharia de Software, Bancos de Dados (SQL e modelagem), Segurança da Informação (ISO/IEC 27002 e LGPD), Redes de Computadores e Governança de TI (ITIL 4 e COBIT 2019). Combine teoria objetiva nos cadernos teóricos com sessões curtas diárias nos flashcards SRS.',
      },
      {
        question: 'Como acompanhar retificações e mudanças de cronograma nos editais?',
        answer:
          'Retificações de prazo, conteúdo programático, vagas ou critérios de avaliação são publicadas oficialmente no Diário Oficial correspondente e na página do concurso no site da banca organizadora. Use este radar como triagem editorial diária e salve a página oficial da banca para checagem semanal até a data da prova.',
      },
      {
        question: 'Onde confirmar banca, vagas, remuneração e datas oficiais?',
        answer:
          'A confirmação definitiva deve ser feita sempre no edital de abertura e nas retificações publicadas pelo órgão ou pela banca organizadora. Em cada card deste radar identificamos claramente quando o link externo aponta para uma fonte oficial ou para uma notícia/fonte secundária, e marcamos campos ainda não confirmados como "A confirmar no edital".',
      },
    ];
  }, [counts, feed.updatedAtLabel, yearLabel]);

  return (
    <div className="w-full min-w-0 max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-12 space-y-6 sm:space-y-8 animate-in fade-in duration-300 overflow-x-clip">
      {/* Top Navigation & Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onNavigateHome}
            className="min-h-[44px] flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 px-4 py-2 rounded-xl transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Voltar para Início</span>
          </button>
          <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
            <a href="https://flashconcursoti.com.br/" className="hover:text-white hover:underline">
              Início
            </a>
            <span aria-hidden="true">›</span>
            <span aria-current="page" className="text-indigo-300 font-semibold">
              Concursos Abertos de TI
            </span>
          </nav>
        </div>

        <span className="inline-flex items-center gap-2 text-xs sm:text-sm text-emerald-300 font-semibold bg-emerald-500/10 px-3.5 py-2 rounded-full border border-emerald-500/25 max-w-full">
          <Calendar className="w-4 h-4 shrink-0" />
          <span className="truncate">Atualizado em {feed.updatedAtLabel}</span>
        </span>
      </div>

      {/* Header & Resposta Direta */}
      <header className="space-y-4 min-w-0">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs font-semibold max-w-full">
          <Briefcase className="w-4 h-4 shrink-0" />
          <span>Radar Diário de Concursos Públicos de TI</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight break-words">
          Concursos de TI {yearLabel}: Editais Abertos e Previstos
        </h1>

        <div className="text-sm sm:text-base text-slate-300 leading-relaxed bg-slate-900/70 p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-800 space-y-4 break-words">
          {counts.total === 0 ? (
            <p>
              Hoje (<strong className="text-white">{feed.updatedAtLabel}</strong>), nenhum novo edital de TI passou pelos critérios de verificação de evidência explícita de TI e prazo vigente — portanto, o radar exibe{' '}
              <strong className="text-white">0 cards genéricos</strong>. Use os guias permanentes por órgão, os cadernos teóricos, o mini-simulado comentado e os flashcards SRS abaixo enquanto aguardamos novas publicações oficiais.
            </p>
          ) : (
            <p>
              Hoje (<strong className="text-white">{feed.updatedAtLabel}</strong>), o radar acompanha{' '}
              <strong className="text-white">
                {counts.total} {counts.total === 1 ? 'concurso verificado de TI' : 'concursos verificados de TI'}
              </strong>
              :{' '}
              <strong className="text-emerald-300">{counts.open.length} com inscrições abertas</strong>,{' '}
              <strong className="text-sky-300">{counts.published.length} com edital publicado</strong> e{' '}
              <strong className="text-indigo-300">
                {counts.predicted.length} {counts.predicted.length === 1 ? 'autorizado ou previsto' : 'autorizados ou previstos'}
              </strong>
              . Use este painel para filtrar por situação, conferir banca, vagas, remuneração e prazo quando disponíveis e iniciar sua revisão nas matérias prioritárias com flashcards SRS e artigos comentados. Antes de se inscrever, valide sempre prazos e retificações diretamente no edital oficial da banca organizadora.
            </p>
          )}

          <div
            className="grid grid-cols-2 sm:grid-cols-4 gap-3"
            aria-label="Contagem atual por situação"
          >
            <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800">
              <div className="text-2xl font-extrabold text-white">{counts.total}</div>
              <div className="text-xs font-semibold text-slate-400">
                {counts.total === 1 ? 'Concurso verificado' : 'Concursos verificados'}
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800">
              <div className="text-2xl font-extrabold text-emerald-400">{counts.open.length}</div>
              <div className="text-xs font-semibold text-slate-400">Inscrições abertas</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800">
              <div className="text-2xl font-extrabold text-sky-400">{counts.published.length}</div>
              <div className="text-xs font-semibold text-slate-400">Edital publicado</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800">
              <div className="text-2xl font-extrabold text-indigo-400">{counts.predicted.length}</div>
              <div className="text-xs font-semibold text-slate-400">Autorizados / previstos</div>
            </div>
          </div>

          {feed.panoramaEditorial.map((paragraph, idx) => (
            <p key={idx}>{normalizeDisplayText(paragraph)}</p>
          ))}
          <p className="text-xs sm:text-sm text-slate-400 pt-2 border-t border-slate-800/80">
            {feed.fonteResumo}
          </p>
        </div>
      </header>

      {/* Âncoras rápidas + Filtros */}
      <div className="w-full min-w-0 space-y-3 bg-slate-900/80 p-3.5 sm:p-4 rounded-2xl border border-slate-800">
        <div className="flex flex-wrap gap-2 pb-2 border-b border-slate-800/70">
          {counts.open.length > 0 && (
            <a
              href="#inscricoes-abertas"
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200"
            >
              Inscrições abertas ({counts.open.length})
            </a>
          )}
          {counts.published.length > 0 && (
            <a
              href="#edital-publicado"
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200"
            >
              Edital publicado ({counts.published.length})
            </a>
          )}
          {counts.predicted.length > 0 && (
            <a
              href="#autorizados-previstos"
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200"
            >
              Autorizados e previstos ({counts.predicted.length})
            </a>
          )}
          <a
            href="#guias-por-orgao"
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200"
          >
            Guias por órgão (MPU, TCU, TJ-PE e PF)
          </a>
          <a
            href="#como-escolher"
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200"
          >
            Como escolher seu concurso
          </a>
          <a
            href="#perguntas-frequentes"
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200"
          >
            Perguntas frequentes
          </a>
        </div>

        {counts.total > 0 && (
          <>
            <div className="w-full min-w-0 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
              <div className="relative w-full sm:w-80 shrink-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar órgão, UF, cargo ou matéria..."
                  className="w-full min-h-[44px] pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              {bancaOptions.length > 1 && (
                <div className="w-full min-w-0 sm:w-auto flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                  {bancaOptions.map((banca) => (
                    <button
                      key={banca}
                      onClick={() => setFilterBanca(banca)}
                      className={`shrink-0 min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        filterBanca === banca
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-800 text-slate-300 hover:text-white'
                      }`}
                    >
                      {banca === 'TODAS' ? 'Todas as bancas' : banca}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="w-full min-w-0 flex items-center gap-1.5 overflow-x-auto pt-2 pb-1 border-t border-slate-800/70">
              {[
                { key: 'TODOS' as const, label: `Todas (${counts.total})` },
                ...(counts.open.length > 0
                  ? [{ key: 'abertas' as const, label: `Inscrições abertas (${counts.open.length})` }]
                  : []),
                ...(counts.published.length > 0
                  ? [{ key: 'publicado' as const, label: `Edital publicado (${counts.published.length})` }]
                  : []),
                ...(counts.predicted.length > 0
                  ? [{ key: 'previsto' as const, label: `Autorizados e previstos (${counts.predicted.length})` }]
                  : []),
              ].map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => setFilterGroup(opt.key)}
                  className={`shrink-0 min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    filterGroup === opt.key
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-950/80 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Cards Agrupados por Situação ou Estado Vazio Editorial Honesto */}
      {counts.total === 0 ? (
        <section
          id="radar-vazio"
          className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-slate-900/70 border border-slate-800 space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed"
        >
          <h2 className="text-lg sm:text-2xl font-bold text-white border-b border-slate-800 pb-3">
            Nenhum edital de TI verificado no radar de hoje ({feed.updatedAtLabel})
          </h2>
          <p>
            Na checagem automatizada de <strong className="text-white">{feed.updatedAtLabel}</strong>, nenhuma seleção reuniu evidência explícita de cargo ou área de Tecnologia da Informação com prazo vigente nas fontes públicas monitoradas. Por compromisso editorial e transparência,{' '}
            <strong className="text-white">
              não publicamos cards genéricos de prefeituras, secretarias ou portais de bancas sem comprovação de TI
            </strong>
            .
          </p>
          <p>
            O radar volta a ser atualizado diariamente assim que novos editais de TI forem confirmados no Diário Oficial ou nas bancas organizadoras. Enquanto isso, aproveite para avançar no núcleo permanente mais cobrado nas provas de TI:
          </p>
          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              onClick={() => onSelectTopicForStudy('Engenharia de Software')}
              className="min-h-[44px] px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-bold cursor-pointer"
            >
              Praticar Flashcards SRS agora →
            </button>
            <a
              href="https://flashconcursoti.com.br/simulados/"
              className="min-h-[44px] inline-flex items-center px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 hover:border-indigo-500 text-sm font-bold text-slate-200 hover:text-white transition-colors"
            >
              Fazer Mini-Simulado de TI →
            </a>
            <a
              href="#guias-por-orgao"
              className="min-h-[44px] inline-flex items-center px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 hover:border-indigo-500 text-sm font-bold text-slate-200 hover:text-white transition-colors"
            >
              Ver guias por órgão →
            </a>
          </div>
        </section>
      ) : groupedFiltered.length === 0 ? (
        <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-slate-900/60 border border-slate-800 text-center space-y-3">
          <p className="text-base text-slate-300">
            Nenhum concurso encontrado para esse filtro no momento.
          </p>
          <button
            onClick={() => {
              setFilterBanca('TODAS');
              setFilterGroup('TODOS');
              setSearchTerm('');
            }}
            className="min-h-[44px] px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-bold cursor-pointer"
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {groupedFiltered.map((group) => (
            <section key={group.key} id={group.id} className="space-y-4 scroll-mt-24">
              <div className="border-b border-slate-800 pb-2.5">
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  {group.title} ({group.items.length})
                </h2>
                <p className="text-sm text-slate-400 mt-1">{group.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 min-w-0">
                {group.items.map((concurso) => {
                  const bancaDisplay = formatEditorialField(concurso.banca);
                  const ufDisplay = formatEditorialField(concurso.uf, 'Abrangência a confirmar');
                  const salarioDisplay = formatEditorialField(concurso.salario);
                  const vagasDisplay = formatEditorialField(concurso.vagas);
                  const prazoDisplay = formatEditorialField(concurso.prazoInscricao);
                  const verification = getVerificationDisplay(concurso);
                  const primaryLink = concurso.officialUrl || concurso.linkEdital;
                  const secondaryDiscoveryLink =
                    concurso.officialUrl &&
                    concurso.sourceUrl &&
                    concurso.sourceUrl !== concurso.officialUrl
                      ? concurso.sourceUrl
                      : '';
                  const lastCheckedLabel = formatLastCheckedLabel(concurso.lastCheckedAt || feed.lastCheckedAt);
                  const tiScore = computeTiRelevanceScore(concurso);
                  const organGuide = findMatchingOrganGuide(concurso);

                  return (
                    <article
                      key={concurso.id}
                      id={`concurso-${concurso.id}`}
                      className="w-full min-w-0 p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 transition-all flex flex-col justify-between space-y-5 shadow-lg overflow-hidden"
                    >
                      <div className="space-y-4 min-w-0">
                        <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-2.5 sm:gap-3">
                          <div className="space-y-1 min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider">
                              <span className="break-words">{bancaDisplay}</span>
                              <span className="text-slate-600">•</span>
                              <span className="inline-flex items-center gap-1 text-slate-300 font-sans normal-case font-semibold">
                                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                {ufDisplay}
                              </span>
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold text-white leading-snug break-words">
                              {concurso.orgao}
                            </h3>
                            <p className="text-sm text-slate-300 font-medium break-words">
                              {concurso.cargo}
                            </p>
                          </div>
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-bold border shrink-0 whitespace-nowrap ${getStatusBadgeStyle(
                              concurso.status
                            )}`}
                          >
                            {concurso.status}
                          </span>
                        </div>

                        {tiScore === 0 && (
                          <p className="text-xs text-amber-200 bg-amber-500/10 border border-amber-500/25 rounded-xl px-3 py-2 flex items-start gap-2">
                            <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
                            <span>
                              Seleção de carreira geral com cobrança de Informática/TI no edital — verifique o peso das questões técnicas antes de priorizar.
                            </span>
                          </p>
                        )}

                        <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-950/70 border border-slate-800/80 space-y-2 text-sm">
                          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                            <span className="text-slate-400 shrink-0">Situação:</span>
                            <span className="font-semibold text-slate-200 text-right break-words min-w-0">
                              {concurso.status}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                            <span className="text-slate-400 shrink-0">Banca:</span>
                            <span className="font-semibold text-slate-200 text-right break-words min-w-0">
                              {bancaDisplay}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                            <span className="text-slate-400 flex items-center gap-1.5 shrink-0">
                              <MapPin className="w-4 h-4 text-slate-500 shrink-0" />
                              Local / Abrangência:
                            </span>
                            <span className="font-medium text-slate-200 text-right break-words min-w-0">
                              {ufDisplay}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                            <span className="text-slate-400 flex items-center gap-1.5 shrink-0">
                              <DollarSign className="w-4 h-4 text-emerald-400 shrink-0" />
                              Remuneração:
                            </span>
                            <span
                              className={`text-right break-words min-w-0 ${
                                salarioDisplay === 'A confirmar no edital'
                                  ? 'font-medium text-slate-300'
                                  : 'font-bold text-emerald-400'
                              }`}
                            >
                              {salarioDisplay}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                            <span className="text-slate-400 flex items-center gap-1.5 shrink-0">
                              <Building2 className="w-4 h-4 text-slate-500 shrink-0" />
                              Vagas:
                            </span>
                            <span className="font-medium text-slate-200 text-right break-words min-w-0">
                              {vagasDisplay}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                            <span className="text-slate-400 flex items-center gap-1.5 shrink-0">
                              <Calendar className="w-4 h-4 text-indigo-400 shrink-0" />
                              Inscrições / Prazo:
                            </span>
                            <span className="font-medium text-slate-300 text-right break-words min-w-0">
                              {prazoDisplay}
                            </span>
                          </div>
                        </div>

                        <p className="text-sm sm:text-base text-slate-300 leading-relaxed break-words">
                          {normalizeDisplayText(concurso.resumoEditorial)}
                        </p>

                        <div className="space-y-2">
                          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wide">
                            Matérias prioritárias:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {concurso.materiasDestaque.map((m) => (
                              <span
                                key={m}
                                className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700/60 text-xs text-slate-200 font-medium break-words"
                              >
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>

                        {organGuide && (
                          <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/30">
                            <a
                              href={organGuide.url}
                              className="text-sm font-bold text-indigo-300 hover:text-indigo-200 underline"
                            >
                              Ver guia dedicado de revisão para {organGuide.sigla} →
                            </a>
                          </div>
                        )}

                        {concurso.artigosRelacionados && concurso.artigosRelacionados.length > 0 && (
                          <div className="pt-3 border-t border-slate-800/70 space-y-2 min-w-0">
                            <span className="text-xs text-slate-400 font-semibold flex items-center gap-1.5">
                              <BookOpen className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                              Artigos recomendados para este edital:
                            </span>
                            <div className="flex flex-col gap-1.5 min-w-0">
                              {concurso.artigosRelacionados.map((slug) => {
                                const title = blogTitleMap.get(slug);
                                if (!title) return null;
                                return (
                                  <a
                                    key={slug}
                                    href={`https://flashconcursoti.com.br/blog/${slug}/`}
                                    onClick={(e) => {
                                      if (onSelectBlogArticle) {
                                        e.preventDefault();
                                        onSelectBlogArticle(slug);
                                      }
                                    }}
                                    className="text-sm text-indigo-400 hover:text-indigo-300 hover:underline font-medium break-words"
                                  >
                                    → {title}
                                  </a>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 min-w-0">
                        <div className="flex flex-col gap-1 min-w-0">
                          <span
                            className={`inline-flex items-center gap-1 self-start text-[11px] font-bold px-2 py-0.5 rounded-md border ${
                              verification.tier === 'official'
                                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                                : verification.tier === 'banca'
                                  ? 'bg-sky-500/15 text-sky-300 border-sky-500/30'
                                  : 'bg-slate-800 text-slate-300 border-slate-700'
                            }`}
                          >
                            <ShieldCheck className="w-3 h-3 shrink-0" />
                            {verification.badge}
                          </span>
                          <a
                            href={primaryLink}
                            target="_blank"
                            rel="noopener noreferrer nofollow"
                            className="min-h-[36px] min-w-0 inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white underline underline-offset-2 transition-colors break-words"
                          >
                            <span className="break-words">{concurso.fonteNome}</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                          </a>
                          {secondaryDiscoveryLink && (
                            <a
                              href={secondaryDiscoveryLink}
                              target="_blank"
                              rel="noopener noreferrer nofollow"
                              className="text-xs text-slate-500 hover:text-slate-300 underline underline-offset-2 break-words"
                            >
                              Notícia de referência ({concurso.sourceName || 'fonte secundária'}) ↗
                            </a>
                          )}
                          {lastCheckedLabel && (
                            <span className="text-[11px] text-slate-500">
                              Verificado em {lastCheckedLabel}
                            </span>
                          )}
                        </div>

                        <button
                          onClick={() => onSelectTopicForStudy(concurso.topicoRecomendado)}
                          className="min-h-[44px] w-full sm:w-auto shrink-0 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-md shadow-indigo-600/20 cursor-pointer"
                        >
                          <GraduationCap className="w-4 h-4 shrink-0" />
                          <span>Treinar {concurso.topicoRecomendado}</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Guias de revisão por órgão */}
      <section
        id="guias-por-orgao"
        className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-slate-900/70 border border-slate-800 space-y-4 scroll-mt-24"
      >
        <h2 className="text-lg sm:text-2xl font-bold text-white border-b border-slate-800 pb-3">
          Guias de revisão por órgão (MPU, TCU, TJ-PE e Polícia Federal)
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Além das seleções monitoradas diariamente acima, mantemos páginas dedicadas de revisão técnica para grandes órgãos de referência em Tecnologia da Informação. Use estes guias para mapear o núcleo de disciplinas e praticar com flashcards SRS mesmo antes da abertura de um novo edital:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ORGAN_GUIDE_LINKS.map((guide) => (
            <a
              key={guide.key}
              href={guide.url}
              className="flex flex-col gap-2 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-indigo-500/60 transition-colors"
            >
              <span className="text-xs font-extrabold text-indigo-400 uppercase tracking-wider">
                {guide.sigla}
              </span>
              <h3 className="text-base font-bold text-white leading-snug">{guide.title}</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {guide.description}
              </p>
              <span className="mt-auto pt-2 text-xs font-bold text-indigo-300">
                Abrir guia de revisão {guide.sigla} →
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Como escolher seu próximo concurso de TI */}
      <section
        id="como-escolher"
        className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-slate-900/70 border border-slate-800 space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed break-words scroll-mt-24"
      >
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <Compass className="w-5 h-5 text-indigo-400 shrink-0" />
          <h2 className="text-lg sm:text-2xl font-bold text-white">
            Como escolher seu próximo concurso de TI
          </h2>
        </div>
        <p>
          Tentar estudar para todos os editais ao mesmo tempo dilui a retenção e gera atraso nas matérias de maior peso. Para decidir qual concurso de TI priorizar em {yearLabel}, cruze cinco critérios práticos:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-sm text-slate-300">
          <li>
            <strong className="text-white">Prazo até a prova:</strong> editais com inscrições abertas ou publicação recente pedem foco em revisão ativa, questões comentadas da banca e fechamento de lacunas; seleções autorizadas ou previstas permitem construir base sólida antes da publicação do edital.
          </li>
          <li>
            <strong className="text-white">Perfil da banca examinadora:</strong> FGV costuma cobrar estudos de caso situacionais em Engenharia de Software e Governança; Cebraspe cobra literalidade técnica e detalhe conceitual no formato Certo/Errado; Cesgranrio valoriza fundamentos diretos de Banco de Dados, Redes, Cloud e Desenvolvimento.
          </li>
          <li>
            <strong className="text-white">Cargo e requisito de formação:</strong> diferencie vagas específicas de Analista ou Técnico de TI de concursos gerais que cobram apenas noções de informática, conferindo sempre a escolaridade exigida no edital oficial.
          </li>
          <li>
            <strong className="text-white">Núcleo comum de matérias de TI:</strong> boa parte dos editais de Analista e Técnico de TI recorre a um eixo recorrente — Engenharia de Software, Bancos de Dados (SQL e modelagem), Segurança da Informação (ISO/IEC 27002 e LGPD), Redes e Governança (ITIL 4 e COBIT 2019).
          </li>
          <li>
            <strong className="text-white">Rotina sustentável de revisão:</strong> reserve 20 a 30 minutos diários para revisão espaçada (SRS), alterne leitura objetiva com questões e mantenha um caderno de erros enxuto até a semana da prova.
          </li>
        </ul>
        <div className="flex flex-wrap gap-2.5 pt-2">
          <a
            href="https://flashconcursoti.com.br/guia-carreira-ti/"
            className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 hover:border-indigo-500 text-xs sm:text-sm font-bold text-slate-200 hover:text-white transition-colors"
          >
            Guia de Carreira de TI (cargos e plano inicial) →
          </a>
          <a
            href="https://flashconcursoti.com.br/analise-provas/"
            className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 hover:border-indigo-500 text-xs sm:text-sm font-bold text-slate-200 hover:text-white transition-colors"
          >
            Análise de provas e bancas de TI →
          </a>
          <a
            href="https://flashconcursoti.com.br/simulados/"
            className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 hover:border-indigo-500 text-xs sm:text-sm font-bold text-slate-200 hover:text-white transition-colors"
          >
            Simulados e prática cronometrada de TI →
          </a>
          <a
            href="https://flashconcursoti.com.br/flashcards"
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs sm:text-sm font-bold text-white transition-colors"
          >
            Praticar Flashcards SRS gratuitos →
          </a>
          <a
            href="https://flashconcursoti.com.br/guias/"
            className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 hover:border-indigo-500 text-xs sm:text-sm font-bold text-slate-200 hover:text-white transition-colors"
          >
            Cadernos teóricos (LGPD, ISO 27002, ITIL e COBIT) →
          </a>
        </div>
      </section>

      {/* Perguntas frequentes */}
      <section
        id="perguntas-frequentes"
        className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-slate-900/70 border border-slate-800 space-y-4 scroll-mt-24"
      >
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <HelpCircle className="w-5 h-5 text-indigo-400 shrink-0" />
          <h2 className="text-lg sm:text-2xl font-bold text-white">
            Perguntas frequentes sobre concursos de TI em {yearLabel}
          </h2>
        </div>
        <div className="space-y-3">
          {faqItems.map((item, idx) => (
            <details
              key={item.question}
              open={idx === 0}
              className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800"
            >
              <summary className="font-bold text-white text-sm sm:text-base cursor-pointer">
                {item.question}
              </summary>
              <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
};
