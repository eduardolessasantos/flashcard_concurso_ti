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
} from 'lucide-react';
import { Topico } from '../types';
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

const STATUS_OPTIONS: Array<'TODOS' | ConcursoStatus> = [
  'TODOS',
  'Inscrições Abertas',
  'Edital Publicado',
  'Edital Iminente',
  'Autorizado',
  'Previsto',
];

export const ConcursosAbertosView: React.FC<ConcursosAbertosViewProps> = ({
  onSelectTopicForStudy,
  onNavigateHome,
  onSelectBlogArticle,
}) => {
  const [feed, setFeed] = useState<ConcursosFeedPayload>(FALLBACK_CONCURSOS_FEED);
  const [filterBanca, setFilterBanca] = useState<string>('TODAS');
  const [filterStatus, setFilterStatus] = useState<'TODOS' | ConcursoStatus>('TODOS');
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

  const bancaOptions = useMemo(() => {
    const preferredOrder = ['FGV', 'Cebraspe', 'Cesgranrio'];
    const seen = new Map<string, string>();
    for (const item of feed.concursos) {
      const label = (item.banca || '').trim();
      if (!label) continue;
      const key = label.toLowerCase();
      if (!seen.has(key)) seen.set(key, label);
    }
    const ordered: string[] = ['TODAS'];
    for (const pref of preferredOrder) {
      const key = pref.toLowerCase();
      if (seen.has(key)) {
        ordered.push(seen.get(key)!);
        seen.delete(key);
      }
    }
    const others = [...seen.values()].sort((a, b) => a.localeCompare(b, 'pt-BR'));
    return [...ordered, ...others];
  }, [feed.concursos]);

  useEffect(() => {
    if (filterBanca !== 'TODAS' && !bancaOptions.includes(filterBanca)) {
      setFilterBanca('TODAS');
    }
  }, [bancaOptions, filterBanca]);

  const filteredConcursos = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return feed.concursos.filter((item) => {
      const matchesBanca =
        filterBanca === 'TODAS' || item.banca.toLowerCase().includes(filterBanca.toLowerCase());
      const matchesStatus = filterStatus === 'TODOS' || item.status === filterStatus;
      const matchesSearch =
        !q ||
        item.orgao.toLowerCase().includes(q) ||
        item.cargo.toLowerCase().includes(q) ||
        item.uf.toLowerCase().includes(q) ||
        item.resumoEditorial.toLowerCase().includes(q) ||
        item.materiasDestaque.some((m) => m.toLowerCase().includes(q));
      return matchesBanca && matchesStatus && matchesSearch;
    });
  }, [feed.concursos, filterBanca, filterStatus, searchTerm]);

  const yearLabel = feed.updatedAt ? feed.updatedAt.slice(0, 4) : '2026';

  return (
    <div className="w-full min-w-0 max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-12 space-y-6 sm:space-y-8 animate-in fade-in duration-300 overflow-x-clip">
      {/* Top Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <button
          onClick={onNavigateHome}
          className="min-h-[44px] flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 px-4 py-2 rounded-xl transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>Voltar para Início</span>
        </button>

        <span className="inline-flex items-center gap-2 text-xs sm:text-sm text-emerald-300 font-semibold bg-emerald-500/10 px-3.5 py-2 rounded-full border border-emerald-500/25 max-w-full">
          <Calendar className="w-4 h-4 shrink-0" />
          <span className="truncate">Atualizado em {feed.updatedAtLabel}</span>
        </span>
      </div>

      {/* Header & Panorama Editorial */}
      <header className="space-y-4 min-w-0">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs font-semibold max-w-full">
          <Briefcase className="w-4 h-4 shrink-0" />
          <span>Radar Diário de Concursos Públicos de TI</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight break-words">
          Concursos de TI {yearLabel}: Editais Abertos e Previstos
        </h1>

        <div className="text-sm sm:text-base text-slate-300 leading-relaxed bg-slate-900/70 p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-800 space-y-3 break-words">
          <p>
            Confira os principais concursos de Tecnologia da Informação com inscrições abertas, edital publicado ou previstos em {yearLabel}. Para cada seleção monitorada, reunimos banca, remuneração, vagas e prazos quando disponíveis, além de matérias prioritárias e trilhas de estudo com flashcards SRS e artigos técnicos.
          </p>
          {feed.panoramaEditorial.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
          <p className="text-xs sm:text-sm text-slate-400 pt-2 border-t border-slate-800/80">
            {feed.fonteResumo}
          </p>
        </div>
      </header>

      {/* Filter and Search Bar */}
      <div className="w-full min-w-0 space-y-3 bg-slate-900/80 p-3.5 sm:p-4 rounded-2xl border border-slate-800">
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
                {banca}
              </button>
            ))}
          </div>
        </div>

        <div className="w-full min-w-0 flex items-center gap-1.5 overflow-x-auto pt-2 pb-1 border-t border-slate-800/70">
          {STATUS_OPTIONS.map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`shrink-0 min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                filterStatus === status
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-950/80 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {status === 'TODOS' ? 'Todas as situações' : status}
            </button>
          ))}
        </div>
      </div>

      {/* Cards de Concursos */}
      {filteredConcursos.length === 0 ? (
        <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-slate-900/60 border border-slate-800 text-center space-y-3">
          <p className="text-base text-slate-300">
            Nenhum concurso encontrado para esse filtro no momento.
          </p>
          <button
            onClick={() => {
              setFilterBanca('TODAS');
              setFilterStatus('TODOS');
              setSearchTerm('');
            }}
            className="min-h-[44px] px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-bold cursor-pointer"
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 min-w-0">
          {filteredConcursos.map((concurso) => (
            <article
              key={concurso.id}
              className="w-full min-w-0 p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 transition-all flex flex-col justify-between space-y-5 shadow-lg overflow-hidden"
            >
              <div className="space-y-4 min-w-0">
                <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-2.5 sm:gap-3">
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider">
                      <span className="break-words">{concurso.banca}</span>
                      <span className="text-slate-600">•</span>
                      <span className="inline-flex items-center gap-1 text-slate-300 font-sans normal-case font-semibold">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        {concurso.uf}
                      </span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-white leading-snug break-words">
                      {concurso.orgao}
                    </h2>
                    <p className="text-sm text-slate-300 font-medium break-words">{concurso.cargo}</p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold border shrink-0 whitespace-nowrap ${getStatusBadgeStyle(
                      concurso.status
                    )}`}
                  >
                    {concurso.status}
                  </span>
                </div>

                <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-950/70 border border-slate-800/80 space-y-2.5 text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <span className="text-slate-400 flex items-center gap-1.5 shrink-0">
                      <DollarSign className="w-4 h-4 text-emerald-400 shrink-0" />
                      Remuneração:
                    </span>
                    <span className="font-bold text-emerald-400 text-right break-words min-w-0">
                      {concurso.salario}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <span className="text-slate-400 flex items-center gap-1.5 shrink-0">
                      <Building2 className="w-4 h-4 text-slate-500 shrink-0" />
                      Vagas:
                    </span>
                    <span className="font-medium text-slate-200 text-right break-words min-w-0">
                      {concurso.vagas}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <span className="text-slate-400 flex items-center gap-1.5 shrink-0">
                      <Calendar className="w-4 h-4 text-indigo-400 shrink-0" />
                      Prazo:
                    </span>
                    <span className="font-medium text-slate-300 text-right break-words min-w-0">
                      {concurso.prazoInscricao}
                    </span>
                  </div>
                </div>

                {/* Análise editorial autoral */}
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed break-words">
                  {concurso.resumoEditorial}
                </p>

                {/* Matérias em destaque */}
                <div className="space-y-2">
                  <span className="text-xs text-slate-400 font-semibold uppercase tracking-wide">
                    Disciplinas prioritárias no edital:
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

                {/* Artigos relacionados do Blog */}
                {concurso.artigosRelacionados && concurso.artigosRelacionados.length > 0 && (
                  <div className="pt-3 border-t border-slate-800/70 space-y-2 min-w-0">
                    <span className="text-xs text-slate-400 font-semibold flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      Artigos em 5 min para este edital:
                    </span>
                    <div className="flex flex-col gap-1.5 min-w-0">
                      {concurso.artigosRelacionados.map((slug) => {
                        const title = blogTitleMap.get(slug);
                        if (!title) return null;
                        return (
                          <a
                            key={slug}
                            href={`/blog/${slug}/`}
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

              {/* Bottom Actions */}
              <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 min-w-0">
                <a
                  href={concurso.linkEdital}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="min-h-[44px] min-w-0 inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white underline underline-offset-2 transition-colors break-words"
                >
                  <span className="break-words">Fonte: {concurso.fonteNome}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>

                <button
                  onClick={() => onSelectTopicForStudy(concurso.topicoRecomendado)}
                  className="min-h-[44px] w-full sm:w-auto shrink-0 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-md shadow-indigo-600/20 cursor-pointer"
                >
                  <GraduationCap className="w-4 h-4 shrink-0" />
                  <span>Estudar com Flashcards</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Orientação editorial de ciclo de estudos */}
      <section className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-slate-900/70 border border-slate-800 space-y-3 text-sm text-slate-300 leading-relaxed break-words">
        <h2 className="text-lg sm:text-xl font-bold text-white">
          Como usar este radar no seu ciclo de estudos de TI
        </h2>
        <p>
          Mais produtivo do que alternar entre dezenas de editais é consolidar o núcleo duro de TI que se repete na maioria das provas (Engenharia de Software, Bancos de Dados, Segurança da Informação, Redes e Governança). Combine a leitura do edital oficial com revisões diárias de 20 a 30 minutos nos flashcards com repetição espaçada.
        </p>
        <p className="text-xs text-slate-400">
          Aviso editorial: os dados exibidos servem como referência de acompanhamento e orientação de estudos. Consulte sempre o edital oficial e eventuais retificações diretamente no portal da banca organizadora.
        </p>
      </section>
    </div>
  );
};
