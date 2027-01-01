import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Shield,
  Database,
  Code2,
  Layers,
  CheckCircle2,
  XCircle,
  Lightbulb,
  BookOpen,
  Keyboard,
  Compass,
  User,
  Calendar,
} from 'lucide-react';
import { CURRENT_YEAR } from '../utils/currentYear';
import {
  BLOG_ARTICLES,
  BLOG_AUTHOR,
  BLOG_CATEGORIES,
  BlogArticle,
  BlogCategoryId,
  formatBlogDateBR,
  getBlogArticleBySlug,
  getCategoryCtaLabels,
  getEffectiveContinueStudying,
} from '../data/blogArticlesData';
import { applyPageSeo, DEFAULT_OG_IMAGE, SITE_ORIGIN } from '../services/seoHead';
import { MercadoLivreShowcase } from './MercadoLivreShowcase';
import { ArticleInstagramCta } from './SocialChannels';

interface BlogViewProps {
  activeSlug: string | null;
  onSelectArticle: (slug: string | null) => void;
  onNavigateToDigitacao: () => void;
  onNavigateToFlashcards: () => void;
}

const SEO_CLUSTER_SLUGS: readonly string[] = [
  'blockchain-concursos-ti-conceitos-aplicacoes',
  'cloud-computing-iaas-paas-saas-modelos-servico',
  'list-vs-set-vs-map-java',
  'mensageria-tipos-de-exchange-filas',
];

const CategoryIcon: React.FC<{ category: BlogCategoryId; className?: string }> = ({
  category,
  className = 'w-6 h-6',
}) => {
  switch (category) {
    case 'estrategia':
      return <Compass className={className} />;
    case 'lgpd':
      return <Shield className={className} />;
    case 'bd':
      return <Database className={className} />;
    case 'code':
      return <Code2 className={className} />;
    case 'itil':
      return <Layers className={className} />;
  }
};

export const BlogView: React.FC<BlogViewProps> = ({
  activeSlug,
  onSelectArticle,
  onNavigateToDigitacao,
  onNavigateToFlashcards,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | BlogCategoryId>('all');
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [showAllComments, setShowAllComments] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);

  const activeArticle: BlogArticle | undefined = activeSlug
    ? getBlogArticleBySlug(activeSlug)
    : undefined;

  useEffect(() => {
    setSelectedOption(null);
    setShowAllComments(true);
    setCopiedLink(false);
    if (activeArticle) {
      const pageTitle =
        activeArticle.seo.title.length <= 40
          ? `${activeArticle.seo.title} | Flash Concurso TI`
          : activeArticle.seo.title;
      applyPageSeo({
        title: pageTitle,
        description: activeArticle.seo.description,
        canonicalUrl: `${SITE_ORIGIN}/blog/${activeArticle.slug}/`,
        type: 'article',
        image: `${SITE_ORIGIN}/assets/blog-covers/${activeArticle.slug}.jpg`,
        imageAlt: activeArticle.imageAlt || activeArticle.title,
      });
    } else {
      applyPageSeo({
        title: 'Blog Flash Concurso TI – Artigos Rápidos e Macetes de TI',
        description:
          'Artigos rápidos para concursos de TI sobre Cloud, Mensageria, Blockchain, LGPD, Banco de Dados, Redes, Java e Python para revisar com flashcards.',
        canonicalUrl: `${SITE_ORIGIN}/blog/`,
        type: 'website',
        image: DEFAULT_OG_IMAGE,
      });
    }
  }, [activeSlug, activeArticle]);

  const handleCopyArticleLink = async (urlToCopy: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(urlToCopy);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = urlToCopy;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  // ==================== ARTICLE PAGE (CLEAN WHITE, NO AD SIDEBAR) ====================
  if (activeArticle) {
    const cat = BLOG_CATEGORIES[activeArticle.category];
    const ctaLabels = getCategoryCtaLabels(activeArticle.category, activeArticle.slug);
    const continueStudyingItems = getEffectiveContinueStudying(activeArticle);
    const relatedArticles = activeArticle.relatedSlugs
      .map((slug) => getBlogArticleBySlug(slug))
      .filter((item): item is BlogArticle => Boolean(item));

    return (
      <div className="min-h-screen bg-white text-slate-900 overflow-x-clip">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8 break-words">
          {/* Breadcrumb / Back to Blog */}
          <div className="space-y-3">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
              <a href="https://flashconcursoti.com.br/" className="font-semibold text-[#1E3A8A] hover:underline">
                Início
              </a>
              <span aria-hidden="true">›</span>
              <a
                href="https://flashconcursoti.com.br/blog/"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectArticle(null);
                }}
                className="font-semibold text-[#1E3A8A] hover:underline"
              >
                Blog de TI
              </a>
              <span aria-hidden="true">›</span>
              <span aria-current="page" className="text-slate-600">{activeArticle.title}</span>
            </nav>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onSelectArticle(null)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#1E3A8A] text-sm font-bold transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Voltar ao Blog</span>
              </button>

              <span className="text-xs font-medium text-slate-500 hidden sm:inline">
                Flash Concurso TI · Artigo de Fixação
              </span>
            </div>
          </div>

          {/* 1. Cabeçalho com categoria, tempo de leitura e nível */}
          <header className="space-y-4 pb-6 border-b border-slate-200">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
              <span
                className="px-3 py-1 rounded-full border"
                style={{
                  backgroundColor: cat.softBg,
                  borderColor: cat.softBorder,
                  color: cat.darkText,
                }}
              >
                {cat.label}
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                {activeArticle.readingTime}
              </span>
              <span
                className={`px-3 py-1 rounded-full border ${
                  activeArticle.level === 'Básico'
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-amber-50 text-amber-800 border-amber-200'
                }`}
              >
                Nível: {activeArticle.level}
              </span>
            </div>

            {/* 2. Título grande em azul escuro #1E3A8A */}
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E3A8A] tracking-tight leading-tight text-balance">
              {activeArticle.title}
            </h1>

            {/* Metadados de Autoria e Curadoria (E-E-A-T) */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-slate-600">
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                <User className="w-3.5 h-3.5 text-[#1E3A8A]" />
                Por {BLOG_AUTHOR.name}
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                Atualizado em {formatBlogDateBR(activeArticle.updatedAt || activeArticle.publishedAt)}
              </span>
            </div>

            {/* Ilustração quadrada padronizada do artigo */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-5 bg-slate-50 border border-slate-200 rounded-xl p-4">
              <img
                src={activeArticle.image}
                alt={activeArticle.imageAlt}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-32 h-32 sm:w-36 sm:h-36 rounded-xl object-cover shrink-0 shadow-sm"
              />
              <div className="space-y-1.5 text-center sm:text-left">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Resumo focado em FGV &amp; Cebraspe
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  {activeArticle.seo.description}
                </p>
              </div>
            </div>
          </header>

          {/* 3. Box de destaque amarelo com o macete */}
          <section
            aria-label="Macete pra fixar"
            className="rounded-xl bg-amber-50 border-2 border-amber-300 p-5 sm:p-6 shadow-sm"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-400/25 text-amber-800 flex items-center justify-center shrink-0">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-amber-900">
                  Macete pra fixar
                </h2>
                <p className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
                  {activeArticle.articleMacete}
                </p>
              </div>
            </div>
          </section>

          {/* 4. Seção "A dúvida da prova" / Introdução */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E3A8A] tracking-tight">
              {activeArticle.introHeading}
            </h2>
            {activeArticle.introParagraphs[0] && (
              <p className="text-base text-slate-700 leading-relaxed">
                {activeArticle.introParagraphs[0]}
              </p>
            )}

            {activeArticle.introCodeBlock && (
              <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-sm mt-3">
                <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 text-xs font-bold text-sky-300 font-mono">
                  {activeArticle.introCodeBlock.title}
                </div>
                <pre className="p-4 overflow-x-auto text-xs sm:text-[13px] leading-relaxed text-slate-100 font-mono">
                  <code>{activeArticle.introCodeBlock.content}</code>
                </pre>
              </div>
            )}

            {activeArticle.introTable && (
              <div className="space-y-3 pt-2">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E3A8A] tracking-tight">
                  {activeArticle.introTable.title}
                </h2>
                <div className="max-w-full overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
                  <table className="w-full text-left border-collapse text-base sm:text-sm">
                    <thead>
                      <tr className="bg-[#1E3A8A] text-white">
                        {activeArticle.introTable.headers.map((header) => (
                          <th
                            key={header}
                            scope="col"
                            className="px-4 py-3.5 font-bold text-xs sm:text-sm whitespace-nowrap"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {activeArticle.introTable.rows.map((row, rowIdx) => (
                        <tr
                          key={rowIdx}
                          className={rowIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}
                        >
                          {row.map((cell, cellIdx) => (
                            <td
                              key={cellIdx}
                              className={`px-4 py-3.5 align-top leading-relaxed ${
                                cellIdx === 0
                                  ? 'font-bold text-[#1E3A8A] whitespace-nowrap'
                                  : 'text-slate-700'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {activeArticle.introTable.macete && (
                  <aside className="rounded-xl bg-amber-50 border-2 border-amber-300 p-4 sm:p-5 shadow-sm">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-amber-900 mb-1">
                      Macete de prova
                    </p>
                    <p className="text-base font-bold text-slate-900 leading-snug">
                      {activeArticle.introTable.macete}
                    </p>
                  </aside>
                )}
              </div>
            )}

            {activeArticle.introParagraphs.slice(1).map((paragraph, idx) => (
              <p key={idx + 1} className="text-base text-slate-700 leading-relaxed">
                {paragraph}
              </p>
            ))}

            {activeArticle.explanationParagraphs && (
              <div className="space-y-4 pt-2">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E3A8A] tracking-tight">
                  Explicação simples e direta
                </h2>
                {activeArticle.explanationParagraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-base text-slate-700 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            )}

            {activeArticle.sections && activeArticle.sections.length > 0 && (
              <div className="space-y-7 pt-2">
                {activeArticle.sections.map((section, sIdx) => (
                  <div key={sIdx} className="space-y-3.5">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E3A8A] tracking-tight">
                      {section.heading}
                    </h2>
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx} className="text-base text-slate-700 leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="space-y-2.5 pt-1">
                        {section.bullets.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-base text-slate-700 leading-relaxed"
                          >
                            {bullet.label && (
                              <strong className="text-[#1E3A8A] font-bold">
                                {bullet.label}:{' '}
                              </strong>
                            )}
                            <span>{bullet.text}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {section.codeBlock && (
                      <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-sm mt-3">
                        <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 text-xs font-bold text-sky-300 font-mono">
                          {section.codeBlock.title}
                        </div>
                        <pre className="p-4 overflow-x-auto text-xs sm:text-[13px] leading-relaxed text-slate-100 font-mono">
                          <code>{section.codeBlock.content}</code>
                        </pre>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* 4.5. Animação explicativa (GIF didático) */}
          {activeArticle.animatedGif && (
            <section className="space-y-3" aria-label={activeArticle.animatedGif.title}>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E3A8A] tracking-tight">
                {activeArticle.animatedGif.title}
              </h2>
              <figure className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 sm:p-3.5 shadow-sm space-y-2.5">
                <div className="overflow-hidden rounded-lg bg-white border border-slate-200/80">
                  <img
                    src={activeArticle.animatedGif.src}
                    alt={activeArticle.animatedGif.alt}
                    width={activeArticle.animatedGif.width}
                    height={activeArticle.animatedGif.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto block"
                  />
                </div>
                <figcaption className="px-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {activeArticle.animatedGif.caption}
                </figcaption>
              </figure>
            </section>
          )}

          {/* CTA intermediário mobile: Treinar digitando no meio do artigo */}
          <section
            aria-label="Praticar na digitação"
            className="sm:hidden rounded-xl bg-emerald-50 border border-emerald-300 p-4 space-y-3"
          >
            <p className="text-base font-bold text-emerald-950 leading-snug">
              {ctaLabels.mobileHeadline}
            </p>
            <a
              href="https://flashconcursoti.com.br/digitacao"
              onClick={(e) => {
                e.preventDefault();
                onNavigateToDigitacao();
              }}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-emerald-700 text-white font-extrabold text-base transition-colors shadow-sm inline-flex items-center justify-center gap-2"
            >
              <Keyboard className="w-4 h-4 shrink-0" />
              <span>{ctaLabels.mobileCta}</span>
            </a>
          </section>

          {/* 5. Tabela comparativa visual com zebrado */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E3A8A] tracking-tight">
              {activeArticle.tableTitle}
            </h2>

            <div className="max-w-full overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
              <table className="w-full text-left border-collapse text-base sm:text-sm">
                <thead>
                  <tr className="bg-[#1E3A8A] text-white">
                    {activeArticle.tableHeaders.map((header) => (
                      <th
                        key={header}
                        scope="col"
                        className="px-4 py-3.5 font-bold text-xs sm:text-sm whitespace-nowrap"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {activeArticle.tableRows.map((row, rowIdx) => (
                    <tr
                      key={rowIdx}
                      className={rowIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}
                    >
                      {row.map((cell, cellIdx) => (
                        <td
                          key={cellIdx}
                          className={`px-4 py-3.5 align-top leading-relaxed ${
                            cellIdx === 0
                              ? 'font-bold text-[#1E3A8A] whitespace-nowrap'
                              : 'text-slate-700'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 6. Seção "Questão Comentada" (A, B, C, D) */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E3A8A] tracking-tight">
                Questão Comentada
              </h2>
              <span className="text-xs font-semibold text-slate-500">
                {activeArticle.questionBancaStyle}
              </span>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 sm:p-6 space-y-5">
              <p className="text-base text-slate-900 leading-relaxed font-medium">
                {activeArticle.questionStatement}
              </p>

              {/* Botões interativos de escolha A, B, C, D */}
              <div className="space-y-2.5">
                {activeArticle.questionOptions.map((opt) => {
                  const isSelected = selectedOption === opt.letra;
                  const showResult = Boolean(selectedOption) || showAllComments;

                  let containerClasses =
                    'bg-white border-slate-200 hover:border-blue-300';
                  if (showResult && opt.correta) {
                    containerClasses = 'bg-emerald-50/80 border-emerald-400';
                  } else if (isSelected && !opt.correta) {
                    containerClasses = 'bg-rose-50/80 border-rose-400';
                  }

                  return (
                    <div
                      key={opt.letra}
                      className={`rounded-xl border p-4 transition-colors ${containerClasses}`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedOption(opt.letra)}
                        className="w-full min-h-[44px] text-left flex items-start gap-3 cursor-pointer"
                      >
                        <span
                          className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5 ${
                            showResult && opt.correta
                              ? 'bg-emerald-600 text-white'
                              : isSelected && !opt.correta
                                ? 'bg-rose-600 text-white'
                                : 'bg-slate-100 text-[#1E3A8A]'
                          }`}
                        >
                          {opt.letra}
                        </span>
                        <span className="text-base text-slate-800 leading-relaxed font-medium">
                          {opt.texto}
                        </span>
                      </button>

                      {showResult && (
                        <div className="mt-3 pt-3 border-t border-slate-200/80 flex items-start gap-2 text-base sm:text-sm leading-relaxed">
                          {opt.correta ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                          ) : (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-1" />
                          )}
                          <p
                            className={
                              opt.correta
                                ? 'text-emerald-900 font-medium'
                                : 'text-slate-700'
                            }
                          >
                            {opt.explicacao}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowAllComments((prev) => !prev)}
                  className="min-h-[44px] px-2 inline-flex items-center text-sm font-bold text-[#1E3A8A] hover:underline cursor-pointer"
                >
                  {showAllComments
                    ? 'Ocultar comentários para testar sem spoiler'
                    : 'Mostrar gabarito e comentários de todas as alternativas'}
                </button>
              </div>
            </div>
          </section>

          {/* 7. Conclusão + Box final verde com CTA para Digitação */}
          <section className="rounded-xl bg-emerald-50 border-2 border-emerald-300 p-5 sm:p-7 space-y-4">
            <div className="space-y-2">
              <h2 className="text-lg sm:text-xl font-extrabold text-emerald-950">
                Fixe na memória antes da prova
              </h2>
              <p className="text-base text-emerald-900 leading-relaxed">
                {activeArticle.conclusionText}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={onNavigateToDigitacao}
                className="min-h-[48px] px-6 py-3 rounded-xl bg-[#16A34A] hover:bg-emerald-700 text-white font-extrabold text-sm sm:text-base transition-colors shadow-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Keyboard className="w-4 h-4" />
                <span>{ctaLabels.bottomPrimaryCta}</span>
              </button>
              <button
                type="button"
                onClick={onNavigateToFlashcards}
                className="min-h-[48px] px-5 py-3 rounded-xl bg-white hover:bg-emerald-100/60 text-emerald-900 border border-emerald-300 font-bold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>{ctaLabels.bottomSecondaryCta}</span>
              </button>
            </div>
          </section>

          {/* 7.5. Sobre o Autor (Sinal Editorial E-E-A-T) */}
          <section
            aria-label="Sobre o autor"
            className="rounded-xl bg-slate-50 border border-slate-200 p-5 flex flex-col sm:flex-row items-start gap-4"
          >
            <div className="w-11 h-11 rounded-xl bg-[#1E3A8A] text-white font-extrabold text-sm flex items-center justify-center shrink-0">
              EL
            </div>
            <div className="space-y-1">
              <p className="text-sm font-extrabold text-[#1E3A8A]">
                {BLOG_AUTHOR.name}
              </p>
              <p className="text-xs font-semibold text-slate-500">
                {BLOG_AUTHOR.role}
              </p>
              <p className="text-base sm:text-sm text-slate-700 leading-relaxed pt-0.5">
                {BLOG_AUTHOR.bio}
              </p>
            </div>
          </section>

          {/* 8. Seção "Artigos relacionados" com 3 mini-cards */}
          <section className="pt-4 border-t border-slate-200 space-y-4">
            <h2 className="text-xl font-extrabold text-[#1E3A8A] tracking-tight">
              Artigos relacionados
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedArticles.map((rel) => {
                const relCat = BLOG_CATEGORIES[rel.category];
                return (
                  <a
                    key={rel.slug}
                    href={`/blog/${rel.slug}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectArticle(rel.slug);
                    }}
                    className="text-left group rounded-xl bg-white border border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-md p-4 transition-all flex flex-col justify-between gap-3 cursor-pointer"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={rel.image}
                          alt={rel.imageAlt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-lg object-cover shrink-0"
                        />
                        <span
                          className="text-[11px] font-bold leading-tight"
                          style={{ color: relCat.darkText }}
                        >
                          {relCat.label}
                        </span>
                      </div>
                      <h3 className="text-sm font-extrabold text-[#1E3A8A] group-hover:text-blue-700 leading-snug">
                        {rel.title}
                      </h3>
                    </div>

                    <span className="text-xs font-bold text-slate-600 group-hover:text-[#1E3A8A] inline-flex items-center gap-1">
                      Ler artigo <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </a>
                );
              })}
            </div>
          </section>

          {/* Caixa de compartilhamento no final do artigo */}
          {(() => {
            const currentUrl =
              typeof window !== 'undefined'
                ? window.location.href
                : `https://flashconcursoti.com.br/blog/${activeArticle.slug}/`;
            const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
              `${activeArticle.title} ${currentUrl}`
            )}`;
            return (
              <section
                aria-label="Compartilhar artigo"
                className="rounded-xl bg-slate-50 border border-slate-200 p-5 sm:p-6 space-y-4 text-center"
              >
                <p className="text-base sm:text-lg font-extrabold text-[#1E3A8A]">
                  Gostou? Manda pra quem está estudando com você
                </p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto min-h-[48px] px-5 sm:px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-base sm:text-sm transition-colors shadow-sm inline-flex items-center justify-center gap-2 text-center"
                  >
                    📤 Compartilhar no WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyArticleLink(currentUrl)}
                    className="w-full sm:w-auto min-h-[48px] px-5 sm:px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-base sm:text-sm transition-colors shadow-sm inline-flex items-center justify-center gap-2 text-center cursor-pointer"
                  >
                    {copiedLink ? 'Link copiado!' : '🔗 Copiar link'}
                  </button>
                </div>
              </section>
            );
          })()}
          {/* Seção "Próximo passo" do cluster de SEO nos 4 artigos principais */}
          {SEO_CLUSTER_SLUGS.includes(activeArticle.slug) && (
            <section className="pt-4 border-t border-slate-200 space-y-4" aria-labelledby="proximo-passo">
              <h2
                id="proximo-passo"
                className="text-xl font-extrabold text-[#1E3A8A] tracking-tight"
              >
                Próximo passo
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {SEO_CLUSTER_SLUGS.filter((slug) => slug !== activeArticle.slug)
                  .map((slug) => getBlogArticleBySlug(slug))
                  .filter((a): a is BlogArticle => Boolean(a))
                  .map((nextArticle) => {
                    const nextCat = BLOG_CATEGORIES[nextArticle.category];
                    return (
                      <a
                        key={nextArticle.slug}
                        href={`/blog/${nextArticle.slug}/`}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectArticle(nextArticle.slug);
                        }}
                        className="text-left group rounded-xl bg-white border border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-md p-4 transition-all flex flex-col justify-between gap-3 cursor-pointer"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={nextArticle.image}
                              alt={nextArticle.imageAlt}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="w-12 h-12 rounded-lg object-cover shrink-0"
                            />
                            <span
                              className="text-[11px] font-bold leading-tight"
                              style={{ color: nextCat.darkText }}
                            >
                              {nextCat.label}
                            </span>
                          </div>
                          <h3 className="text-sm font-extrabold text-[#1E3A8A] group-hover:text-blue-700 leading-snug">
                            {nextArticle.title}
                          </h3>
                        </div>

                        <span className="text-xs font-bold text-slate-600 group-hover:text-[#1E3A8A] inline-flex items-center gap-1">
                          Ler artigo <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </a>
                    );
                  })}
              </div>
            </section>
          )}

          {/* Perguntas frequentes curtas (conteúdo visível) */}
          {activeArticle.faqs && activeArticle.faqs.length > 0 && (
            <section className="pt-4 border-t border-slate-200 space-y-4" aria-labelledby="perguntas-frequentes">
              <h2
                id="perguntas-frequentes"
                className="text-xl font-extrabold text-[#1E3A8A] tracking-tight"
              >
                Perguntas frequentes
              </h2>
              <div className="space-y-3">
                {activeArticle.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5"
                  >
                    <h3 className="text-base font-bold text-[#1E3A8A] leading-snug">
                      {faq.question}
                    </h3>
                    <p className="text-base sm:text-sm text-slate-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Seção "Continue estudando" com links internos descritivos */}
          {continueStudyingItems.length > 0 && (
            <section className="pt-4 border-t border-slate-200 space-y-4" aria-labelledby="continue-estudando">
              <h2
                id="continue-estudando"
                className="text-xl font-extrabold text-[#1E3A8A] tracking-tight"
              >
                Continue estudando
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {continueStudyingItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      if (item.slug) {
                        e.preventDefault();
                        onSelectArticle(item.slug);
                      }
                    }}
                    className="text-left group rounded-xl bg-white border border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-md p-4 transition-all flex flex-col justify-between gap-3 cursor-pointer"
                  >
                    <div className="space-y-1.5">
                      <h3 className="text-sm font-extrabold text-[#1E3A8A] group-hover:text-blue-700 leading-snug">
                        {item.label}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-slate-600 group-hover:text-[#1E3A8A] inline-flex items-center gap-1">
                      Estudar tema <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* CTA editorial discreto para o Instagram oficial */}
          <ArticleInstagramCta />
        </article>
      </div>
    );
  }

  // ==================== CENTRAL BLOG PAGE (LIGHT WHITE + MERCADO LIVRE SHOWCASE) ====================
  const filteredArticles =
    selectedCategory === 'all'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((article) => article.category === selectedCategory);

  const categoryList: BlogCategoryId[] = ['estrategia', 'lgpd', 'bd', 'code', 'itil'];

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-clip">
      {/* Topo do Blog */}
      <section className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-200/80 py-10 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-3">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
            <a href="https://flashconcursoti.com.br/" className="font-semibold text-[#1E3A8A] hover:underline">
              Início
            </a>
            <span aria-hidden="true">›</span>
            <span aria-current="page" className="text-slate-600">Blog de TI</span>
          </nav>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1E3A8A] tracking-tight text-balance">
            Blog Flash Concurso TI
          </h1>
          <p className="text-base sm:text-xl text-slate-600 max-w-2xl">
            Artigos rápidos pra fixar antes da prova
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-sm font-bold">
            <a href="https://flashconcursoti.com.br/concursos-abertos/" className="text-[#1E3A8A] hover:underline">
              Concursos de TI abertos e previstos em {CURRENT_YEAR} →
            </a>
            <a href="https://flashconcursoti.com.br/guias/" className="text-[#1E3A8A] hover:underline">
              Cadernos teóricos de LGPD, ISO 27002 e ITIL 4 →
            </a>
            <a href="https://flashconcursoti.com.br/analise-provas/" className="text-[#1E3A8A] hover:underline">
              Análise de provas FGV e Cebraspe →
            </a>
          </div>
        </div>
      </section>

      {/* Filtros por Categoria + Grade Responsiva */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {/* 4 Filtros coloridos + Todos */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div
            role="group"
            aria-label="Filtrar artigos por categoria"
            className="flex flex-wrap items-center gap-2.5"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              aria-pressed={selectedCategory === 'all'}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold border transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'bg-[#1E3A8A] text-white border-[#1E3A8A] shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Todos os artigos
            </button>

            {categoryList.map((catId) => {
              const cat = BLOG_CATEGORIES[catId];
              const isActive = selectedCategory === catId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() =>
                    setSelectedCategory((prev) => (prev === cat.id ? 'all' : cat.id))
                  }
                  aria-pressed={isActive}
                  style={
                    isActive
                      ? {
                          backgroundColor: cat.color,
                          borderColor: cat.color,
                          color: '#FFFFFF',
                        }
                      : undefined
                  }
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold border transition-all cursor-pointer inline-flex items-center gap-2 whitespace-nowrap ${
                    isActive
                      ? 'shadow-sm'
                      : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: isActive ? '#FFFFFF' : cat.color }}
                    aria-hidden="true"
                  />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          <p className="text-sm font-medium text-slate-500" aria-live="polite">
            Exibindo {filteredArticles.length}{' '}
            {filteredArticles.length === 1 ? 'artigo' : 'artigos'}
          </p>
        </div>

        {/* Grade de Cards: 3 colunas desktop, 1 mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article, idx) => {
            const cat = BLOG_CATEGORIES[article.category];
            return (
              <article
                key={article.slug}
                className="group bg-white border border-slate-200 hover:border-slate-300 rounded-[16px] shadow-[0_4px_20px_-2px_rgba(15,23,42,0.06)] hover:shadow-[0_14px_30px_-6px_rgba(15,23,42,0.12)] transition-all duration-200 hover:-translate-y-0.5 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-4">
                  {/* Capa 1:1 padronizada + badges no topo */}
                  <div className="relative overflow-hidden rounded-xl bg-[#1E3A8A] aspect-square max-h-56 w-full">
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Ícone grande da categoria + Badges */}
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className="w-12 h-12 rounded-xl border flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: cat.softBg,
                        borderColor: cat.softBorder,
                        color: cat.color,
                      }}
                      aria-hidden="true"
                    >
                      <CategoryIcon category={article.category} className="w-6 h-6" />
                    </div>

                    <div className="flex flex-wrap justify-end gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                        {article.readingTime}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${
                          article.level === 'Básico'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : 'bg-amber-50 text-amber-800 border-amber-200'
                        }`}
                      >
                        {article.level}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <p
                      className="text-xs font-bold"
                      style={{ color: cat.darkText }}
                    >
                      {cat.label}
                    </p>
                    <h2 className="text-lg font-extrabold text-[#1E3A8A] leading-snug tracking-tight">
                      {article.title}
                    </h2>
                  </div>
                </div>

                <div className="space-y-3 pt-1">
                  <p
                    className="px-3 py-2.5 rounded-xl border text-xs sm:text-sm text-slate-800 truncate"
                    style={{
                      backgroundColor: cat.softBg,
                      borderColor: cat.softBorder,
                    }}
                    title={`Macete: ${article.cardMacete}`}
                  >
                    <strong style={{ color: cat.darkText }}>Macete:</strong>{' '}
                    {article.cardMacete}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectArticle(article.slug)}
                    style={{ backgroundColor: cat.color }}
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-xl text-white font-bold text-sm transition-all hover:brightness-95 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Ler + Treinar →</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Vitrine Mercado Livre centralizada na página principal do Blog */}
        <MercadoLivreShowcase variant="blog-light" />
      </section>
    </div>
  );
};
