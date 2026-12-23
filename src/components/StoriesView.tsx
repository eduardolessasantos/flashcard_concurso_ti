import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  FileText,
  Layers,
  Search,
  Sparkles,
  Smartphone,
  X,
} from 'lucide-react';

interface WebStoryItem {
  slug: string;
  type: 'concurso' | 'blog';
  title: string;
  subtitle: string;
  badge: string;
  category: string;
  url: string;
  targetUrl: string;
  poster: string;
  updatedAt: string;
  slidesCount: number;
}

interface WebStoriesManifest {
  updatedAt: string;
  updatedAtLabel: string;
  total: number;
  concursosCount: number;
  blogCount: number;
  publisherLogo: string;
  stories: WebStoryItem[];
}

interface StoriesViewProps {
  onNavigateHome: () => void;
  onNavigateToConcursos: () => void;
  onNavigateToBlog: () => void;
  onStartFlashcards: () => void;
}

const normalizeText = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

export const StoriesView: React.FC<StoriesViewProps> = ({
  onNavigateHome,
  onNavigateToConcursos,
  onNavigateToBlog,
  onStartFlashcards,
}) => {
  const [manifest, setManifest] = useState<WebStoriesManifest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'concurso' | 'blog'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/data/web-stories.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: WebStoriesManifest) => {
        if (!active) return;
        setManifest(data);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setError('Não foi possível carregar a lista de Web Stories agora.');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredStories = useMemo(() => {
    const list = manifest?.stories || [];
    const q = normalizeText(searchQuery);
    return list.filter((story) => {
      if (filterType !== 'all' && story.type !== filterType) return false;
      if (!q) return true;
      return (
        normalizeText(story.title).includes(q) ||
        normalizeText(story.subtitle).includes(q) ||
        normalizeText(story.badge).includes(q)
      );
    });
  }, [manifest, filterType, searchQuery]);

  const concursosStories = useMemo(
    () => filteredStories.filter((s) => s.type === 'concurso'),
    [filteredStories]
  );

  const blogStories = useMemo(
    () => filteredStories.filter((s) => s.type === 'blog'),
    [filteredStories]
  );

  const renderStoryCard = (story: WebStoryItem) => (
    <a
      key={story.slug}
      href={story.url}
      className="group relative flex flex-col justify-end overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 aspect-[9/16] shadow-xl hover:border-indigo-500/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 transition-all"
    >
      <img
        src={story.poster}
        alt={story.title}
        width={360}
        height={640}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/15" />

      {/* Top indicators */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center gap-1">
        {Array.from({ length: story.slidesCount || 5 }).map((_, idx) => (
          <span
            key={idx}
            className={`h-1 flex-1 rounded-full ${
              idx === 0 ? 'bg-white/90' : 'bg-white/30'
            }`}
          />
        ))}
      </div>

      <div className="relative z-10 p-3.5 sm:p-4 space-y-2">
        <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider">
          <span
            className={`px-2 py-0.5 rounded-full truncate ${
              story.type === 'concurso'
                ? 'bg-emerald-500/90 text-slate-950'
                : 'bg-indigo-600/90 text-white'
            }`}
          >
            {story.badge}
          </span>
          <span className="text-slate-300 whitespace-nowrap shrink-0">
            {story.slidesCount} telas
          </span>
        </div>

        <h3 className="text-xs sm:text-sm font-extrabold text-white leading-snug group-hover:text-indigo-300 transition-colors line-clamp-3">
          {story.title}
        </h3>
        <p className="text-[11px] text-slate-300 leading-relaxed line-clamp-2">
          {story.subtitle}
        </p>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-400 pt-0.5">
          <span>Abrir Web Story</span>
          <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </a>
  );

  return (
    <main className="w-full min-w-0 max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8 text-slate-200">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onNavigateHome}
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para Início</span>
        </button>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-[11px] font-bold uppercase tracking-wider text-indigo-300">
          <Smartphone className="w-3.5 h-3.5 text-sky-400" />
          Formato AMP · Google Web Stories
        </span>
      </div>

      {/* Hero Header */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-2.5 max-w-3xl">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Web Stories de Concursos de TI e Macetes Rápidos
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Resumos visuais em tela cheia (5 telas cada) gerados automaticamente a partir dos{' '}
            <strong className="text-white">concursos abertos de TI</strong> e dos{' '}
            <strong className="text-white">artigos técnicos do blog</strong>. Toque em qualquer
            capa para abrir a experiência AMP nativa em tela cheia.
          </p>
        </div>

        {manifest && (
          <div className="px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 shrink-0">
            <p className="font-bold text-white">{manifest.total} Web Stories publicadas</p>
            <p className="text-slate-400">
              {manifest.concursosCount} editais · {manifest.blogCount} artigos · Atualizado em{' '}
              {manifest.updatedAtLabel}
            </p>
          </div>
        )}
      </header>

      {/* Filters & Search Bar */}
      <section className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 sm:p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFilterType('all')}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              filterType === 'all'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : 'bg-slate-950/70 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            Todas ({manifest?.total ?? 0})
          </button>
          <button
            type="button"
            onClick={() => setFilterType('concurso')}
            className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              filterType === 'concurso'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                : 'bg-slate-950/70 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Concursos Abertos ({manifest?.concursosCount ?? 0})</span>
          </button>
          <button
            type="button"
            onClick={() => setFilterType('blog')}
            className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              filterType === 'blog'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : 'bg-slate-950/70 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Artigos do Blog ({manifest?.blogCount ?? 0})</span>
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filtrar por órgão, banca ou tema..."
            aria-label="Filtrar Web Stories"
            className="w-full min-h-[40px] pl-9 pr-8 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Limpar busca"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </section>

      {/* Content Area */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className="aspect-[9/16] rounded-2xl bg-slate-900 border border-slate-800 animate-pulse"
            />
          ))}
        </div>
      ) : error ? (
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-3">
          <p className="text-sm text-rose-300 font-semibold">{error}</p>
          <a
            href="/stories/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
          >
            Recarregar vitrine
          </a>
        </div>
      ) : filteredStories.length === 0 ? (
        <div className="p-8 rounded-2xl bg-slate-900/70 border border-slate-800 text-center space-y-3">
          <p className="text-sm text-slate-300">
            Nenhuma Web Story encontrada para <strong>&ldquo;{searchQuery}&rdquo;</strong>.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setFilterType('all');
            }}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white cursor-pointer"
          >
            Mostrar todas as Web Stories
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {concursosStories.length > 0 && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-800 pb-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                    Radar Diário em Stories
                  </p>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">
                    Concursos Abertos de TI ({concursosStories.length})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onNavigateToConcursos}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 cursor-pointer"
                >
                  <span>Ver painel completo de editais</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {concursosStories.map(renderStoryCard)}
              </div>
            </section>
          )}

          {blogStories.length > 0 && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-800 pb-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
                    Revisão Relâmpago
                  </p>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">
                    Artigos e Macetes do Blog ({blogStories.length})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onNavigateToBlog}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 cursor-pointer"
                >
                  <span>Ver todos os artigos do blog</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {blogStories.map(renderStoryCard)}
              </div>
            </section>
          )}
        </div>
      )}

      {/* Bottom CTA */}
      <section className="p-6 rounded-2xl bg-gradient-to-r from-indigo-950/80 via-slate-900 to-slate-900 border border-indigo-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-indigo-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Da leitura rápida para a memorização</span>
          </div>
          <h2 className="text-lg font-extrabold text-white">
            Fixe o conteúdo das Web Stories com Flashcards SRS
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
            Combine as revisões visuais de 60 segundos com 20 minutos diários de recordação ativa
            gratuita para FGV, Cebraspe e Cesgranrio.
          </p>
        </div>
        <button
          type="button"
          onClick={onStartFlashcards}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-indigo-600/30 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Layers className="w-4 h-4" />
          <span>Praticar Flashcards Grátis</span>
        </button>
      </section>
    </main>
  );
};
