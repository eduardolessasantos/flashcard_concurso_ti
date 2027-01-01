import React, { useMemo, useState } from 'react';
import {
  Terminal,
  Sparkles,
  ArrowRight,
  Layers,
  CheckCircle2,
  XCircle,
  BookOpen,
  Keyboard,
  FileText,
  ChevronRight,
  Check,
  TrendingUp,
  ExternalLink,
  Play,
  Search,
  X,
} from 'lucide-react';
import { Topico, Banca } from '../types';
import { BLOG_ARTICLES, BLOG_CATEGORIES } from '../data/blogArticlesData';
import { SectionBackdrop } from './SectionBackdrop';
import { HeroMarqueeRibbons } from './HeroMarqueeRibbons';
import { CURRENT_YEAR } from '../utils/currentYear';
import bgHomeHeroStudying from '../assets/images/bg_home_hero_studying_1795821319377.jpg';
import bgHomeFocusStudy from '../assets/images/bg_home_focus_study_1795821321610.jpg';

interface HomePageLandingProps {
  onStartStudy: (topic?: Topico) => void;
  onNavigateToConcursos: () => void;
  onNavigateToCarreira: () => void;
  onNavigateToGuides: () => void;
  onNavigateToDigitacao?: () => void;
  onNavigateToBlog?: () => void;
  onSelectBlogArticle?: (slug: string) => void;
  onNavigateToTutorial?: () => void;
  onNavigateToStatic: (route: 'sobre' | 'privacidade' | 'termos' | 'contato') => void;
  onOpenAuthModal?: () => void;
}

interface InteractivePreviewCard {
  id: string;
  banca: Banca;
  topico: Topico;
  subtopico: string;
  pergunta: string;
  resposta: 'CERTO' | 'ERRADO';
  explicacao: string;
  dica: string;
}

const SAMPLE_PREVIEW_CARDS: InteractivePreviewCard[] = [
  {
    id: 'p1',
    banca: 'Cebraspe',
    topico: 'Engenharia de Software',
    subtopico: 'Scrum Guide 2020',
    pergunta:
      'No framework Scrum oficial (2020), o Scrum Master é o único membro com autoridade formal para cancelar uma Sprint caso a meta (Sprint Goal) se torne obsoleta.',
    resposta: 'ERRADO',
    explicacao:
      'Somente o Product Owner (PO) tem autoridade para cancelar a Sprint se a Sprint Goal se tornar obsoleta.',
    dica: 'Cancelamento de Sprint é atribuição exclusiva do Product Owner.',
  },
  {
    id: 'p2',
    banca: 'FGV',
    topico: 'Segurança da Informação',
    subtopico: 'ISO/IEC 27002:2022',
    pergunta:
      'A ABNT NBR ISO/IEC 27002:2022 reorganizou os controles de segurança em 4 temas (Organizacionais, Pessoas, Físicos e Tecnológicos), totalizando 93 controles.',
    resposta: 'CERTO',
    explicacao:
      'Exato! A versão 2022 consolidou os antigos 14 domínios e 114 controles em 4 temas e 93 controles com atributos de filtragem.',
    dica: 'ISO 27002:2022 = 4 temas e 93 controles (11 novos).',
  },
  {
    id: 'p3',
    banca: 'Cesgranrio',
    topico: 'Governança & Gestão de TI',
    subtopico: 'COBIT 2019',
    pergunta:
      'No COBIT 2019, o domínio EDM pertence ao escopo de Governança, enquanto APO, BAI, DSS e MEA pertencem ao escopo de Gestão.',
    resposta: 'CERTO',
    explicacao:
      'Correto. EDM (Avaliar, Dirigir e Monitorar) é o único domínio de Governança; os outros quatro são domínios de Gestão.',
    dica: 'EDM = Governança · APO, BAI, DSS, MEA = Gestão.',
  },
];

const TOP_EXAM_ARTICLES = [
  {
    title: 'Blockchain para Concursos TI: Conceitos e Aplicações',
    slug: 'blockchain-concursos-ti-conceitos-aplicacoes',
  },
  {
    title: 'Cloud Computing IaaS PaaS SaaS: Modelos de Serviço',
    slug: 'cloud-computing-iaas-paas-saas-modelos-servico',
  },
  {
    title: 'List vs Set vs Map Java',
    slug: 'list-vs-set-vs-map-java',
  },
  {
    title: 'HTML5 CSS3 Bootstrap Estilização',
    slug: 'html5-css3-bootstrap-estilizacao-concursos',
  },
] as const;

const normalizeSearchText = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

export const HomePageLanding: React.FC<HomePageLandingProps> = ({
  onStartStudy,
  onNavigateToConcursos,
  onNavigateToCarreira,
  onNavigateToGuides,
  onNavigateToDigitacao,
  onNavigateToBlog,
  onSelectBlogArticle,
  onNavigateToTutorial,
}) => {
  const [selectedSampleIndex, setSelectedSampleIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [userAnswer, setUserAnswer] = useState<'CERTO' | 'ERRADO' | null>(null);
  const [blogSearchQuery, setBlogSearchQuery] = useState('');
  const [hideVerse, setHideVerse] = useState<boolean>(() => {
    try {
      return typeof window !== 'undefined' && window.localStorage.getItem('hideVerse') === 'true';
    } catch {
      return false;
    }
  });

  const handleCloseVerse = () => {
    setHideVerse(true);
    try {
      window.localStorage.setItem('hideVerse', 'true');
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  };

  const filteredBlogArticles = useMemo(() => {
    const query = normalizeSearchText(blogSearchQuery);
    if (!query) return [];
    return BLOG_ARTICLES.filter((article) =>
      normalizeSearchText(article.title).includes(query)
    );
  }, [blogSearchQuery]);

  const currentSample = SAMPLE_PREVIEW_CARDS[selectedSampleIndex];

  const handleSelectSample = (idx: number) => {
    setSelectedSampleIndex(idx);
    setIsCardFlipped(false);
    setUserAnswer(null);
  };

  const handleAnswerSample = (choice: 'CERTO' | 'ERRADO') => {
    setUserAnswer(choice);
    setIsCardFlipped(true);
  };

  const features = [
    {
      icon: Layers,
      accentText: 'text-indigo-400',
      accentBg: 'bg-indigo-500/15 border-indigo-500/30',
      title: 'Flashcards com Repetição Espaçada',
      description:
        'Revise conceitos e pegadinhas de FGV, Cebraspe e Cesgranrio com algoritmo Leitner que agenda revisões no momento certo.',
      actionLabel: 'Abrir Flashcards',
      onClick: () => onStartStudy(),
    },
    {
      icon: Keyboard,
      accentText: 'text-cyan-400',
      accentBg: 'bg-cyan-500/15 border-cyan-500/30',
      title: 'Digitação de Conceitos & Código',
      description:
        'Fixe a teoria digitando frases-chave e complete trechos funcionais em Python, Java, SQL, JavaScript e C sem autocomplete.',
      actionLabel: 'Treinar Digitação',
      onClick: () => onNavigateToDigitacao?.(),
    },
    {
      icon: FileText,
      accentText: 'text-amber-400',
      accentBg: 'bg-amber-500/15 border-amber-500/30',
      title: 'Blog de Artigos & Macetes',
      description:
        'Leituras rápidas de 5 minutos com tabelas comparativas, macetes prontos para prova e questões comentadas alternativa por alternativa.',
      actionLabel: 'Acessar o Blog',
      onClick: () => onNavigateToBlog?.(),
    },
    {
      icon: BookOpen,
      accentText: 'text-emerald-400',
      accentBg: 'bg-emerald-500/15 border-emerald-500/30',
      title: 'Cadernos Teóricos de TI',
      description:
        'Resumos organizados por disciplina do edital — Segurança, LGPD, Banco de Dados, Governança e Engenharia de Software — com notas pessoais.',
      actionLabel: 'Explorar Cadernos',
      onClick: () => onNavigateToGuides(),
    },
  ];

  return (
    <div className="bg-slate-950 text-slate-200 font-sans antialiased overflow-x-clip">
      {/* ================= HERO SIMPLES + BUSCA + ARTIGOS QUE MAIS CAEM ================= */}
      <section
        aria-labelledby="home-start-heading"
        className="border-b border-slate-800/80 bg-slate-950 pt-7 pb-10 sm:pt-10 sm:pb-12"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <h1
              id="home-start-heading"
              className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight text-balance"
            >
              Flash Concurso TI: estude para concursos de TI com flashcards SRS
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              Retenha o que realmente cai em provas de Tecnologia da Informação estudando grátis com flashcards de repetição espaçada (SRS), artigos com questões comentadas, treino digitando código e o radar de{' '}
              <a
                href="https://flashconcursoti.com.br/concursos-abertos/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateToConcursos();
                }}
                className="text-indigo-400 hover:text-indigo-300 font-semibold underline underline-offset-2"
              >
                concursos de TI abertos e previstos em {CURRENT_YEAR}
              </a>
              .
            </p>

            {/* Campo de busca de artigos do blog por título */}
            <div className="pt-1 text-left">
              <label htmlFor="home-blog-search" className="sr-only">
                Buscar artigos do blog por título
              </label>
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  id="home-blog-search"
                  type="search"
                  value={blogSearchQuery}
                  onChange={(e) => setBlogSearchQuery(e.target.value)}
                  placeholder="Buscar artigo por título (ex.: Java, Cloud, LGPD...)"
                  className="w-full min-h-[48px] pl-10 pr-12 py-3 rounded-xl bg-slate-900 border border-slate-700/90 text-base text-white placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 transition-colors"
                />
                {blogSearchQuery && (
                  <button
                    type="button"
                    onClick={() => setBlogSearchQuery('')}
                    aria-label="Limpar busca"
                    className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {blogSearchQuery.trim() !== '' && (
                <div className="mt-2.5 rounded-xl bg-slate-900/95 border border-slate-800 overflow-hidden shadow-xl">
                  {filteredBlogArticles.length > 0 ? (
                    <ul className="divide-y divide-slate-800/80 max-h-72 overflow-y-auto">
                      {filteredBlogArticles.map((article) => {
                        const cat = BLOG_CATEGORIES[article.category];
                        return (
                          <li key={article.slug}>
                            <a
                              href={`/blog/${article.slug}/`}
                              onClick={(e) => {
                                if (onSelectBlogArticle) {
                                  e.preventDefault();
                                  onSelectBlogArticle(article.slug);
                                }
                              }}
                              className="min-h-[48px] flex items-center justify-between gap-3 px-4 py-3 hover:bg-slate-800/70 transition-colors"
                            >
                              <div className="min-w-0">
                                <p className="text-base sm:text-sm font-semibold text-white truncate">
                                  {article.title}
                                </p>
                                <p className="text-xs text-slate-400 mt-0.5">
                                  {cat.label} · {article.readingTime}
                                </p>
                              </div>
                              <ArrowRight className="w-4 h-4 text-indigo-400 shrink-0" />
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <p className="px-4 py-3.5 text-base sm:text-sm text-slate-400">
                      Nenhum artigo encontrado com &ldquo;{blogSearchQuery.trim()}&rdquo;. Tente outro termo como Java, Cloud, Python ou SQL.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Seção: Artigos que mais caem em prova */}
          <div className="space-y-4">
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Artigos que mais caem em prova
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
              {TOP_EXAM_ARTICLES.map((item) => {
                const matchedArticle = BLOG_ARTICLES.find((a) => a.slug === item.slug);
                const cat = matchedArticle ? BLOG_CATEGORIES[matchedArticle.category] : null;
                return (
                  <article
                    key={item.slug}
                    className="bg-slate-900/90 border border-slate-800 hover:border-indigo-500/40 rounded-2xl p-4 sm:p-5 transition-colors flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      {cat && (
                        <p className="text-xs font-semibold text-indigo-300">
                          {cat.label}
                        </p>
                      )}
                      <h3 className="text-base font-bold text-white leading-snug">
                        {item.title}
                      </h3>
                    </div>

                    <a
                      href={`/blog/${item.slug}/`}
                      onClick={(e) => {
                        if (onSelectBlogArticle) {
                          e.preventDefault();
                          onSelectBlogArticle(item.slug);
                        }
                      }}
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                    >
                      <span>Ler em 5 min</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= FAIXA DISCRETA DE VERSÍCULO ================= */}
      {!hideVerse && (
        <aside
          aria-label="Versículo inspiracional"
          className="relative bg-[#1E3A8A] border-b border-blue-800/80 text-white text-[14px] italic text-center p-[10px] pr-12 pl-12"
        >
          <p className="max-w-5xl mx-auto leading-snug">
            &ldquo;Consagre ao Senhor tudo o que você faz, e os seus planos serão bem-sucedidos.&rdquo; — Provérbios 16:3
          </p>
          <button
            type="button"
            onClick={handleCloseVerse}
            aria-label="Fechar versículo"
            className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white text-sm not-italic leading-none cursor-pointer"
          >
            ✕
          </button>
        </aside>
      )}

      {/* ================= FAIXAS CONTÍNUAS: BANCAS, ÓRGÃOS E TECNOLOGIAS ================= */}
      <HeroMarqueeRibbons />

      {/* ================= 1. INTRODUÇÃO (HERO + TESTE INTERATIVO) ================= */}
      <section className="relative overflow-hidden border-b border-slate-800/80 pt-8 pb-14 lg:pt-11 lg:pb-20">
        <SectionBackdrop
          imageSrc={bgHomeHeroStudying}
          alt="Profissional de TI estudando focado em mesa com notebook e caderno"
          intensity="hero"
          position="center"
          priority
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            {/* Escudo Reluzente + Título Oficial do Site ao Lado */}
            <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 px-2">
              <div className="relative shield-glow-wrap shrink-0 group">
                {/* Aura radial sutil atrás do escudo */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-full bg-sky-400/20 blur-xl group-hover:bg-sky-400/30 transition-colors pointer-events-none"
                />
                {/* Moldura metálica reluzente em formato de escudo */}
                <div className="relative w-[88px] h-[100px] sm:w-[104px] sm:h-[118px] p-[2.5px] shield-clip bg-gradient-to-b from-sky-200 via-cyan-400 to-blue-600 shadow-2xl transition-transform duration-300 group-hover:scale-[1.04]">
                  <div className="relative w-full h-full shield-clip bg-[#0A2F5F] overflow-hidden">
                    <img
                      src="/assets/aistudio/IMG_20261206_212640_055_7c060f16.jpg"
                      alt="Escudo oficial Flash Concurso TI"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top scale-[1.28] translate-y-[7%] select-none"
                    />
                    {/* Reflexo vítreo superior sutil */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-sky-400/15 pointer-events-none"
                    />
                    {/* Feixe diagonal reluzente animado */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 -left-1/2 w-1/2 shield-sheen-beam pointer-events-none"
                    />
                  </div>
                </div>
              </div>

              <div className="text-center sm:text-left space-y-1.5">
                <p className="text-3xl sm:text-5xl lg:text-[3.25rem] font-black text-white tracking-tight leading-none">
                  Flash Concurso{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-cyan-300 to-blue-400">
                    TI
                  </span>
                </p>
                <p className="text-sm font-semibold text-sky-300/90 tracking-wide">
                  Plataforma gratuita de revisão ativa para concursos públicos de TI
                </p>
              </div>
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white tracking-tight leading-[1.14] text-balance">
              Revise editais de TI com{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-300 to-emerald-400">
                Flashcards, Código e Macetes
              </span>
            </h2>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Estude 20 minutos por dia com repetição espaçada, treino de digitação de código e artigos curtos feitos para fixar o que FGV, Cebraspe e Cesgranrio mais cobram.
            </p>

            {/* Primary CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onStartStudy()}
                className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm sm:text-base transition-colors shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Layers className="w-4 h-4" />
                <span>Começar nos Flashcards</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateToDigitacao?.()}
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-100 font-semibold text-sm sm:text-base transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Keyboard className="w-4 h-4 text-cyan-400" />
                <span>Treinar Digitação de Código</span>
              </button>

              <a
                href="/blog/"
                onClick={(e) => {
                  if (onNavigateToBlog) {
                    e.preventDefault();
                    onNavigateToBlog();
                  }
                }}
                className="w-full sm:w-auto min-h-[48px] px-5 py-3 rounded-xl bg-transparent hover:bg-slate-900/70 border border-slate-800 text-slate-200 font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-amber-400" />
                <span>Ler o Blog</span>
              </a>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400" /> Sem cadastro obrigatório
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400" /> Foco em FGV, Cebraspe e Cesgranrio
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400" /> 100% gratuito
              </span>
            </div>
          </div>

          {/* Live Sample Flashcard Preview */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl backdrop-blur-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                    <Terminal className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-white">
                      Experimente um Flashcard Agora
                    </h2>
                    <p className="text-xs text-slate-400">
                      Julgue o item abaixo e veja o comentário na hora
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 overflow-x-auto">
                  {SAMPLE_PREVIEW_CARDS.map((card, idx) => (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => handleSelectSample(idx)}
                      className={`min-h-[44px] px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        selectedSampleIndex === idx
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {card.banca} #{idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="py-5 space-y-4">
                <div className="text-xs text-slate-400 flex flex-wrap items-center gap-2">
                  <span className="font-mono font-bold text-indigo-300">
                    {currentSample.banca}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-200 font-medium">{currentSample.topico}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentSample.subtopico}</span>
                </div>

                <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 sm:p-5">
                  <p className="text-base text-slate-100 leading-relaxed">
                    {currentSample.pergunta}
                  </p>
                </div>

                {isCardFlipped ? (
                  <div className="space-y-3">
                    <div
                      className={`p-4 rounded-xl border flex items-start gap-3 ${
                        currentSample.resposta === 'CERTO'
                          ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                          : 'bg-rose-950/30 border-rose-500/40 text-rose-200'
                      }`}
                    >
                      <div className="shrink-0 pt-0.5">
                        {currentSample.resposta === 'CERTO' ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-400" />
                        )}
                      </div>
                      <div className="space-y-1 text-base sm:text-sm">
                        <div className="font-bold">
                          Gabarito: {currentSample.resposta}
                          {userAnswer && (
                            <span className="ml-2 font-normal text-slate-300">
                              ({userAnswer === currentSample.resposta ? 'Você acertou!' : 'Você errou'})
                            </span>
                          )}
                        </div>
                        <p className="text-slate-200 leading-relaxed">
                          {currentSample.explicacao}
                        </p>
                      </div>
                    </div>

                    <div className="p-3 bg-indigo-950/30 border border-indigo-500/20 rounded-xl flex items-center gap-2 text-sm text-indigo-200">
                      <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                      <span>
                        <strong>Macete:</strong> {currentSample.dica}
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setIsCardFlipped(false)}
                        className="min-h-[44px] px-3 inline-flex items-center justify-center text-sm text-slate-400 hover:text-white underline underline-offset-4 cursor-pointer"
                      >
                        Ocultar gabarito
                      </button>

                      <button
                        type="button"
                        onClick={() => onStartStudy(currentSample.topico)}
                        className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Praticar este tópico</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 w-full sm:w-auto">
                      <button
                        type="button"
                        onClick={() => handleAnswerSample('CERTO')}
                        className="flex-1 sm:flex-none min-h-[44px] px-4 sm:px-5 py-2.5 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 rounded-xl text-sm font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Julgar CERTO</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAnswerSample('ERRADO')}
                        className="flex-1 sm:flex-none min-h-[44px] px-4 sm:px-5 py-2.5 bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/40 rounded-xl text-sm font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                        <span>Julgar ERRADO</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsCardFlipped(true)}
                      className="min-h-[44px] px-3 text-sm text-slate-400 hover:text-slate-200 transition-colors inline-flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <span>Ver gabarito</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 2. VÍDEO EXPLICATIVO DA PLATAFORMA (YOUTUBE) ================= */}
      <section
        aria-labelledby="video-explicativo-titulo"
        className="border-b border-slate-800/80 bg-slate-950 py-14 lg:py-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Coluna editorial de apresentação do vídeo */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                <span className="text-sky-400 font-semibold">Apresentação da Plataforma</span>
                <span aria-hidden="true">·</span>
                <span>YouTube</span>
              </div>

              <h2
                id="video-explicativo-titulo"
                className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight text-balance"
              >
                Veja na prática como funciona o Flash Concurso TI
              </h2>

              <p className="text-base text-slate-300 leading-relaxed">
                Preparamos um tour rápido explicando como combinar os flashcards com repetição espaçada, o treino de digitação de código, o blog técnico e os cadernos teóricos na sua rotina diária de estudos.
              </p>

              <ul className="space-y-2.5 text-base text-slate-300 pt-1">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                  <span>Fluxo de revisão ativa focado em FGV, Cebraspe e Cesgranrio</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                  <span>Como usar a digitação guiada para fixar sintaxe e conceitos</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                  <span>Navegação rápida pelo blog, cadernos e progresso salvo</span>
                </li>
              </ul>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="/tutorial/"
                  onClick={(e) => {
                    if (onNavigateToTutorial) {
                      e.preventDefault();
                      onNavigateToTutorial();
                    }
                  }}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <Play className="w-4 h-4" />
                  <span>Abrir página do tutorial</span>
                </a>
                <a
                  href="https://youtu.be/PxpO3M3OknQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <Play className="w-4 h-4 text-rose-400" />
                  <span>Assistir no YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </div>
            </div>

            {/* Card de capa clicável levando para a página dedicada /tutorial/ (16:9 responsivo) */}
            <div className="lg:col-span-7">
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-2.5 sm:p-3 shadow-2xl">
                <a
                  href="/tutorial/"
                  onClick={(e) => {
                    if (onNavigateToTutorial) {
                      e.preventDefault();
                      onNavigateToTutorial();
                    }
                  }}
                  aria-label="Assistir ao vídeo tutorial oficial do Flash Concurso TI"
                  className="group relative block aspect-video w-full overflow-hidden rounded-xl bg-slate-950 border border-slate-800/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <img
                    src="https://i.ytimg.com/vi/PxpO3M3OknQ/maxresdefault.jpg"
                    alt="Capa do vídeo tutorial — Flash Concurso TI: estude 20 min por dia e lembre na prova"
                    loading="lazy"
                    decoding="async"
                    width={1280}
                    height={720}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-slate-950/15 transition-colors duration-300 group-hover:via-slate-950/20" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center">
                    <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-indigo-600/95 text-white shadow-2xl shadow-indigo-600/50 ring-4 ring-white/15 transition-transform duration-300 group-hover:scale-110 group-hover:bg-indigo-500">
                      <Play className="h-7 w-7 sm:h-8 sm:w-8 fill-white translate-x-0.5" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/85 border border-slate-700/80 px-3.5 py-1.5 text-xs sm:text-sm font-bold text-white shadow-lg">
                      Assistir vídeo tutorial
                    </span>
                  </div>
                </a>
                <div className="flex items-center justify-between gap-3 px-2 pt-3 pb-1 text-xs text-slate-400">
                  <span className="truncate font-medium text-slate-300">
                    Tour Oficial · Flash Concurso TI
                  </span>
                  <a
                    href="/tutorial/"
                    onClick={(e) => {
                      if (onNavigateToTutorial) {
                        e.preventDefault();
                        onNavigateToTutorial();
                      }
                    }}
                    className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-semibold whitespace-nowrap shrink-0 transition-colors"
                  >
                    <span>Abrir tutorial</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 3. EXPLICAÇÃO BREVE DAS FUNCIONALIDADES ================= */}
      <section className="relative overflow-hidden py-14 lg:py-20 bg-slate-950">
        <SectionBackdrop
          imageSrc={bgHomeFocusStudy}
          alt="Estudante revisando anotações e flashcards em mesa organizada"
          intensity="subtle"
          position="center"
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight text-balance">
              Tudo o que você precisa para revisar TI em um só lugar
            </h2>
            <p className="text-base text-slate-400">
              Escolha o modo de estudo ideal para o seu momento — da revisão rápida de 5 minutos ao treino prático de código.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="bg-slate-900/90 border border-slate-800 hover:border-indigo-500/40 rounded-2xl p-6 transition-colors flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center ${feat.accentBg} ${feat.accentText}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{feat.title}</h3>
                    <p className="text-base text-slate-400 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={feat.onClick}
                      className="min-h-[44px] py-2 inline-flex items-center gap-1.5 text-base sm:text-sm font-bold text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer"
                    >
                      <span>{feat.actionLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ================= 3. ARTIGOS & GUIAS EM DESTAQUE (CONTEÚDO EDITORIAL) ================= */}
          <div className="pt-4 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-1.5">
                <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  Artigos recentes do Blog de TI para Concursos
                </h2>
                <p className="text-base sm:text-sm text-slate-400 max-w-2xl">
                  Resumos autorais com tabelas comparativas, macetes e questões comentadas cobrindo editais, Banco de Dados, Segurança (LGPD e ISO 27002), Redes, Programação e Governança (ITIL 4 e COBIT 2019).
                </p>
              </div>
              <a
                href="/blog/"
                onClick={(e) => {
                  if (onNavigateToBlog) {
                    e.preventDefault();
                    onNavigateToBlog();
                  }
                }}
                className="min-h-[44px] py-2 text-sm font-bold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Ver todos os {BLOG_ARTICLES.length} artigos</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                'typescript-vs-javascript-tratamento-service-sanitizacao-lazy-load',
                'ipv4-ipv6-calculo-mascara-subredes-concursos',
                'python-django-framework-arquitetura-tipos-de-projetos',
                'docker-compose-yml-containers-principais-comandos',
                'kubernetes-k8s-arquitetura-configuracao-funcionamento',
                'java-annotations-crud-jpa-spring-concursos',
              ]
                .map((slug) => BLOG_ARTICLES.find((a) => a.slug === slug))
                .filter((a): a is NonNullable<typeof a> => Boolean(a))
                .map((article) => {
                  const cat = BLOG_CATEGORIES[article.category];
                  return (
                    <a
                      key={article.slug}
                      href={`/blog/${article.slug}/`}
                      onClick={(e) => {
                        if (onSelectBlogArticle) {
                          e.preventDefault();
                          onSelectBlogArticle(article.slug);
                        }
                      }}
                      className="group bg-slate-900/90 border border-slate-800 hover:border-indigo-500/40 rounded-2xl p-5 transition-colors flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                          <span className="font-semibold text-indigo-300">{cat.label}</span>
                          <span aria-hidden="true">·</span>
                          <span>{article.readingTime}</span>
                        </div>
                        <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors leading-snug">
                          {article.title}
                        </h3>
                        <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                          {article.seo.description}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-400 group-hover:text-indigo-300">
                        <span>Ler artigo completo</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </a>
                  );
                })}
            </div>
          </div>

          {/* Estude por órgão (MPU, TCU, TJ-PE e Polícia Federal) */}
          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-6 sm:p-7 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="space-y-1">
                <h2 className="text-lg sm:text-xl font-extrabold text-white">
                  Estude por órgão e acompanhe editais de TI
                </h2>
                <p className="text-sm text-slate-400">
                  Acesse trilhas direcionadas por órgão ou acompanhe o radar diário de seleções de Tecnologia da Informação.
                </p>
              </div>
              <a
                href="https://flashconcursoti.com.br/concursos-abertos/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateToConcursos();
                }}
                className="text-sm font-bold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <span>Ver concursos de TI abertos e previstos</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <a
                href="https://flashconcursoti.com.br/concursos/mpu-tecnico-tecnologia-informacao-comunicacao-2025/"
                className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-indigo-500/50 transition-colors space-y-1.5 block"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">MPU TI</span>
                <h3 className="text-sm font-bold text-white">Técnico em TI do MPU</h3>
                <p className="text-xs text-slate-400 leading-relaxed">Engenharia de Software, Banco de Dados, Redes e Segurança em flashcards SRS.</p>
              </a>
              <a
                href="https://flashconcursoti.com.br/concursos/tcu-auditor-federal-controle-externo-tecnologia-informacao-2025/"
                className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-indigo-500/50 transition-colors space-y-1.5 block"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">TCU TI</span>
                <h3 className="text-sm font-bold text-white">Auditor Federal de TI (TCU)</h3>
                <p className="text-xs text-slate-400 leading-relaxed">COBIT 2019, Governança de TI, LGPD, Python e SQL para controle externo.</p>
              </a>
              <a
                href="https://flashconcursoti.com.br/concursos/tj-pe-tecnico-judiciario-tecnologia-informacao-2025/"
                className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-indigo-500/50 transition-colors space-y-1.5 block"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">TJ-PE TI</span>
                <h3 className="text-sm font-bold text-white">Técnico Judiciário de TI</h3>
                <p className="text-xs text-slate-400 leading-relaxed">Revisão do núcleo de TI cobrado em tribunais estaduais.</p>
              </a>
              <a
                href="https://flashconcursoti.com.br/concursos/policia-federal-agente-policia-federal-2025/"
                className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-indigo-500/50 transition-colors space-y-1.5 block"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">Polícia Federal</span>
                <h3 className="text-sm font-bold text-white">TI para Agente da PF</h3>
                <p className="text-xs text-slate-400 leading-relaxed">Redes, IPv4/IPv6, Criptografia, Python e Banco de Dados no estilo Cebraspe.</p>
              </a>
            </div>
            <p className="text-xs sm:text-sm text-slate-400">
              Aprofunde sua preparação com nossa{' '}
              <a href="https://flashconcursoti.com.br/analise-provas/" className="text-indigo-400 hover:text-indigo-300 underline underline-offset-2 font-semibold">
                análise de provas e bancas de TI
              </a>{' '}
              e a página de{' '}
              <a href="https://flashconcursoti.com.br/simulados/" className="text-indigo-400 hover:text-indigo-300 underline underline-offset-2 font-semibold">
                prática e questões comentadas
              </a>
              .
            </p>
          </div>

          {/* Metodologia Resumida (Conteúdo Educacional Estruturado) */}
          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-6 sm:p-7 space-y-3">
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              Por que combinar leitura rápida, recordação ativa e prática de código funciona?
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Nos concursos públicos de Tecnologia da Informação (como TRFs, TREs, TCU, CGU, Receita Federal, Banco do Brasil, Caixa, Serpro e Dataprev), o maior desafio não é encontrar material — é reter centenas de conceitos de Engenharia de Software, Banco de Dados, Redes, Segurança da Informação, LGPD, ITIL 4 e COBIT 2019 até o dia da prova.
            </p>
            <p className="text-base text-slate-400 leading-relaxed">
              No <strong>Flash Concurso TI</strong>, você aprende o conceito central nos artigos e cadernos teóricos, testa a memória imediatamente com flashcards de repetição espaçada (SRS) e fixa a sintaxe de SQL, Python, Java e JavaScript na digitação guiada. Todo o acervo é produzido de forma independente e atualizado continuamente para acompanhar o perfil de cobrança das bancas FGV, Cebraspe, FCC e Cesgranrio.
            </p>
          </div>

          {/* Compact Career Link Row */}
          <div className="rounded-2xl bg-slate-900/85 border border-slate-800 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">
                  Quer conhecer os cargos e salários da carreira pública de TI?
                </h3>
                <p className="text-base sm:text-sm text-slate-400">
                  Confira o guia resumido de tribunais, fisco, controle e empresas públicas.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onNavigateToCarreira}
              className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ver Guia de Carreira →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
