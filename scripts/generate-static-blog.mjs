import fs from 'node:fs';
import path from 'node:path';
import { transform } from 'esbuild';
import {
  SOCIAL_SAME_AS_URLS,
  renderArticleInstagramCtaCss,
  renderArticleInstagramCtaHtml,
  renderCustomFooterSocialCss,
  renderCustomFooterSocialHtml,
} from './lib/social-channels.mjs';
import { CURRENT_YEAR_BR } from './lib/current-year.mjs';

const ROOT = process.cwd();
const DATA_PATH = path.join(ROOT, 'src/data/blogArticlesData.ts');
const PUBLIC_DIR = path.join(ROOT, 'public');
const BLOG_DIR = path.join(PUBLIC_DIR, 'blog');
const COVERS_DIR = path.join(PUBLIC_DIR, 'assets', 'blog-covers');
function getTodayBrazilIso() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

const TODAY = getTodayBrazilIso();

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parseMinutesToISO(readingTime) {
  const m = String(readingTime || '').match(/(\d+)/);
  return `PT${m ? m[1] : '5'}M`;
}

function getCategoryIconSvg(categoryId) {
  switch (categoryId) {
    case 'estrategia':
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>`;
    case 'lgpd':
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>`;
    case 'bd':
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>`;
    case 'code':
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`;
    case 'itil':
    default:
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>`;
  }
}

async function loadBlogModule() {
  const rawTs = fs.readFileSync(DATA_PATH, 'utf8');
  const cleanedTs = rawTs.replace(
    /^import\s+([A-Za-z0-9_$]+)\s+from\s+['"]([^'"]+\.(?:jpg|jpeg|png|webp|svg))['"];\s*$/gm,
    'const $1 = "$2";'
  );
  const { code } = await transform(cleanedTs, {
    loader: 'ts',
    format: 'esm',
    target: 'es2022',
  });
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code, 'utf8').toString('base64')}`;
  return import(dataUrl);
}

function resolvePublicCoverPath(article) {
  if (!article.image || typeof article.image !== 'string') return null;
  const sourcePath = path.resolve(path.dirname(DATA_PATH), article.image);
  if (!fs.existsSync(sourcePath)) return null;
  const ext = path.extname(sourcePath) || '.jpg';
  const fileName = `${article.slug}${ext}`;
  fs.mkdirSync(COVERS_DIR, { recursive: true });
  fs.copyFileSync(sourcePath, path.join(COVERS_DIR, fileName));
  return `/assets/blog-covers/${fileName}`;
}

function toIso8601DateTime(dateStr) {
  const clean = String(dateStr || TODAY).trim();
  if (/^\d{4}-\d{2}-\d{2}T/.test(clean)) return clean;
  if (/^\d{4}-\d{2}-\d{2}$/.test(clean)) return `${clean}T09:00:00-03:00`;
  return `${TODAY}T09:00:00-03:00`;
}

function renderArticleHtml(
  article,
  allArticlesMap,
  categories,
  author,
  formatBlogDateBR,
  coverPublicPath,
  getEffectiveContinueStudying,
  getCategoryCtaLabels
) {
  const cat = categories[article.category];
  const ctaLabels = getCategoryCtaLabels(article.category, article.slug);
  const continueStudyingItems = getEffectiveContinueStudying(article);
  const publishedRaw = article.publishedAt || '2026-12-01';
  const updatedRaw = article.updatedAt || '2026-12-04';
  const publishedIso = toIso8601DateTime(publishedRaw);
  const updatedIso = toIso8601DateTime(updatedRaw);
  const formattedUpdated = formatBlogDateBR(updatedRaw);
  const canonicalUrl = `https://flashconcursoti.com.br/blog/${article.slug}/`;
  const coverAbsoluteUrl = coverPublicPath
    ? `https://flashconcursoti.com.br${coverPublicPath}`
    : 'https://flashconcursoti.com.br/og-image.png';
  const levelBadgeClass = article.level === 'Básico' ? 'meta-level-basico' : 'meta-level-intermediario';

  const ldJson = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.seo.description,
    image: [coverAbsoluteUrl],
    inLanguage: 'pt-BR',
    articleSection: cat.label,
    timeRequired: parseMinutesToISO(article.readingTime),
    educationalLevel: article.level,
    datePublished: publishedIso,
    dateModified: updatedIso,
    keywords: article.seo.keywords.join(', '),
    url: canonicalUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    author: {
      '@type': 'Person',
      name: author.name,
      jobTitle: author.role,
      url: 'https://flashconcursoti.com.br/sobre/',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Flash Concurso TI',
      url: 'https://flashconcursoti.com.br/',
      sameAs: SOCIAL_SAME_AS_URLS,
      logo: {
        '@type': 'ImageObject',
        url: 'https://flashconcursoti.com.br/favicon.png',
        width: 256,
        height: 256,
      },
    },
  };

  const breadcrumbLdJson = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Início',
        item: 'https://flashconcursoti.com.br/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog de TI',
        item: 'https://flashconcursoti.com.br/blog/',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: canonicalUrl,
      },
    ],
  };

  const coverFigureHtml = coverPublicPath
    ? `\n      <figure class="article-cover">\n        <img src="${escapeHtml(coverPublicPath)}" alt="${escapeHtml(article.imageAlt || article.title)}" width="1280" height="720" loading="eager" decoding="async" />\n      </figure>\n`
    : '';

  const firstIntroParagraphHtml = (article.introParagraphs || [])[0]
    ? `        <p>${escapeHtml(article.introParagraphs[0])}</p>`
    : '';

  const remainingIntroParagraphsHtml = (article.introParagraphs || [])
    .slice(1)
    .map((p) => `        <p>${escapeHtml(p)}</p>`)
    .join('\n');

  const introCodeBlockHtml = article.introCodeBlock
    ? `\n      <section aria-label="${escapeHtml(article.introCodeBlock.title)}">
        <div class="code-diagram">
          <div class="code-diagram-title">${escapeHtml(article.introCodeBlock.title)}</div>
          <pre><code>${escapeHtml(article.introCodeBlock.content)}</code></pre>
        </div>
      </section>`
    : '';

  const introTableHtml = article.introTable
    ? `\n      <section aria-labelledby="resumo-rapido-tabela">
        <h2 id="resumo-rapido-tabela">${escapeHtml(article.introTable.title)}</h2>
        <div class="table-container">
          <table>
            <thead>
              <tr>
${article.introTable.headers.map((h) => `                <th>${escapeHtml(h)}</th>`).join('\n')}
              </tr>
            </thead>
            <tbody>
${article.introTable.rows
  .map(
    (row) =>
      `              <tr>\n${row
        .map((cell, ci) =>
          ci === 0
            ? `                <td class="col-structure">${escapeHtml(cell)}</td>`
            : `                <td>${escapeHtml(cell)}</td>`
        )
        .join('\n')}\n              </tr>`
  )
  .join('\n')}
            </tbody>
          </table>
        </div>${
          article.introTable.macete
            ? `\n        <aside class="macete-box" aria-label="Macete de prova">\n          <span class="macete-label">Macete de prova</span>\n          <p class="macete-text">${escapeHtml(article.introTable.macete)}</p>\n        </aside>`
            : ''
        }
      </section>`
    : '';

  const remainingIntroSectionHtml = remainingIntroParagraphsHtml
    ? `\n      <section class="content-block" aria-label="Contexto adicional">\n${remainingIntroParagraphsHtml}\n      </section>`
    : '';

  const explanationHtml =
    article.explanationParagraphs && article.explanationParagraphs.length > 0
      ? `\n      <section class="content-block" aria-label="Explicação direta">\n${article.explanationParagraphs
          .map((p) => `        <p>${escapeHtml(p)}</p>`)
          .join('\n')}\n      </section>\n`
      : '';

  const sectionsHtml = (article.sections || [])
    .map((sec, idx) => {
      const secId = `secao-${idx + 1}`;
      const paragraphs = (sec.paragraphs || [])
        .map((p) => `        <p>${escapeHtml(p)}</p>`)
        .join('\n');
      const bullets =
        sec.bullets && sec.bullets.length > 0
          ? `\n        <ul class="detail-list">\n${sec.bullets
              .map(
                (b) =>
                  `          <li>${
                    b.label ? `<strong>${escapeHtml(b.label)}:</strong> ` : ''
                  }${escapeHtml(b.text)}</li>`
              )
              .join('\n')}\n        </ul>`
          : '';
      const codeBlock = sec.codeBlock
        ? `\n        <div class="code-diagram">
          <div class="code-diagram-title">${escapeHtml(sec.codeBlock.title)}</div>
          <pre><code>${escapeHtml(sec.codeBlock.content)}</code></pre>
        </div>`
        : '';
      return `      <section aria-labelledby="${secId}">
        <h2 id="${secId}">${escapeHtml(sec.heading)}</h2>
${paragraphs}${bullets}${codeBlock}
      </section>`;
    })
    .join('\n\n');

  const animatedGifHtml = article.animatedGif
    ? `\n      <section aria-labelledby="animacao-didatica">
        <h2 id="animacao-didatica">${escapeHtml(article.animatedGif.title)}</h2>
        <figure class="gif-figure">
          <div class="gif-frame">
            <img
              src="${escapeHtml(article.animatedGif.src)}"
              alt="${escapeHtml(article.animatedGif.alt)}"
              width="${Number(article.animatedGif.width || 840)}"
              height="${Number(article.animatedGif.height || 460)}"
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>${escapeHtml(article.animatedGif.caption)}</figcaption>
        </figure>
      </section>\n`
    : '';

  const tableHeadersHtml = (article.tableHeaders || [])
    .map((h) => `                <th>${escapeHtml(h)}</th>`)
    .join('\n');

  const tableRowsHtml = (article.tableRows || [])
    .map((row) => {
      const cells = row
        .map((cell, ci) =>
          ci === 0
            ? `                <td class="col-structure">${escapeHtml(cell)}</td>`
            : `                <td>${escapeHtml(cell)}</td>`
        )
        .join('\n');
      return `              <tr>\n${cells}\n              </tr>`;
    })
    .join('\n');

  const optionsHtml = (article.questionOptions || [])
    .map((opt) => {
      const isCorrectClass = opt.correta ? ' is-correct' : '';
      const prefix = opt.correta ? 'Gabarito (Correta):' : 'Errada:';
      return `            <li class="option-card${isCorrectClass}">
              <div class="option-header">
                <span class="option-letter">${escapeHtml(opt.letra)}</span>
                <p class="option-text">${escapeHtml(opt.texto)}</p>
              </div>
              <p class="option-comment">
                <strong>${prefix}</strong> ${escapeHtml(opt.explicacao)}
              </p>
            </li>`;
    })
    .join('\n\n');

  const relatedCardsHtml = (article.relatedSlugs || [])
    .map((slug) => allArticlesMap.get(slug))
    .filter(Boolean)
    .map((rel) => {
      const relCat = categories[rel.category];
      return `          <a href="/blog/${escapeHtml(rel.slug)}/" class="mini-card">
            <span class="mini-cat" style="color:${escapeHtml(relCat.color)};">${escapeHtml(relCat.label)}</span>
            <span class="mini-title">${escapeHtml(rel.title)}</span>
            <p class="mini-macete">Macete: ${escapeHtml(rel.cardMacete)}</p>
          </a>`;
    })
    .join('\n\n');

  const seoClusterSlugs = [
    'blockchain-concursos-ti-conceitos-aplicacoes',
    'cloud-computing-iaas-paas-saas-modelos-servico',
    'list-vs-set-vs-map-java',
    'mensageria-tipos-de-exchange-filas',
  ];

  const nextStepCardsHtml = seoClusterSlugs.includes(article.slug)
    ? seoClusterSlugs
        .filter((slug) => slug !== article.slug)
        .map((slug) => allArticlesMap.get(slug))
        .filter(Boolean)
        .map((nextArticle) => {
          const nextCat = categories[nextArticle.category];
          return `          <a href="/blog/${escapeHtml(nextArticle.slug)}/" class="mini-card">
            <span class="mini-cat" style="color:${escapeHtml(nextCat.color)};">${escapeHtml(nextCat.label)}</span>
            <span class="mini-title">${escapeHtml(nextArticle.title)}</span>
            <p class="mini-macete">Macete: ${escapeHtml(nextArticle.cardMacete)}</p>
          </a>`;
        })
        .join('\n\n')
    : '';

  const nextStepSectionHtml = nextStepCardsHtml
    ? `\n      <section class="related-section" aria-labelledby="proximo-passo">
        <h2 id="proximo-passo">Próximo passo</h2>
        <div class="related-grid">
${nextStepCardsHtml}
        </div>
      </section>`
    : '';

  const faqsSectionHtml =
    article.faqs && article.faqs.length > 0
      ? `\n      <section aria-labelledby="perguntas-frequentes">
        <h2 id="perguntas-frequentes">Perguntas frequentes</h2>
        <ul class="detail-list">
${article.faqs
  .map(
    (faq) =>
      `          <li><strong>${escapeHtml(faq.question)}</strong><br />${escapeHtml(faq.answer)}</li>`
  )
  .join('\n')}
        </ul>
      </section>`
      : '';

  const normalizeFinalInternalUrl = (rawHref) => {
    const clean = String(rawHref || '').trim();
    if (!clean) return 'https://flashconcursoti.com.br/';
    if (/^https?:\/\//i.test(clean)) return clean.replace(/^http:\/\//i, 'https://');
    const pathPart = clean.startsWith('/') ? clean : `/${clean}`;
    const noSlashRoutes = ['/flashcards', '/digitacao', '/preparatorios'];
    const isNoSlashRoute = noSlashRoutes.some((r) => pathPart === r || pathPart === `${r}/`);
    const finalPath = isNoSlashRoute
      ? pathPart.replace(/\/+$/, '')
      : pathPart.endsWith('/') || pathPart.includes('#') || pathPart.includes('?') || /\.[a-z0-9]+$/i.test(pathPart)
        ? pathPart
        : `${pathPart}/`;
    return `https://flashconcursoti.com.br${finalPath}`;
  };

  const continueStudyingSectionHtml =
    continueStudyingItems && continueStudyingItems.length > 0
      ? `\n      <section class="related-section" aria-labelledby="continue-estudando">
        <h2 id="continue-estudando">Continue estudando</h2>
        <div class="related-grid">
${continueStudyingItems
  .map(
    (item) => `          <a href="${escapeHtml(normalizeFinalInternalUrl(item.href))}" class="mini-card">
            <span class="mini-title">${escapeHtml(item.label)}</span>
            <p class="mini-macete">${escapeHtml(item.description)}</p>
          </a>`
  )
  .join('\n\n')}
        </div>
      </section>`
      : '';

  const pageTitle =
    article.seo.title.length <= 40
      ? `${article.seo.title} | Flash Concurso TI`
      : article.seo.title;

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(pageTitle)}</title>
  <meta name="description" content="${escapeHtml(article.seo.description)}" />
  <meta name="keywords" content="${escapeHtml(article.seo.keywords.join(', '))}" />
  <meta name="author" content="${escapeHtml(author.name)}" />
  <meta name="robots" content="index, follow" />
  <meta name="theme-color" content="#FFFFFF" />
  <link rel="icon" type="image/png" sizes="256x256" href="/favicon.png" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
  <link rel="shortcut icon" href="/favicon.ico" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
  <link rel="canonical" href="${canonicalUrl}" />

  <!-- OpenGraph -->
  <meta property="og:type" content="article" />
  <meta property="og:locale" content="pt_BR" />
  <meta property="og:site_name" content="Flash Concurso TI" />
  <meta property="og:title" content="${escapeHtml(pageTitle)}" />
  <meta property="og:description" content="${escapeHtml(article.seo.description)}" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:image" content="${escapeHtml(coverAbsoluteUrl)}" />
  <meta property="og:image:alt" content="${escapeHtml(article.imageAlt || article.title)}" />
  <meta property="article:published_time" content="${publishedIso}" />
  <meta property="article:modified_time" content="${updatedIso}" />
  <meta property="article:author" content="${escapeHtml(author.name)}" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(pageTitle)}" />
  <meta name="twitter:description" content="${escapeHtml(article.seo.description)}" />
  <meta name="twitter:image" content="${escapeHtml(coverAbsoluteUrl)}" />

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

  <!-- Google Analytics (GA4) com Consent Mode v2 (LGPD) — declarado antes dos scripts do Google -->
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    var savedConsent = null;
    try { savedConsent = localStorage.getItem('flashconcursoti_cookie_consent_v1'); } catch (e) {}
    var analyticsState = savedConsent === 'rejected' ? 'denied' : 'granted';
    var adsState = savedConsent === 'accepted' ? 'granted' : 'denied';
    gtag('consent', 'default', {
      ad_storage: adsState,
      ad_user_data: adsState,
      ad_personalization: adsState,
      analytics_storage: analyticsState
    });
    gtag('js', new Date());
    gtag('config', 'G-B91XT5E6VF');
  </script>
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-B91XT5E6VF"></script>

  <!-- Google AdSense Oficial -->
  <meta name="google-adsense-account" content="ca-pub-1242153191500402" />
  <script
    async
    src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1242153191500402"
    crossorigin="anonymous"
  ></script>

  <!-- Ahrefs Web Analytics -->
  <script src="https://analytics.ahrefs.com/analytics.js" data-key="THq8uJlMN5chU0tufthFnA" async></script>

  <!-- Schema.org BlogPosting -->
  <script type="application/ld+json">
${JSON.stringify(ldJson, null, 2)}
  </script>

  <!-- Schema.org BreadcrumbList -->
  <script type="application/ld+json">
${JSON.stringify(breadcrumbLdJson, null, 2)}
  </script>

  <style>
    :root {
      --bg-page: #ffffff;
      --heading-blue: #1e3a8a;
      --text-main: #1e293b;
      --text-muted: #475569;
      --border-soft: #e2e8f0;
      --radius-box: 12px;
      --macete-bg: #fef9c3;
      --macete-border: #facc15;
      --macete-text: #713f12;
      --cta-bg: #ecfdf5;
      --cta-border: #86efac;
      --cta-btn: #16a34a;
      --cta-btn-hover: #15803d;
    }

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html, body {
      overflow-x: clip;
      max-width: 100%;
      font-size: 16px;
    }

    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background-color: var(--bg-page);
      color: var(--text-main);
      line-height: 1.72;
      -webkit-font-smoothing: antialiased;
    }

    article, h1, h2, p, li {
      overflow-wrap: break-word;
    }

    .topbar {
      border-bottom: 1px solid var(--border-soft);
      background: #ffffff;
      position: sticky;
      top: 0;
      z-index: 20;
    }

    .topbar-inner {
      max-width: 820px;
      margin: 0 auto;
      padding: 8px 16px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px 14px;
    }

    .back-link {
      display: inline-flex;
      align-items: center;
      min-height: 40px;
      gap: 6px;
      color: var(--heading-blue);
      text-decoration: none;
      font-weight: 700;
      font-size: 0.92rem;
    }

    .back-link:hover {
      text-decoration: underline;
    }

    .topbar-nav {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px 12px;
    }

    .topbar-nav a {
      display: inline-flex;
      align-items: center;
      min-height: 36px;
      font-size: 0.84rem;
      font-weight: 600;
      color: var(--text-muted);
      text-decoration: none;
    }

    .topbar-nav a:hover {
      color: var(--heading-blue);
      text-decoration: underline;
    }

    .brand-tag {
      display: inline-flex;
      align-items: center;
      min-height: 40px;
      font-size: 0.88rem;
      font-weight: 700;
      color: var(--text-muted);
      text-decoration: none;
    }

    .article-wrapper {
      max-width: 820px;
      width: 100%;
      margin: 0 auto;
      padding: 28px 16px 64px;
    }

    .breadcrumb {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      margin-bottom: 16px;
      font-size: 0.82rem;
      color: var(--text-muted);
    }

    .breadcrumb a {
      color: var(--heading-blue);
      font-weight: 600;
      text-decoration: none;
    }

    .breadcrumb a:hover {
      text-decoration: underline;
    }

    .breadcrumb-sep {
      color: #94a3b8;
    }

    .article-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
      margin-bottom: 16px;
    }

    .meta-badge {
      display: inline-flex;
      align-items: center;
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 700;
      line-height: 1.3;
    }

    .meta-cat {
      background: ${escapeHtml(cat.softBg)};
      color: ${escapeHtml(cat.darkText)};
      border: 1px solid ${escapeHtml(cat.softBorder)};
    }

    .meta-time {
      background: #f1f5f9;
      color: #334155;
    }

    .meta-level-basico {
      background: #ecfdf5;
      color: #047857;
      border: 1px solid #a7f3d0;
    }

    .meta-level-intermediario {
      background: #fef3c7;
      color: #92400e;
      border: 1px solid #fde68a;
    }

    h1 {
      font-size: clamp(1.85rem, 4.5vw, 2.55rem);
      font-weight: 800;
      color: var(--heading-blue);
      line-height: 1.18;
      letter-spacing: -0.025em;
      margin-bottom: 14px;
    }

    .author-byline {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      font-size: 0.86rem;
      color: var(--text-muted);
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 1px solid #f1f5f9;
    }

    .author-byline strong {
      color: #0f172a;
      font-weight: 700;
    }

    .author-sep {
      color: #cbd5e1;
    }

    h2 {
      font-size: clamp(1.22rem, 3vw, 1.52rem);
      font-weight: 800;
      color: var(--heading-blue);
      letter-spacing: -0.015em;
      margin-top: 38px;
      margin-bottom: 14px;
    }

    p {
      color: var(--text-main);
      margin-bottom: 16px;
      font-size: 1.02rem;
    }

    .detail-list {
      margin: 12px 0 22px 20px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .detail-list li {
      font-size: 1rem;
      color: var(--text-main);
      line-height: 1.65;
    }

    .detail-list strong {
      color: #0f172a;
    }

    .code-diagram {
      margin: 18px 0 24px;
      border-radius: var(--radius-box);
      overflow: hidden;
      border: 1px solid #334155;
      background: #0f172a;
      box-shadow: 0 4px 14px -4px rgba(15, 23, 42, 0.25);
    }

    .code-diagram-title {
      padding: 10px 16px;
      background: #1e293b;
      border-bottom: 1px solid #334155;
      color: #e2e8f0;
      font-size: 0.8rem;
      font-weight: 700;
      letter-spacing: 0.02em;
    }

    .code-diagram pre {
      margin: 0;
      padding: 16px;
      overflow-x: auto;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
      font-size: 0.82rem;
      line-height: 1.62;
      color: #f1f5f9;
      tab-size: 2;
    }

    .macete-box {
      background: var(--macete-bg);
      border: 2px solid var(--macete-border);
      border-radius: var(--radius-box);
      padding: 20px 22px;
      margin: 24px 0 32px;
    }

    .macete-label {
      display: block;
      font-size: 0.78rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #92400e;
      margin-bottom: 6px;
    }

    .macete-text {
      font-size: clamp(1.08rem, 2.5vw, 1.28rem);
      font-weight: 800;
      color: var(--macete-text);
      margin: 0;
      line-height: 1.4;
    }

    .doubt-box {
      background: #f8fafc;
      border: 1px solid var(--border-soft);
      border-radius: var(--radius-box);
      padding: 22px 24px;
      margin-bottom: 28px;
    }

    .doubt-box h2 {
      margin-top: 0;
    }

    .doubt-box p:last-child {
      margin-bottom: 0;
    }

    .gif-figure {
      margin: 16px 0 32px;
      padding: 12px;
      border: 1px solid var(--border-soft);
      border-radius: var(--radius-box);
      background: #f8fafc;
    }

    .gif-frame {
      overflow: hidden;
      border-radius: 8px;
      border: 1px solid #e2e8f0;
      background: #ffffff;
    }

    .gif-frame img {
      display: block;
      width: 100%;
      height: auto;
    }

    .gif-figure figcaption {
      margin-top: 10px;
      padding: 0 4px;
      font-size: 0.88rem;
      color: var(--text-muted);
      line-height: 1.55;
    }

    .table-container {
      width: 100%;
      overflow-x: auto;
      border: 1px solid var(--border-soft);
      border-radius: var(--radius-box);
      margin: 18px 0 32px;
      background: #ffffff;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      min-width: 580px;
      text-align: left;
      font-size: 0.93rem;
    }

    thead th {
      background: var(--heading-blue);
      color: #ffffff;
      font-weight: 700;
      padding: 14px 16px;
      border-bottom: 2px solid #172554;
    }

    tbody td {
      padding: 14px 16px;
      border-bottom: 1px solid var(--border-soft);
      vertical-align: top;
      color: var(--text-main);
    }

    tbody tr:nth-child(odd) {
      background: #ffffff;
    }

    tbody tr:nth-child(even) {
      background: #f8fafc;
    }

    tbody tr:last-child td {
      border-bottom: none;
    }

    .col-structure {
      font-weight: 800;
      color: var(--heading-blue);
    }

    .question-box {
      border: 1px solid var(--border-soft);
      border-radius: var(--radius-box);
      padding: 24px;
      background: #ffffff;
      margin-top: 16px;
    }

    .question-tag {
      display: inline-block;
      font-size: 0.78rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--heading-blue);
      background: #eff6ff;
      border: 1px solid #bfdbfe;
      padding: 4px 10px;
      border-radius: 8px;
      margin-bottom: 14px;
    }

    .question-statement {
      font-size: 1rem;
      font-weight: 500;
      color: #0f172a;
      margin-bottom: 20px;
    }

    .options-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .option-card {
      border: 1.5px solid var(--border-soft);
      border-radius: var(--radius-box);
      padding: 16px 18px;
      background: #ffffff;
    }

    .option-card.is-correct {
      border-color: #16a34a;
      background: #f0fdf4;
    }

    .option-header {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      margin-bottom: 8px;
    }

    .option-letter {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: #e2e8f0;
      color: #0f172a;
      font-weight: 800;
      font-size: 0.85rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 2px;
    }

    .option-card.is-correct .option-letter {
      background: #16a34a;
      color: #ffffff;
    }

    .option-text {
      font-weight: 600;
      color: #0f172a;
      margin: 0;
      font-size: 1rem;
    }

    .option-comment {
      font-size: 1rem;
      color: var(--text-muted);
      margin: 0 0 0 38px;
      line-height: 1.6;
    }

    .option-card.is-correct .option-comment {
      color: #14532d;
      font-weight: 500;
    }

    .mid-article-mobile-cta {
      margin: 26px 0;
      padding: 16px;
      border-radius: var(--radius-box);
      background: var(--cta-bg);
      border: 1.5px solid var(--cta-border);
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .mid-article-mobile-cta p {
      margin: 0;
      font-size: 1rem;
      font-weight: 700;
      color: #14532d;
      line-height: 1.4;
    }

    .mid-article-cta-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      min-height: 48px;
      padding: 12px 20px;
      border-radius: 12px;
      background: var(--cta-btn);
      color: #ffffff;
      text-decoration: none;
      font-weight: 800;
      font-size: 1rem;
      box-shadow: 0 6px 16px -6px rgba(22, 163, 74, 0.45);
    }

    .mid-article-cta-btn:hover {
      background: var(--cta-btn-hover);
    }

    .cta-green-box {
      background: var(--cta-bg);
      border: 2px solid var(--cta-border);
      border-radius: var(--radius-box);
      padding: 28px 24px;
      margin-top: 40px;
      text-align: center;
    }

    .cta-green-box h2 {
      margin-top: 0;
      color: #14532d;
      margin-bottom: 8px;
    }

    .cta-green-box p {
      color: #166534;
      max-width: 580px;
      margin: 0 auto 20px;
      font-size: 1rem;
    }

    .cta-actions {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }

    .cta-green-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      max-width: 380px;
      min-height: 54px;
      padding: 14px 24px;
      background: var(--cta-btn);
      color: #ffffff;
      text-decoration: none;
      font-weight: 800;
      font-size: 1.01rem;
      border-radius: var(--radius-box);
      box-shadow: 0 8px 20px -6px rgba(22, 163, 74, 0.45);
      transition: background-color 160ms ease, transform 160ms ease;
    }

    .cta-green-btn:hover {
      background: var(--cta-btn-hover);
      transform: translateY(-1px);
    }

    .cta-secondary-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 44px;
      padding: 8px 12px;
      font-size: 0.95rem;
      font-weight: 700;
      color: #15803d;
      text-decoration: underline;
    }

    .author-card {
      margin-top: 40px;
      padding: 22px 24px;
      border-radius: var(--radius-box);
      border: 1px solid var(--border-soft);
      background: #f8fafc;
      display: flex;
      gap: 16px;
      align-items: flex-start;
    }

    .author-avatar {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      background: var(--heading-blue);
      color: #ffffff;
      font-weight: 800;
      font-size: 1rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .author-label {
      font-size: 0.75rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--heading-blue);
      margin-bottom: 4px;
      display: block;
    }

    .author-name {
      font-size: 1rem;
      font-weight: 800;
      color: #0f172a;
      margin-bottom: 2px;
    }

    .author-role {
      font-size: 0.84rem;
      font-weight: 600;
      color: #334155;
      margin-bottom: 8px;
    }

    .author-bio {
      font-size: 1rem;
      color: var(--text-muted);
      margin-bottom: 0;
      line-height: 1.6;
    }

    .related-section {
      margin-top: 44px;
      padding-top: 32px;
      border-top: 1px solid var(--border-soft);
    }

    .related-section h2 {
      margin-top: 0;
      margin-bottom: 18px;
    }

    .related-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 14px;
    }

    .mini-card {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 18px;
      border-radius: var(--radius-box);
      border: 1px solid var(--border-soft);
      background: #ffffff;
      text-decoration: none;
      transition: border-color 160ms ease, box-shadow 160ms ease;
    }

    .mini-card:hover {
      border-color: var(--heading-blue);
      box-shadow: 0 8px 20px -8px rgba(30, 58, 138, 0.16);
    }

    .mini-cat {
      font-size: 0.74rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    .mini-title {
      font-size: 0.98rem;
      font-weight: 800;
      color: var(--heading-blue);
      line-height: 1.35;
    }

    .mini-macete {
      font-size: 0.84rem;
      color: var(--text-muted);
      margin: 0;
    }

    .article-footer {
      border-top: 1px solid var(--border-soft);
      padding: 0 0 26px;
      text-align: center;
      font-size: 0.84rem;
      color: var(--text-muted);
      background: #f8fafc;
    }

    .verse-footer-bar {
      background: #1e3a8a;
      color: #ffffff;
      font-style: italic;
      font-size: 14px;
      text-align: center;
      padding: 10px 16px;
      margin-bottom: 22px;
      line-height: 1.45;
    }

    .article-footer > p {
      padding: 0 20px;
      font-size: 0.84rem;
      color: var(--text-muted);
      margin-bottom: 0;
    }

    .article-footer a {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      color: var(--heading-blue);
      font-weight: 600;
      text-decoration: none;
      margin: 0 8px;
    }

    .article-footer a:hover {
      text-decoration: underline;
    }
${renderArticleInstagramCtaCss()}
${renderCustomFooterSocialCss('light')}

    .article-cover {
      margin: 22px 0 26px;
      border-radius: 14px;
      overflow: hidden;
      border: 1px solid var(--border-soft);
      background: #0f172a;
    }

    .article-cover img {
      display: block;
      width: 100%;
      height: auto;
      aspect-ratio: 16 / 9;
      object-fit: cover;
    }

    .share-box {
      margin-top: 28px;
      padding: 22px 20px;
      border-radius: var(--radius-box);
      background: #f8fafc;
      border: 1px solid var(--border-soft);
      text-align: center;
    }

    .share-box-title {
      font-size: 1.05rem;
      font-weight: 800;
      color: var(--heading-blue);
      margin-bottom: 16px;
    }

    .share-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 12px;
    }

    .share-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-height: 48px;
      max-width: 100%;
      padding: 12px 20px;
      border-radius: 12px;
      border: none;
      background: #4f46e5;
      color: #ffffff;
      font-family: inherit;
      font-size: 1rem;
      font-weight: 700;
      text-decoration: none;
      text-align: center;
      cursor: pointer;
      transition: background-color 0.15s ease;
    }

    .share-btn:hover {
      background: #6366f1;
    }

    @media (max-width: 639px) {
      .share-btn {
        width: 100%;
      }
      .doubt-box,
      .question-box,
      .cta-green-box {
        padding: 18px 16px;
      }
      .option-comment {
        margin-left: 0;
        margin-top: 8px;
      }
      .author-card {
        flex-direction: column;
        padding: 18px 16px;
      }
    }

    @media (min-width: 640px) {
      .mid-article-mobile-cta {
        display: none;
      }
      .article-wrapper {
        padding: 36px 20px 72px;
      }
    }

    @media (min-width: 680px) {
      .related-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a href="/blog/" class="back-link">← Voltar ao Blog</a>
      <nav class="topbar-nav" aria-label="Navegação principal">
        <a href="/">Início</a>
        <a href="/concursos-abertos/">Concursos Abertos</a>
        <a href="/guias/">Cadernos</a>
        <a href="/analise-provas/">Análise de Provas</a>
        <a href="/simulados/">Simulados</a>
        <a href="/flashcards">Flashcards</a>
        <a href="/sobre/">Sobre</a>
      </nav>
    </div>
  </header>

  <main class="article-wrapper">
    <article>
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="https://flashconcursoti.com.br/">Início</a>
        <span class="breadcrumb-sep" aria-hidden="true">›</span>
        <a href="https://flashconcursoti.com.br/blog/">Blog de TI</a>
        <span class="breadcrumb-sep" aria-hidden="true">›</span>
        <span aria-current="page">${escapeHtml(article.title)}</span>
      </nav>
      <header>
        <div class="article-meta">
          <span class="meta-badge meta-cat">${escapeHtml(cat.label)}</span>
          <span class="meta-badge meta-time">${escapeHtml(article.readingTime)}</span>
          <span class="meta-badge ${levelBadgeClass}">${escapeHtml(article.level)}</span>
        </div>
        <h1>${escapeHtml(article.title)}</h1>
        <div class="author-byline">
          <span>Por <strong>${escapeHtml(author.name)}</strong> (${escapeHtml(author.role)})</span>
          <span class="author-sep" aria-hidden="true">·</span>
          <time datetime="${updatedIso}">Atualizado em ${escapeHtml(formattedUpdated)}</time>
        </div>
      </header>
${coverFigureHtml}
      <aside class="macete-box" aria-label="Macete de prova">
        <span class="macete-label">Macete pra não errar na prova</span>
        <p class="macete-text">${escapeHtml(article.articleMacete)}</p>
      </aside>

      <section class="doubt-box" aria-labelledby="intro-artigo">
        <h2 id="intro-artigo">${escapeHtml(article.introHeading)}</h2>
${firstIntroParagraphHtml}
      </section>${introCodeBlockHtml}${introTableHtml}${remainingIntroSectionHtml}
${explanationHtml}
${sectionsHtml}
${animatedGifHtml}
      <aside class="mid-article-mobile-cta" aria-label="Praticar na digitação">
        <p>${escapeHtml(ctaLabels.mobileHeadline)}</p>
        <a href="https://flashconcursoti.com.br/digitacao" class="mid-article-cta-btn">${escapeHtml(ctaLabels.mobileCta)}</a>
      </aside>

      <section aria-labelledby="tabela-comparativa">
        <h2 id="tabela-comparativa">${escapeHtml(article.tableTitle)}</h2>
        <div class="table-container">
          <table>
            <thead>
              <tr>
${tableHeadersHtml}
              </tr>
            </thead>
            <tbody>
${tableRowsHtml}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="questao-comentada">
        <h2 id="questao-comentada">Questão Comentada</h2>
        <div class="question-box">
          <span class="question-tag">${escapeHtml(article.questionBancaStyle)}</span>
          <p class="question-statement">${escapeHtml(article.questionStatement)}</p>

          <ul class="options-list">
${optionsHtml}
          </ul>
        </div>
      </section>

      <section class="cta-green-box" aria-label="Chamada para treino prático">
        <h2>Fixe o conceito praticando agora</h2>
        <p>${escapeHtml(article.conclusionText)}</p>
        <div class="cta-actions">
          <a href="https://flashconcursoti.com.br/digitacao" class="cta-green-btn">
            ${escapeHtml(ctaLabels.bottomPrimaryCta)}
          </a>
          <a href="https://flashconcursoti.com.br/flashcards" class="cta-secondary-link">
            ${escapeHtml(ctaLabels.bottomSecondaryCta)}
          </a>
        </div>
      </section>

      <section class="author-card" aria-label="Sobre o autor">
        <div class="author-avatar" aria-hidden="true">EL</div>
        <div>
          <span class="author-label">Sobre o autor</span>
          <p class="author-name">${escapeHtml(author.name)}</p>
          <p class="author-role">${escapeHtml(author.role)}</p>
          <p class="author-bio">${escapeHtml(author.bio)}</p>
        </div>
      </section>

      <section class="related-section" aria-labelledby="artigos-relacionados">
        <h2 id="artigos-relacionados">Artigos relacionados</h2>
        <div class="related-grid">
${relatedCardsHtml}
        </div>
      </section>

      <section class="share-box" aria-label="Compartilhar artigo">
        <p class="share-box-title">Gostou? Manda pra quem está estudando com você</p>
        <div class="share-actions">
          <a
            id="share-whatsapp-btn"
            href="https://wa.me/?text=${encodeURIComponent(`${article.title} ${canonicalUrl}`)}"
            target="_blank"
            rel="noopener noreferrer"
            class="share-btn"
          >
            📤 Compartilhar no WhatsApp
          </a>
          <button type="button" id="share-copy-btn" class="share-btn">
            🔗 Copiar link
          </button>
        </div>
      </section>${nextStepSectionHtml}${faqsSectionHtml}${continueStudyingSectionHtml}${renderArticleInstagramCtaHtml()}
    </article>
  </main>

  <footer class="article-footer">
    <div class="verse-footer-bar" role="note" aria-label="Versículo inspiracional">
      “Consagre ao Senhor tudo o que você faz, e os seus planos serão bem-sucedidos.” — Provérbios 16:3
    </div>
${renderCustomFooterSocialHtml('footer', '    ')}
    <p>
      <strong>Flash Concurso TI</strong> · Plataforma educacional independente ·
      <a href="/blog/">Blog</a>
      <a href="/concursos-abertos/">Concursos Abertos</a>
      <a href="/guias/">Cadernos</a>
      <a href="/analise-provas/">Análise de Provas</a>
      <a href="/simulados/">Simulados</a>
      <a href="/guia-carreira-ti/">Carreira</a>
      <a href="/tutorial/">Tutorial</a>
      <a href="/flashcards">Flashcards</a>
      <a href="/digitacao">Digitação</a>
      <a href="/sobre/">Sobre</a>
      <a href="/privacidade/">Privacidade</a>
      <a href="/termos/">Termos</a>
      <a href="/contato/">Contato</a>
      <a href="#cookies" data-open-cookie-preferences>Gerenciar cookies</a>
    </p>
  </footer>

  <script>
    (function () {
      var waBtn = document.getElementById('share-whatsapp-btn');
      var copyBtn = document.getElementById('share-copy-btn');
      var articleTitle = ${JSON.stringify(article.title)};
      var currentUrl = window.location.href;
      if (waBtn) {
        waBtn.href = 'https://wa.me/?text=' + encodeURIComponent(articleTitle + ' ' + currentUrl);
      }
      if (copyBtn) {
        var timer = null;
        copyBtn.addEventListener('click', function () {
          var url = window.location.href;
          var done = function () {
            copyBtn.textContent = 'Link copiado!';
            if (timer) clearTimeout(timer);
            timer = setTimeout(function () {
              copyBtn.textContent = '🔗 Copiar link';
            }, 2000);
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(done).catch(function () {});
          } else {
            var tmp = document.createElement('textarea');
            tmp.value = url;
            tmp.setAttribute('readonly', '');
            tmp.style.position = 'fixed';
            tmp.style.opacity = '0';
            document.body.appendChild(tmp);
            tmp.select();
            try { document.execCommand('copy'); done(); } catch (e) {}
            document.body.removeChild(tmp);
          }
        });
      }
    })();
  </script>
  <script src="/cookie-banner.js" defer></script>
</body>
</html>
`;
}

function renderBlogIndexHtml(articles, categories, author) {
  const blogIndexTitle = 'Blog Flash Concurso TI – Artigos Rápidos e Macetes de TI';
  const blogIndexDescription =
    'Artigos rápidos para concursos de TI sobre Cloud, Mensageria, Blockchain, LGPD, Banco de Dados, Redes, Java e Python para revisar com flashcards.';

  const blogLdJson = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Blog Flash Concurso TI',
    description: blogIndexDescription,
    url: 'https://flashconcursoti.com.br/blog/',
    inLanguage: 'pt-BR',
    author: {
      '@type': 'Person',
      name: author.name,
      jobTitle: author.role,
      url: 'https://flashconcursoti.com.br/sobre/',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Flash Concurso TI',
      url: 'https://flashconcursoti.com.br/',
      sameAs: SOCIAL_SAME_AS_URLS,
      logo: {
        '@type': 'ImageObject',
        url: 'https://flashconcursoti.com.br/favicon.png',
        width: 256,
        height: 256,
      },
    },
    blogPost: articles.map((a) => ({
      '@type': 'Article',
      headline: a.title,
      url: `https://flashconcursoti.com.br/blog/${a.slug}/`,
      articleSection: categories[a.category].label,
      timeRequired: parseMinutesToISO(a.readingTime),
      educationalLevel: a.level,
      datePublished: toIso8601DateTime(a.publishedAt || '2026-12-01'),
      dateModified: toIso8601DateTime(a.updatedAt || '2026-12-04'),
      description: a.seo.description,
      image: `https://flashconcursoti.com.br/assets/blog-covers/${a.slug}.jpg`,
      author: {
        '@type': 'Person',
        name: author.name,
        url: 'https://flashconcursoti.com.br/sobre/',
      },
    })),
  };

  const blogBreadcrumbLdJson = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Início',
        item: 'https://flashconcursoti.com.br/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog de TI',
        item: 'https://flashconcursoti.com.br/blog/',
      },
    ],
  };

  const cardsHtml = articles
    .map((article) => {
      const cat = categories[article.category];
      const levelClass = article.level === 'Básico' ? 'badge-level-basico' : 'badge-level-intermediario';
      const href = `/blog/${escapeHtml(article.slug)}/`;
      return `          <article class="article-card" data-category="${escapeHtml(article.category)}">
            <div class="card-top">
              <div class="category-icon" aria-hidden="true">
                ${getCategoryIconSvg(article.category)}
              </div>
              <div class="card-badges">
                <span class="badge badge-time">${escapeHtml(article.readingTime)}</span>
                <span class="badge ${levelClass}">${escapeHtml(article.level)}</span>
              </div>
            </div>

            <span class="card-category-label">${escapeHtml(cat.label)}</span>
            <h2 class="card-title"><a href="${href}" class="card-title-link">${escapeHtml(article.title)}</a></h2>
            <p class="card-macete" title="Macete: ${escapeHtml(article.cardMacete)}">
              <strong>Macete:</strong> ${escapeHtml(article.cardMacete)}
            </p>
            <a href="${href}" class="card-cta">
              Ler + Treinar →
            </a>
          </article>`;
    })
    .join('\n\n');

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(blogIndexTitle)}</title>
  <meta
    name="description"
    content="${escapeHtml(blogIndexDescription)}"
  />
  <meta name="robots" content="index, follow" />
  <meta name="theme-color" content="#FFFFFF" />
  <link rel="icon" type="image/png" sizes="256x256" href="/favicon.png" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
  <link rel="shortcut icon" href="/favicon.ico" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
  <link rel="canonical" href="https://flashconcursoti.com.br/blog/" />

  <!-- OpenGraph -->
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="pt_BR" />
  <meta property="og:site_name" content="Flash Concurso TI" />
  <meta property="og:title" content="${escapeHtml(blogIndexTitle)}" />
  <meta property="og:description" content="${escapeHtml(blogIndexDescription)}" />
  <meta property="og:url" content="https://flashconcursoti.com.br/blog/" />
  <meta property="og:image" content="https://flashconcursoti.com.br/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Blog Flash Concurso TI – Artigos Rápidos e Macetes de TI" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(blogIndexTitle)}" />
  <meta name="twitter:description" content="${escapeHtml(blogIndexDescription)}" />
  <meta name="twitter:image" content="https://flashconcursoti.com.br/og-image.png" />

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
    rel="stylesheet"
  />

  <!-- Google Consent Mode v2 (LGPD) & Analytics (GA4) — declarado antes dos scripts do Google -->
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    var savedConsent = null;
    try { savedConsent = localStorage.getItem('flashconcursoti_cookie_consent_v1'); } catch (e) {}
    var analyticsState = savedConsent === 'rejected' ? 'denied' : 'granted';
    var adsState = savedConsent === 'accepted' ? 'granted' : 'denied';
    gtag('consent', 'default', {
      ad_storage: adsState,
      ad_user_data: adsState,
      ad_personalization: adsState,
      analytics_storage: analyticsState
    });
  </script>
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-B91XT5E6VF"></script>
  <script>
    gtag('js', new Date());
    gtag('config', 'G-B91XT5E6VF');
  </script>

  <!-- Google AdSense Oficial -->
  <meta name="google-adsense-account" content="ca-pub-1242153191500402" />
  <script
    async
    src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1242153191500402"
    crossorigin="anonymous"
  ></script>

  <!-- Ahrefs Web Analytics -->
  <script src="https://analytics.ahrefs.com/analytics.js" data-key="THq8uJlMN5chU0tufthFnA" async></script>

  <!-- Schema.org Structured Data (Blog + ${articles.length} BlogPostings) -->
  <script type="application/ld+json">
${JSON.stringify(blogLdJson, null, 2)}
  </script>

  <!-- Schema.org BreadcrumbList -->
  <script type="application/ld+json">
${JSON.stringify(blogBreadcrumbLdJson, null, 2)}
  </script>

  <style>
    :root {
      --bg-page: #ffffff;
      --bg-subtle: #f8fafc;
      --surface-card: #ffffff;
      --text-primary: #0f172a;
      --text-secondary: #475569;
      --text-muted: #64748b;
      --border-light: #e2e8f0;
      --border-hover: #cbd5e1;

      --cat-lgpd: #2563eb;
      --cat-lgpd-soft: #eff6ff;
      --cat-lgpd-border: #bfdbfe;

      --cat-bd: #16a34a;
      --cat-bd-soft: #f0fdf4;
      --cat-bd-border: #bbf7d0;

      --cat-code: #ea580c;
      --cat-code-soft: #fff7ed;
      --cat-code-border: #fed7aa;

      --cat-itil: #7c3aed;
      --cat-itil-soft: #f5f3ff;
      --cat-itil-border: #ddd6fe;

      --cat-estrategia: #0891b2;
      --cat-estrategia-soft: #ecfeff;
      --cat-estrategia-border: #a5f3fc;

      --radius-card: 16px;
      --radius-btn: 12px;
      --shadow-card: 0 4px 20px -2px rgba(15, 23, 42, 0.06), 0 1px 3px rgba(15, 23, 42, 0.04);
      --shadow-card-hover: 0 14px 32px -6px rgba(15, 23, 42, 0.11), 0 4px 10px -2px rgba(15, 23, 42, 0.05);
      --transition-fast: 180ms cubic-bezier(0.16, 1, 0.3, 1);
    }

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background-color: var(--bg-page);
      color: var(--text-primary);
      line-height: 1.6;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .skip-link {
      position: absolute;
      top: -48px;
      left: 16px;
      z-index: 1000;
      background: var(--text-primary);
      color: #ffffff;
      padding: 10px 16px;
      border-radius: 8px;
      font-size: 0.875rem;
      font-weight: 600;
      text-decoration: none;
      transition: top var(--transition-fast);
    }

    .skip-link:focus {
      top: 16px;
    }

    :focus-visible {
      outline: 3px solid #2563eb;
      outline-offset: 2px;
    }

    .container {
      width: 100%;
      max-width: 1180px;
      margin: 0 auto;
      padding: 0 16px;
    }

    .site-header {
      position: sticky;
      top: 0;
      z-index: 40;
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--border-light);
    }

    .header-inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px 16px;
      padding: 10px 0;
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: var(--text-primary);
      font-weight: 800;
      font-size: 1.05rem;
      letter-spacing: -0.02em;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .brand-mark {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: #2563eb;
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      font-weight: 800;
      letter-spacing: -0.03em;
    }

    .top-nav {
      display: flex;
      order: 3;
      width: 100%;
      align-items: center;
      gap: 16px;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      border-top: 1px solid var(--border-light);
      padding-top: 8px;
      padding-bottom: 2px;
    }

    .top-nav a {
      text-decoration: none;
      color: var(--text-secondary);
      font-size: 0.9rem;
      font-weight: 500;
      white-space: nowrap;
      transition: color var(--transition-fast);
    }

    .top-nav a:hover,
    .top-nav a[aria-current="page"] {
      color: var(--text-primary);
    }

    .top-nav a[aria-current="page"] {
      font-weight: 700;
    }

    .header-cta {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 40px;
      padding: 8px 16px;
      border-radius: 10px;
      background: var(--text-primary);
      color: #ffffff;
      text-decoration: none;
      font-size: 0.85rem;
      font-weight: 600;
      white-space: nowrap;
      flex-shrink: 0;
      transition: background var(--transition-fast), transform var(--transition-fast);
    }

    .header-cta:hover {
      background: #1e293b;
      transform: translateY(-1px);
    }

    .blog-hero {
      padding: 40px 0 28px;
      border-bottom: 1px solid #f1f5f9;
      background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
    }

    .hero-content {
      max-width: 760px;
    }

    .hero-title {
      font-size: clamp(2rem, 5vw, 3rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.12;
      color: var(--text-primary);
      text-wrap: balance;
      margin-bottom: 12px;
    }

    .hero-subtitle {
      font-size: clamp(1rem, 2.2vw, 1.18rem);
      color: var(--text-secondary);
      font-weight: 400;
      max-width: 62ch;
    }

    .breadcrumb {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      margin-bottom: 14px;
      font-size: 0.84rem;
      color: var(--text-muted);
    }

    .breadcrumb a {
      color: #1e3a8a;
      font-weight: 600;
      text-decoration: none;
    }

    .breadcrumb a:hover {
      text-decoration: underline;
    }

    .hero-shortcuts {
      margin-top: 16px;
      display: flex;
      flex-wrap: wrap;
      gap: 10px 18px;
      font-size: 0.88rem;
    }

    .hero-shortcuts a {
      color: #1e3a8a;
      font-weight: 700;
      text-decoration: none;
    }

    .hero-shortcuts a:hover {
      text-decoration: underline;
    }

    .filters-section {
      padding: 24px 0 12px;
    }

    .filters-header {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-bottom: 8px;
    }

    .filters-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
    }

    .filter-btn {
      appearance: none;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-height: 44px;
      padding: 10px 16px;
      border-radius: 12px;
      border: 1.5px solid var(--border-light);
      background: #ffffff;
      color: var(--text-primary);
      font-family: inherit;
      font-size: 0.875rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition:
        background-color var(--transition-fast),
        border-color var(--transition-fast),
        color var(--transition-fast),
        transform var(--transition-fast),
        box-shadow var(--transition-fast);
    }

    .filter-btn:hover {
      transform: translateY(-1px);
      border-color: var(--border-hover);
      background: var(--bg-subtle);
    }

    .filter-dot {
      width: 10px;
      height: 10px;
      border-radius: 999px;
      flex-shrink: 0;
    }

    .filter-btn[data-category="all"].is-active {
      background: var(--text-primary);
      border-color: var(--text-primary);
      color: #ffffff;
      box-shadow: 0 6px 16px -4px rgba(15, 23, 42, 0.25);
    }

    .filter-btn[data-category="estrategia"] .filter-dot { background: var(--cat-estrategia); }
    .filter-btn[data-category="estrategia"]:hover {
      border-color: var(--cat-estrategia);
      background: var(--cat-estrategia-soft);
      color: #0e7490;
    }
    .filter-btn[data-category="estrategia"].is-active {
      background: var(--cat-estrategia);
      border-color: var(--cat-estrategia);
      color: #ffffff;
      box-shadow: 0 8px 18px -4px rgba(8, 145, 178, 0.35);
    }

    .filter-btn[data-category="lgpd"] .filter-dot { background: var(--cat-lgpd); }
    .filter-btn[data-category="lgpd"]:hover {
      border-color: var(--cat-lgpd);
      background: var(--cat-lgpd-soft);
      color: #1d4ed8;
    }
    .filter-btn[data-category="lgpd"].is-active {
      background: var(--cat-lgpd);
      border-color: var(--cat-lgpd);
      color: #ffffff;
      box-shadow: 0 8px 18px -4px rgba(37, 99, 235, 0.35);
    }

    .filter-btn[data-category="bd"] .filter-dot { background: var(--cat-bd); }
    .filter-btn[data-category="bd"]:hover {
      border-color: var(--cat-bd);
      background: var(--cat-bd-soft);
      color: #15803d;
    }
    .filter-btn[data-category="bd"].is-active {
      background: var(--cat-bd);
      border-color: var(--cat-bd);
      color: #ffffff;
      box-shadow: 0 8px 18px -4px rgba(22, 163, 74, 0.35);
    }

    .filter-btn[data-category="code"] .filter-dot { background: var(--cat-code); }
    .filter-btn[data-category="code"]:hover {
      border-color: var(--cat-code);
      background: var(--cat-code-soft);
      color: #c2410c;
    }
    .filter-btn[data-category="code"].is-active {
      background: var(--cat-code);
      border-color: var(--cat-code);
      color: #ffffff;
      box-shadow: 0 8px 18px -4px rgba(234, 88, 12, 0.35);
    }

    .filter-btn[data-category="itil"] .filter-dot { background: var(--cat-itil); }
    .filter-btn[data-category="itil"]:hover {
      border-color: var(--cat-itil);
      background: var(--cat-itil-soft);
      color: #6d28d9;
    }
    .filter-btn[data-category="itil"].is-active {
      background: var(--cat-itil);
      border-color: var(--cat-itil);
      color: #ffffff;
      box-shadow: 0 8px 18px -4px rgba(124, 58, 237, 0.35);
    }

    .filter-btn.is-active .filter-dot {
      background: #ffffff;
    }

    .results-status {
      font-size: 0.85rem;
      color: var(--text-muted);
      font-weight: 500;
    }

    .articles-section {
      padding: 16px 0 64px;
      flex: 1;
    }

    .cards-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
    }

    .article-card {
      background: var(--surface-card);
      border: 1px solid var(--border-light);
      border-radius: var(--radius-card);
      box-shadow: var(--shadow-card);
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      transition:
        transform var(--transition-fast),
        box-shadow var(--transition-fast),
        border-color var(--transition-fast);
    }

    .article-card:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-card-hover);
      border-color: var(--card-accent, var(--border-hover));
    }

    .article-card.is-hidden {
      display: none;
    }

    .article-card[data-category="estrategia"] {
      --card-accent: var(--cat-estrategia);
      --card-soft: var(--cat-estrategia-soft);
      --card-soft-border: var(--cat-estrategia-border);
      --card-accent-dark: #0e7490;
    }

    .article-card[data-category="lgpd"] {
      --card-accent: var(--cat-lgpd);
      --card-soft: var(--cat-lgpd-soft);
      --card-soft-border: var(--cat-lgpd-border);
      --card-accent-dark: #1d4ed8;
    }

    .article-card[data-category="bd"] {
      --card-accent: var(--cat-bd);
      --card-soft: var(--cat-bd-soft);
      --card-soft-border: var(--cat-bd-border);
      --card-accent-dark: #15803d;
    }

    .article-card[data-category="code"] {
      --card-accent: var(--cat-code);
      --card-soft: var(--cat-code-soft);
      --card-soft-border: var(--cat-code-border);
      --card-accent-dark: #c2410c;
    }

    .article-card[data-category="itil"] {
      --card-accent: var(--cat-itil);
      --card-soft: var(--cat-itil-soft);
      --card-soft-border: var(--cat-itil-border);
      --card-accent-dark: #6d28d9;
    }

    .card-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
    }

    .category-icon {
      width: 56px;
      height: 56px;
      border-radius: 14px;
      background: var(--card-soft);
      border: 1px solid var(--card-soft-border);
      color: var(--card-accent);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .category-icon svg {
      width: 28px;
      height: 28px;
    }

    .card-badges {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 6px;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 600;
      line-height: 1.3;
      white-space: nowrap;
    }

    .badge-time {
      background: #f1f5f9;
      color: #334155;
    }

    .badge-level-basico {
      background: #ecfdf5;
      color: #047857;
      border: 1px solid #a7f3d0;
    }

    .badge-level-intermediario {
      background: #fef3c7;
      color: #92400e;
      border: 1px solid #fde68a;
    }

    .card-category-label {
      font-size: 0.78rem;
      font-weight: 700;
      color: var(--card-accent-dark);
      letter-spacing: 0.01em;
    }

    .card-title {
      font-size: 1.15rem;
      font-weight: 800;
      color: var(--text-primary);
      line-height: 1.32;
      letter-spacing: -0.02em;
    }

    .card-title-link {
      color: inherit;
      text-decoration: none;
    }

    .card-title-link:hover {
      color: var(--card-accent-dark);
    }

    .card-macete {
      margin-top: auto;
      padding: 10px 12px;
      border-radius: 10px;
      background: var(--card-soft);
      border: 1px solid var(--card-soft-border);
      font-size: 0.85rem;
      color: var(--text-primary);
      line-height: 1.45;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .card-macete strong {
      color: var(--card-accent-dark);
      font-weight: 700;
    }

    .card-cta {
      width: 100%;
      min-height: 44px;
      padding: 11px 18px;
      border-radius: var(--radius-btn);
      background: var(--card-accent);
      color: #ffffff;
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: filter var(--transition-fast), transform var(--transition-fast);
    }

    .card-cta:hover {
      filter: brightness(0.92);
      transform: translateY(-1px);
    }

    .site-footer {
      border-top: 1px solid var(--border-light);
      background: var(--bg-subtle);
      padding: 32px 0;
      margin-top: auto;
    }

    .footer-inner {
      display: flex;
      flex-direction: column;
      gap: 16px;
      font-size: 0.84rem;
      color: var(--text-secondary);
    }

    .footer-disclaimer {
      font-size: 0.78rem;
      color: var(--text-muted);
      margin-top: 4px;
    }

    .footer-links {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
    }

    .footer-links a {
      color: var(--text-secondary);
      text-decoration: none;
      font-weight: 500;
    }

    .footer-links a:hover {
      color: var(--text-primary);
      text-decoration: underline;
    }
${renderCustomFooterSocialCss('light')}
    .site-footer .footer-social-links {
      justify-content: flex-start;
      margin: 12px 0 0;
    }

    @media (min-width: 768px) {
      .container {
        padding: 0 24px;
      }

      .header-inner {
        flex-wrap: nowrap;
        padding: 0;
        min-height: 64px;
      }

      .top-nav {
        display: flex;
        order: 0;
        width: auto;
        gap: 24px;
        overflow-x: visible;
        border-top: none;
        padding: 0;
      }

      .cards-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .footer-inner {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
      }
    }

    @media (min-width: 1024px) {
      .cards-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
  </style>
</head>
<body>
  <a href="#conteudo-principal" class="skip-link">Pular para os artigos</a>

  <header class="site-header">
    <div class="container header-inner">
      <a href="/" class="brand">
        <span class="brand-mark" aria-hidden="true">TI</span>
        <span>Flash Concurso TI</span>
      </a>

      <nav class="top-nav" aria-label="Navegação principal">
        <a href="/">Início</a>
        <a href="/concursos-abertos/">Concursos Abertos</a>
        <a href="/blog/" aria-current="page">Blog</a>
        <a href="/guias/">Cadernos</a>
        <a href="/analise-provas/">Análise de Provas</a>
        <a href="/simulados/">Simulados</a>
        <a href="/sobre/">Sobre</a>
      </nav>

      <a href="/flashcards" class="header-cta">Treinar Agora →</a>
    </div>
  </header>

  <main id="conteudo-principal">
    <section class="blog-hero">
      <div class="container">
        <div class="hero-content">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="https://flashconcursoti.com.br/">Início</a>
            <span aria-hidden="true">›</span>
            <span aria-current="page">Blog de TI</span>
          </nav>
          <h1 class="hero-title">Blog Flash Concurso TI</h1>
          <p class="hero-subtitle">
            Artigos rápidos pra fixar antes da prova — com tabelas comparativas, macetes objetivos e questões comentadas no estilo FGV e Cebraspe.
          </p>
          <p class="hero-shortcuts">
            <a href="https://flashconcursoti.com.br/concursos-abertos/">Concursos de TI abertos e previstos em <span data-current-year>${CURRENT_YEAR_BR}</span> →</a>
            <a href="https://flashconcursoti.com.br/guias/">Cadernos teóricos de LGPD, ISO 27002 e ITIL 4 →</a>
            <a href="https://flashconcursoti.com.br/analise-provas/">Análise de provas FGV e Cebraspe →</a>
          </p>
        </div>
      </div>
    </section>

    <section class="filters-section" aria-label="Filtrar artigos por categoria">
      <div class="container">
        <div class="filters-header">
          <div class="filters-bar" role="group" aria-label="Categorias do blog">
            <button type="button" class="filter-btn is-active" data-category="all" aria-pressed="true">
              Todos (${articles.length})
            </button>
            <button type="button" class="filter-btn" data-category="estrategia" aria-pressed="false">
              <span class="filter-dot" aria-hidden="true"></span>
              Estratégia &amp; Editais
            </button>
            <button type="button" class="filter-btn" data-category="lgpd" aria-pressed="false">
              <span class="filter-dot" aria-hidden="true"></span>
              LGPD &amp; Segurança
            </button>
            <button type="button" class="filter-btn" data-category="bd" aria-pressed="false">
              <span class="filter-dot" aria-hidden="true"></span>
              Banco de Dados &amp; Redes
            </button>
            <button type="button" class="filter-btn" data-category="code" aria-pressed="false">
              <span class="filter-dot" aria-hidden="true"></span>
              Java / Python / Lógica
            </button>
            <button type="button" class="filter-btn" data-category="itil" aria-pressed="false">
              <span class="filter-dot" aria-hidden="true"></span>
              ITIL / COBIT / Gestão
            </button>
          </div>
          <p id="results-status" class="results-status" aria-live="polite">
            Exibindo ${articles.length} artigos
          </p>
        </div>
      </div>
    </section>

    <section class="articles-section" aria-label="Lista de artigos">
      <div class="container">
        <div class="cards-grid" id="articles-grid">
${cardsHtml}
        </div>

        <!-- Vitrine Centralizada de Afiliados Mercado Livre -->
        <aside aria-label="Recomendações para seu setup de estudos" style="margin-top:44px;padding:24px;border-radius:16px;border:1px solid #fde68a;background:#fffbeb;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;">
            <div style="max-width:640px;">
              <span style="display:inline-block;padding:4px 10px;border-radius:999px;background:#fef3c7;color:#92400e;font-size:0.75rem;font-weight:700;margin-bottom:8px;">
                Parceiro Oficial · Mercado Livre
              </span>
              <h2 style="font-size:1.2rem;font-weight:800;color:#0f172a;margin-bottom:6px;">
                Setup &amp; Livros de TI recomendados para concurseiros
              </h2>
              <p style="font-size:0.9rem;color:#475569;margin:0;">
                Seleção de teclados mecânicos, fones com cancelamento de ruído, notebooks e livros clássicos de Banco de Dados, Engenharia de Software e Redes com entrega rápida.
              </p>
            </div>
            <a
              href="https://meli.la/2J9BVcf"
              target="_blank"
              rel="noopener noreferrer sponsored"
              style="display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:12px 22px;border-radius:12px;background:#ffe600;color:#0f172a;font-weight:800;font-size:0.92rem;text-decoration:none;box-shadow:0 6px 16px -6px rgba(202,138,4,0.45);"
            >
              Ver ofertas no Mercado Livre →
            </a>
          </div>
          <p style="margin-top:14px;padding-top:12px;border-top:1px solid #fde68a;font-size:0.76rem;color:#78716c;">
            Este site contém links de afiliado. Ao comprar por eles, recebemos uma pequena comissão, sem custo extra para você.
          </p>
        </aside>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div
      role="note"
      aria-label="Versículo inspiracional"
      style="background:#1e3a8a;color:#ffffff;font-style:italic;font-size:14px;text-align:center;padding:10px 16px;margin-bottom:24px;line-height:1.45;"
    >
      “Consagre ao Senhor tudo o que você faz, e os seus planos serão bem-sucedidos.” — Provérbios 16:3
    </div>
    <div class="container">
      <div class="footer-inner">
        <div>
          <p><strong>Flash Concurso TI</strong> — Estudo ativo para concursos públicos de TI.</p>
          <p class="footer-disclaimer">
            Plataforma educacional independente, sem vínculo com bancas ou órgãos públicos.
          </p>
${renderCustomFooterSocialHtml('footer', '          ')}
        </div>
        <nav class="footer-links" aria-label="Links institucionais">
          <a href="/">Início</a>
          <a href="/concursos-abertos/">Concursos Abertos</a>
          <a href="/guias/">Cadernos</a>
          <a href="/analise-provas/">Análise de Provas</a>
          <a href="/simulados/">Simulados</a>
          <a href="/guia-carreira-ti/">Carreira</a>
          <a href="/tutorial/">Tutorial</a>
          <a href="/flashcards">Flashcards</a>
          <a href="/digitacao">Digitação</a>
          <a href="/sobre/">Sobre</a>
          <a href="/privacidade/">Privacidade</a>
          <a href="/termos/">Termos de Uso</a>
          <a href="/contato/">Contato</a>
          <a href="#cookies" data-open-cookie-preferences>Gerenciar cookies</a>
        </nav>
      </div>
    </div>
  </footer>

  <script>
    (function () {
      'use strict';

      var CATEGORY_LABELS = {
        all: 'todas as categorias',
        estrategia: 'Estratégia & Editais',
        lgpd: 'LGPD & Segurança',
        bd: 'Banco de Dados & Redes',
        code: 'Java / Python / Lógica',
        itil: 'ITIL / COBIT / Gestão'
      };

      var filterButtons = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
      var cards = Array.prototype.slice.call(document.querySelectorAll('.article-card'));
      var resultsStatus = document.getElementById('results-status');
      var activeCategory = 'all';

      function applyFilter(category) {
        activeCategory = category;
        var visibleCount = 0;

        cards.forEach(function (card) {
          var matches = category === 'all' || card.getAttribute('data-category') === category;
          card.classList.toggle('is-hidden', !matches);
          if (matches) visibleCount += 1;
        });

        filterButtons.forEach(function (btn) {
          var isSelected = btn.getAttribute('data-category') === category;
          btn.classList.toggle('is-active', isSelected);
          btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        });

        var suffix = visibleCount === 1 ? 'artigo' : 'artigos';
        if (category === 'all') {
          resultsStatus.textContent = 'Exibindo ' + visibleCount + ' ' + suffix;
        } else {
          resultsStatus.textContent = 'Exibindo ' + visibleCount + ' ' + suffix + ' em ' + CATEGORY_LABELS[category];
        }
      }

      filterButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var selected = btn.getAttribute('data-category');
          if (selected !== 'all' && selected === activeCategory) {
            applyFilter('all');
          } else {
            applyFilter(selected);
          }
        });
      });
    })();
  </script>
  <script src="/cookie-banner.js" defer></script>
</body>
</html>
`;
}

function renderRedirects() {
  return `# Consolidação do subdomínio padrão Netlify para o domínio canônico (sem afetar Deploy Previews ou Branch Deploys)
https://flashconcursoti.netlify.app/*   https://flashconcursoti.com.br/:splat   301!
http://flashconcursoti.netlify.app/*    https://flashconcursoti.com.br/:splat   301!

# Aliases e consolidação 301 (origem diferente do destino — sem risco de loop)
/politica-de-privacidade   /privacidade/         301!
/termos-de-uso             /termos/              301!
/concursos                 /concursos-abertos/   301!
/cadernos                  /guias/               301!
/home                      /                     301!
/estudar                   /flashcards           301!
/praticar                  /flashcards           301!
/aprenda-digitacao         /digitacao            301!
/teclado                   /digitacao            301!
/cursos                    /preparatorios        301!

# Rotas interativas SPA com HTML inicial próprio gerado no build (status 200)
/flashcards                /flashcards.html      200
/flashcards/               /flashcards.html      200
/digitacao                 /digitacao.html       200
/digitacao/                /digitacao.html       200
/preparatorios             /preparatorios.html   200
/preparatorios/            /preparatorios.html   200

# Nota Netlify:
# As páginas estáticas (/blog/, /blog/<slug>/, /guias/, /guias/<slug>/, /sobre/, /privacidade/, /termos/, /contato/, /concursos-abertos/, /concursos/<slug>/, /analise-provas/, /simulados/, /guia-carreira-ti/, /tutorial/, /stories/)
# possuem seus próprios arquivos HTML e são servidas nativamente com HTTP 200.
# Regras "/rota /rota/ 301!" causam loop infinito de redirecionamento no Netlify porque a correspondência ignora a barra final.

# Página 404 real para rotas inexistentes (evita soft-404 com conteúdo da home)
/*                         /404.html             404
`;
}

function renderSitemap(articles) {
  let concursosLastMod = TODAY;
  const concursosJsonPath = path.join(PUBLIC_DIR, 'data', 'concursos-abertos.json');
  if (fs.existsSync(concursosJsonPath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(concursosJsonPath, 'utf8'));
      if (parsed?.updatedAt) concursosLastMod = parsed.updatedAt;
    } catch {
      // fallback to TODAY
    }
  }

  const blogLastMod = articles
    .map((a) => a.updatedAt || '2026-12-04')
    .sort()
    .slice(-1)[0] || '2026-12-17';

  // Datas reais de última alteração das páginas estáticas (evita alterar <lastmod> sem mudança real)
  const STATIC_LASTMOD = {
    tutorial: '2026-12-21',
    guiaCarreira: '2026-12-29',
    guias: '2026-12-21',
    guiasSub: '2026-12-29',
    spaPrerender: '2026-12-29',
    orgaosEAnalise: '2026-12-29',
    sobre: '2026-12-29',
    institucional: '2026-12-17',
  };

  const blogEntries = articles
    .map(
      (a) => `  <url>
    <loc>https://flashconcursoti.com.br/blog/${a.slug}/</loc>
    <lastmod>${a.updatedAt || '2026-12-04'}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>`
    )
    .join('\n');

  // Web Stories derivadas (/stories/*) e /preparatorios permanecem acessíveis para usuários,
  // mas ficam fora do sitemap.xml (noindex, follow) para preservar a densidade editorial do domínio.

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
  <url>
    <loc>https://flashconcursoti.com.br/</loc>
    <lastmod>${concursosLastMod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://flashconcursoti.com.br/tutorial/</loc>
    <lastmod>${STATIC_LASTMOD.tutorial}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
    <video:video>
      <video:thumbnail_loc>https://i.ytimg.com/vi/PxpO3M3OknQ/maxresdefault.jpg</video:thumbnail_loc>
      <video:title>Flash Concurso TI - Estude 20 min por dia e lembre na prova | Concurso TI</video:title>
      <video:description>Tour explicativo oficial pela plataforma gratuita Flash Concurso TI: como estudar 20 minutos por dia combinando flashcards com repetição espaçada (SRS), treino de digitação de código e conceitos, blog técnico com macetes e cadernos teóricos para FGV, Cebraspe e Cesgranrio.</video:description>
      <video:player_loc>https://www.youtube.com/embed/PxpO3M3OknQ</video:player_loc>
      <video:publication_date>2026-12-07T10:00:00-03:00</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
      <video:live>no</video:live>
    </video:video>
  </url>
  <url>
    <loc>https://flashconcursoti.com.br/concursos-abertos/</loc>
    <lastmod>${concursosLastMod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.95</priority>
  </url>
  <url>
    <loc>https://flashconcursoti.com.br/concursos/mpu-tecnico-tecnologia-informacao-comunicacao-2025/</loc>
    <lastmod>${STATIC_LASTMOD.orgaosEAnalise}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://flashconcursoti.com.br/concursos/tcu-auditor-federal-controle-externo-tecnologia-informacao-2025/</loc>
    <lastmod>${STATIC_LASTMOD.orgaosEAnalise}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://flashconcursoti.com.br/concursos/tj-pe-tecnico-judiciario-tecnologia-informacao-2025/</loc>
    <lastmod>${STATIC_LASTMOD.orgaosEAnalise}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://flashconcursoti.com.br/concursos/policia-federal-agente-policia-federal-2025/</loc>
    <lastmod>${STATIC_LASTMOD.orgaosEAnalise}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://flashconcursoti.com.br/analise-provas/</loc>
    <lastmod>${STATIC_LASTMOD.orgaosEAnalise}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://flashconcursoti.com.br/simulados/</loc>
    <lastmod>${STATIC_LASTMOD.orgaosEAnalise}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://flashconcursoti.com.br/guia-carreira-ti/</loc>
    <lastmod>${STATIC_LASTMOD.guiaCarreira}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.95</priority>
  </url>
  <url>
    <loc>https://flashconcursoti.com.br/flashcards</loc>
    <lastmod>${STATIC_LASTMOD.spaPrerender}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://flashconcursoti.com.br/digitacao</loc>
    <lastmod>${STATIC_LASTMOD.spaPrerender}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://flashconcursoti.com.br/blog/</loc>
    <lastmod>${blogLastMod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.95</priority>
  </url>
${blogEntries}
  <url>
    <loc>https://flashconcursoti.com.br/guias/</loc>
    <lastmod>${STATIC_LASTMOD.guias}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://flashconcursoti.com.br/guias/iso-27002-2022/</loc>
    <lastmod>${STATIC_LASTMOD.guiasSub}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://flashconcursoti.com.br/guias/lgpd-concursos/</loc>
    <lastmod>${STATIC_LASTMOD.guiasSub}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://flashconcursoti.com.br/guias/itil4-cobit2019/</loc>
    <lastmod>${STATIC_LASTMOD.guiasSub}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://flashconcursoti.com.br/sobre/</loc>
    <lastmod>${STATIC_LASTMOD.sobre}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://flashconcursoti.com.br/privacidade/</loc>
    <lastmod>${STATIC_LASTMOD.institucional}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://flashconcursoti.com.br/termos/</loc>
    <lastmod>${STATIC_LASTMOD.institucional}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://flashconcursoti.com.br/contato/</loc>
    <lastmod>${STATIC_LASTMOD.institucional}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
`;
}

function syncHomeIndexBlogLinks(articles) {
  const indexPath = path.join(ROOT, 'index.html');
  if (!fs.existsSync(indexPath)) return false;
  const html = fs.readFileSync(indexPath, 'utf8');
  const startMarker = '<!-- BLOG_LINKS_START -->';
  const endMarker = '<!-- BLOG_LINKS_END -->';
  const startIdx = html.indexOf(startMarker);
  const endIdx = html.indexOf(endMarker);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) return false;

  const listItems = articles
    .map(
      (a) =>
        `            <li><a href="/blog/${escapeHtml(a.slug)}/" class="text-indigo-400 hover:text-indigo-300 underline-offset-2 hover:underline">${escapeHtml(a.title)}</a></li>`
    )
    .join('\n');

  const replacement = `${startMarker}\n          <ul class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs text-slate-300 list-disc pl-5">\n${listItems}\n          </ul>\n          ${endMarker}`;
  const updated = html.slice(0, startIdx) + replacement + html.slice(endIdx + endMarker.length);
  fs.writeFileSync(indexPath, updated, 'utf8');
  return true;
}

async function main() {
  const {
    BLOG_ARTICLES,
    BLOG_CATEGORIES,
    BLOG_AUTHOR,
    formatBlogDateBR,
    getEffectiveContinueStudying,
    getCategoryCtaLabels,
  } = await loadBlogModule();
  const articlesMap = new Map(BLOG_ARTICLES.map((a) => [a.slug, a]));

  fs.mkdirSync(BLOG_DIR, { recursive: true });

  for (const article of BLOG_ARTICLES) {
    const dir = path.join(BLOG_DIR, article.slug);
    fs.mkdirSync(dir, { recursive: true });
    const coverPublicPath = resolvePublicCoverPath(article);
    const html = renderArticleHtml(
      article,
      articlesMap,
      BLOG_CATEGORIES,
      BLOG_AUTHOR,
      formatBlogDateBR,
      coverPublicPath,
      getEffectiveContinueStudying,
      getCategoryCtaLabels
    );
    fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
  }

  fs.writeFileSync(
    path.join(BLOG_DIR, 'index.html'),
    renderBlogIndexHtml(BLOG_ARTICLES, BLOG_CATEGORIES, BLOG_AUTHOR),
    'utf8'
  );
  fs.writeFileSync(path.join(PUBLIC_DIR, '_redirects'), renderRedirects(BLOG_ARTICLES), 'utf8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), renderSitemap(BLOG_ARTICLES), 'utf8');
  const syncedHome = syncHomeIndexBlogLinks(BLOG_ARTICLES);

  console.log(
    `Generated ${BLOG_ARTICLES.length} static blog article pages + blog index + _redirects + sitemap.xml${
      syncedHome ? ' + index.html blog links synced' : ''
    }`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
