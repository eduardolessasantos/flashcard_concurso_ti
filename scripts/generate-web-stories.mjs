#!/usr/bin/env node
/**
 * Gerador automático de Google Web Stories (AMP) para o Flash Concurso TI.
 *
 * Fontes de dados:
 * - public/data/concursos-abertos.json (atualizado diariamente pelo GitHub Actions)
 * - src/data/blogArticlesData.ts (artigos técnicos do blog)
 *
 * Artefatos gerados:
 * - public/assets/stories/publisher-logo-192.png (192x192 PNG opaco exigido pelo AMP/Discover)
 * - public/assets/stories/poster-*.jpg (capas verticais 720x1280 JPEG otimizadas)
 * - public/stories/<slug>.html (Web Stories AMP independentes e válidas)
 * - public/stories/index.html (vitrine estática indexável listando todas as Web Stories)
 * - public/data/web-stories.json (manifesto usado pelo sitemap.xml e pela SPA React)
 */

import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { transform } from 'esbuild';
import {
  SOCIAL_SAME_AS_URLS,
  renderTailwindFooterSocialHtml,
} from './lib/social-channels.mjs';
import { CURRENT_YEAR_BR } from './lib/current-year.mjs';

const ROOT = process.cwd();
const SITE_ORIGIN = 'https://flashconcursoti.com.br';
const PUBLIC_DIR = path.join(ROOT, 'public');
const STORIES_DIR = path.join(PUBLIC_DIR, 'stories');
const STORIES_ASSETS_DIR = path.join(PUBLIC_DIR, 'assets', 'stories');
const BLOG_COVERS_DIR = path.join(PUBLIC_DIR, 'assets', 'blog-covers');
const CONCURSOS_JSON_PATH = path.join(PUBLIC_DIR, 'data', 'concursos-abertos.json');
const BLOG_DATA_PATH = path.join(ROOT, 'src', 'data', 'blogArticlesData.ts');
const STORIES_MANIFEST_PATH = path.join(PUBLIC_DIR, 'data', 'web-stories.json');
const PUBLISHER_LOGO_FILENAME = 'publisher-logo-192.png';
const PUBLISHER_LOGO_URL = `${SITE_ORIGIN}/assets/stories/${PUBLISHER_LOGO_FILENAME}`;

const POSTER_WIDTH = 720;
const POSTER_HEIGHT = 1280;

function getTodayBrazilIso() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

const TODAY = getTodayBrazilIso();

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function slugify(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

function truncateText(value, maxLength) {
  const clean = String(value ?? '')
    .replace(/\s+/g, ' ')
    .trim();
  if (clean.length <= maxLength) return clean;
  const slice = clean.slice(0, maxLength - 1);
  const lastSpace = slice.lastIndexOf(' ');
  const cut = lastSpace > maxLength * 0.6 ? slice.slice(0, lastSpace) : slice;
  return `${cut.replace(/[,;:\-–—]+$/, '').trim()}…`;
}

function toIsoDateTime(dateStr) {
  const clean = String(dateStr || TODAY).trim();
  if (/^\d{4}-\d{2}-\d{2}T/.test(clean)) return clean;
  if (/^\d{4}-\d{2}-\d{2}$/.test(clean)) return `${clean}T09:00:00-03:00`;
  return `${TODAY}T09:00:00-03:00`;
}

function formatDateBR(dateStr) {
  const clean = String(dateStr || TODAY).trim();
  const match = clean.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return clean;
  return `${match[3]}/${match[2]}/${match[1]}`;
}

async function loadBlogModule() {
  const rawTs = fs.readFileSync(BLOG_DATA_PATH, 'utf8');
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

function loadConcursosData() {
  if (!fs.existsSync(CONCURSOS_JSON_PATH)) {
    return { updatedAt: TODAY, updatedAtLabel: formatDateBR(TODAY), concursos: [] };
  }
  return JSON.parse(fs.readFileSync(CONCURSOS_JSON_PATH, 'utf8'));
}

function resolveArticleImageSource(article) {
  // Prefer already copied public cover, fallback to src/assets/images relative path
  const publicJpg = path.join(BLOG_COVERS_DIR, `${article.slug}.jpg`);
  if (fs.existsSync(publicJpg)) return publicJpg;
  if (article.image && typeof article.image === 'string') {
    const srcPath = path.resolve(path.dirname(BLOG_DATA_PATH), article.image);
    if (fs.existsSync(srcPath)) return srcPath;
  }
  return null;
}

function buildPosterOverlaySvg(accentHex, secondaryHex) {
  return Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${POSTER_WIDTH}" height="${POSTER_HEIGHT}" viewBox="0 0 ${POSTER_WIDTH} ${POSTER_HEIGHT}">
  <defs>
    <linearGradient id="vignette" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#020617" stop-opacity="0.72" />
      <stop offset="35%" stop-color="#020617" stop-opacity="0.30" />
      <stop offset="68%" stop-color="#020617" stop-opacity="0.70" />
      <stop offset="100%" stop-color="#020617" stop-opacity="0.96" />
    </linearGradient>
    <radialGradient id="glowTop" cx="85%" cy="14%" r="45%">
      <stop offset="0%" stop-color="${accentHex}" stop-opacity="0.38" />
      <stop offset="100%" stop-color="${accentHex}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="glowBottom" cx="15%" cy="85%" r="50%">
      <stop offset="0%" stop-color="${secondaryHex}" stop-opacity="0.26" />
      <stop offset="100%" stop-color="${secondaryHex}" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="${POSTER_WIDTH}" height="${POSTER_HEIGHT}" fill="url(#vignette)" />
  <rect width="${POSTER_WIDTH}" height="${POSTER_HEIGHT}" fill="url(#glowTop)" />
  <rect width="${POSTER_WIDTH}" height="${POSTER_HEIGHT}" fill="url(#glowBottom)" />
  <rect x="28" y="28" width="${POSTER_WIDTH - 56}" height="${POSTER_HEIGHT - 56}" rx="28" fill="none" stroke="#ffffff" stroke-opacity="0.14" stroke-width="2" />
</svg>
`);
}

function buildFallbackBackdropSvg(accentHex, secondaryHex) {
  return Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${POSTER_WIDTH}" height="${POSTER_HEIGHT}" viewBox="0 0 ${POSTER_WIDTH} ${POSTER_HEIGHT}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f172a" />
      <stop offset="50%" stop-color="#111c3a" />
      <stop offset="100%" stop-color="#020617" />
    </linearGradient>
    <radialGradient id="orb1" cx="20%" cy="22%" r="48%">
      <stop offset="0%" stop-color="${accentHex}" stop-opacity="0.45" />
      <stop offset="100%" stop-color="${accentHex}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="orb2" cx="84%" cy="76%" r="50%">
      <stop offset="0%" stop-color="${secondaryHex}" stop-opacity="0.35" />
      <stop offset="100%" stop-color="${secondaryHex}" stop-opacity="0" />
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#94a3b8" stroke-opacity="0.09" stroke-width="1" />
    </pattern>
  </defs>
  <rect width="${POSTER_WIDTH}" height="${POSTER_HEIGHT}" fill="url(#bg)" />
  <rect width="${POSTER_WIDTH}" height="${POSTER_HEIGHT}" fill="url(#grid)" />
  <rect width="${POSTER_WIDTH}" height="${POSTER_HEIGHT}" fill="url(#orb1)" />
  <rect width="${POSTER_WIDTH}" height="${POSTER_HEIGHT}" fill="url(#orb2)" />
</svg>
`);
}

async function generatePublisherLogo() {
  fs.mkdirSync(STORIES_ASSETS_DIR, { recursive: true });
  const srcFavicon = path.join(PUBLIC_DIR, 'favicon.png');
  const outPath = path.join(STORIES_ASSETS_DIR, PUBLISHER_LOGO_FILENAME);

  if (fs.existsSync(srcFavicon)) {
    await sharp(srcFavicon)
      .resize(192, 192, { fit: 'cover' })
      .flatten({ background: '#0f172a' })
      .png({ compressionLevel: 9 })
      .toFile(outPath);
  } else {
    const svg = Buffer.from(`
      <svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="0 0 192 192">
        <rect width="192" height="192" fill="#4f46e5" />
        <text x="96" y="120" text-anchor="middle" font-family="sans-serif" font-size="78" font-weight="900" fill="#ffffff">FC</text>
      </svg>
    `);
    await sharp(svg).png().toFile(outPath);
  }
}

async function generatePortraitPoster({ sourceImagePath, outputFilename, accentHex, secondaryHex }) {
  fs.mkdirSync(STORIES_ASSETS_DIR, { recursive: true });
  const outPath = path.join(STORIES_ASSETS_DIR, outputFilename);
  const overlaySvg = buildPosterOverlaySvg(accentHex, secondaryHex);

  if (sourceImagePath && fs.existsSync(sourceImagePath)) {
    await sharp(sourceImagePath)
      .resize(POSTER_WIDTH, POSTER_HEIGHT, { fit: 'cover', position: 'attention' })
      .composite([{ input: overlaySvg, blend: 'over' }])
      .jpeg({ quality: 82, progressive: true, mozjpeg: true })
      .toFile(outPath);
  } else {
    const fallbackSvg = buildFallbackBackdropSvg(accentHex, secondaryHex);
    await sharp(fallbackSvg)
      .composite([{ input: overlaySvg, blend: 'over' }])
      .jpeg({ quality: 84, progressive: true, mozjpeg: true })
      .toFile(outPath);
  }

  return `/assets/stories/${outputFilename}`;
}

const AMP_BOILERPLATE = `<style amp-boilerplate>body{-webkit-animation:-amp-start 8s steps(1,end) 0s 1 normal both;-moz-animation:-amp-start 8s steps(1,end) 0s 1 normal both;-ms-animation:-amp-start 8s steps(1,end) 0s 1 normal both;animation:-amp-start 8s steps(1,end) 0s 1 normal both}@-webkit-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-moz-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-ms-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-o-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}</style><noscript><style amp-boilerplate>body{-webkit-animation:none;-moz-animation:none;-ms-animation:none;animation:none}</style></noscript>`;

function buildAmpCustomCss(accentHex, secondaryHex) {
  return `
    amp-story {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #f8fafc;
    }
    amp-story-page {
      background-color: #020617;
    }
    .bg-solid {
      background: linear-gradient(155deg, #0f172a 0%, #091229 52%, #020617 100%);
    }
    .bg-accent {
      background: radial-gradient(circle at 85% 12%, ${accentHex}44 0%, transparent 45%),
                  radial-gradient(circle at 12% 88%, ${secondaryHex}33 0%, transparent 48%),
                  linear-gradient(160deg, #0f172a 0%, #020617 100%);
    }
    .cover-layer {
      align-content: end;
      padding: 28px 24px 44px;
    }
    .content-layer {
      align-content: center;
      padding: 44px 22px 68px;
    }
    .top-bar {
      align-content: start;
      padding: 26px 22px 0;
    }
    .brand-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .brand-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(2, 6, 23, 0.78);
      border: 1px solid rgba(148, 163, 184, 0.28);
      border-radius: 999px;
      padding: 6px 12px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: #e2e8f0;
    }
    .brand-dot {
      width: 8px;
      height: 8px;
      border-radius: 999px;
      background: ${accentHex};
      display: inline-block;
    }
    .slide-num {
      font-size: 11px;
      font-weight: 700;
      color: #94a3b8;
      background: rgba(15, 23, 42, 0.78);
      border: 1px solid rgba(148, 163, 184, 0.22);
      border-radius: 999px;
      padding: 5px 10px;
    }
    .kicker {
      display: inline-block;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: ${accentHex};
      margin-bottom: 10px;
    }
    .card {
      background: rgba(15, 23, 42, 0.88);
      border: 1px solid rgba(148, 163, 184, 0.22);
      border-radius: 20px;
      padding: 22px;
    }
    .card-highlight {
      background: rgba(15, 23, 42, 0.92);
      border: 1px solid ${accentHex}66;
      border-radius: 20px;
      padding: 22px;
    }
    h1 {
      font-size: 27px;
      line-height: 1.18;
      font-weight: 800;
      color: #ffffff;
      margin: 0 0 12px;
    }
    h2 {
      font-size: 22px;
      line-height: 1.22;
      font-weight: 800;
      color: #ffffff;
      margin: 0 0 12px;
    }
    p {
      font-size: 15px;
      line-height: 1.48;
      color: #cbd5e1;
      margin: 0;
    }
    .lead {
      font-size: 16px;
      line-height: 1.45;
      color: #e2e8f0;
    }
    .meta-strip {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 14px;
    }
    .chip {
      display: inline-block;
      background: rgba(30, 41, 59, 0.92);
      border: 1px solid rgba(148, 163, 184, 0.28);
      border-radius: 999px;
      padding: 6px 12px;
      font-size: 12px;
      font-weight: 700;
      color: #f8fafc;
    }
    .chip-accent {
      background: ${accentHex}26;
      border: 1px solid ${accentHex}66;
      color: #f8fafc;
    }
    .facts-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-top: 14px;
    }
    .fact-box {
      background: rgba(2, 6, 23, 0.72);
      border: 1px solid rgba(148, 163, 184, 0.18);
      border-radius: 14px;
      padding: 12px;
    }
    .fact-label {
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #94a3b8;
      margin-bottom: 4px;
    }
    .fact-value {
      font-size: 14px;
      font-weight: 800;
      color: #ffffff;
      line-height: 1.25;
    }
    .list-stack {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-top: 12px;
    }
    .list-item {
      background: rgba(2, 6, 23, 0.72);
      border-left: 3px solid ${accentHex};
      border-radius: 10px;
      padding: 11px 13px;
    }
    .list-title {
      font-size: 13px;
      font-weight: 800;
      color: #ffffff;
      margin-bottom: 3px;
    }
    .list-desc {
      font-size: 13px;
      line-height: 1.4;
      color: #cbd5e1;
    }
    .macete-box {
      background: ${accentHex}20;
      border: 1px solid ${accentHex}66;
      border-radius: 14px;
      padding: 14px 16px;
      margin-bottom: 14px;
      font-size: 16px;
      font-weight: 800;
      line-height: 1.35;
      color: #ffffff;
    }
    .answer-box {
      margin-top: 14px;
      background: rgba(16, 185, 129, 0.16);
      border: 1px solid rgba(16, 185, 129, 0.45);
      border-radius: 14px;
      padding: 12px 14px;
    }
    .answer-title {
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #34d399;
      margin-bottom: 4px;
    }
    .answer-text {
      font-size: 13px;
      line-height: 1.4;
      color: #ecfdf5;
    }
    .cta-note {
      margin-top: 14px;
      font-size: 12px;
      font-weight: 700;
      color: ${accentHex};
    }
  `;
}

function renderAmpStoryDocument({
  slug,
  storyTitle,
  metaTitle,
  metaDescription,
  posterPath,
  posterAlt,
  datePublished,
  dateModified,
  schemaType,
  accentHex,
  secondaryHex,
  pagesHtml,
}) {
  const canonicalUrl = `${SITE_ORIGIN}/stories/${slug}.html`;
  const posterAbsoluteUrl = `${SITE_ORIGIN}${posterPath}`;

  const ldJson = {
    '@context': 'https://schema.org',
    '@type': schemaType,
    headline: truncateText(storyTitle, 110),
    description: truncateText(metaDescription, 160),
    image: [posterAbsoluteUrl],
    datePublished: toIsoDateTime(datePublished),
    dateModified: toIsoDateTime(dateModified),
    inLanguage: 'pt-BR',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    author: {
      '@type': 'Organization',
      name: 'Flash Concurso TI',
      url: `${SITE_ORIGIN}/`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Flash Concurso TI',
      url: `${SITE_ORIGIN}/`,
      sameAs: SOCIAL_SAME_AS_URLS,
      logo: {
        '@type': 'ImageObject',
        url: PUBLISHER_LOGO_URL,
        width: 192,
        height: 192,
      },
    },
  };

  return `<!doctype html>
<html amp lang="pt-BR">
<head>
  <meta charset="utf-8">
  <title>${escapeHtml(metaTitle)}</title>
  <meta name="viewport" content="width=device-width,minimum-scale=1,initial-scale=1">
  <meta name="description" content="${escapeHtml(truncateText(metaDescription, 158))}">
  <meta name="robots" content="noindex, follow, max-image-preview:large">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  <link rel="icon" type="image/png" href="/favicon.png">
  <meta property="og:type" content="article">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="Flash Concurso TI">
  <meta property="og:title" content="${escapeHtml(metaTitle)}">
  <meta property="og:description" content="${escapeHtml(truncateText(metaDescription, 158))}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:image" content="${escapeHtml(posterAbsoluteUrl)}">
  <meta property="og:image:width" content="${POSTER_WIDTH}">
  <meta property="og:image:height" content="${POSTER_HEIGHT}">
  <meta property="og:image:alt" content="${escapeHtml(posterAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(metaTitle)}">
  <meta name="twitter:description" content="${escapeHtml(truncateText(metaDescription, 158))}">
  <meta name="twitter:image" content="${escapeHtml(posterAbsoluteUrl)}">
  <script async src="https://cdn.ampproject.org/v0.js"></script>
  <script async custom-element="amp-story" src="https://cdn.ampproject.org/v0/amp-story-1.0.js"></script>
  <script type="application/ld+json">${JSON.stringify(ldJson)}</script>
  ${AMP_BOILERPLATE}
  <style amp-custom>${buildAmpCustomCss(accentHex, secondaryHex)}</style>
</head>
<body>
  <amp-story standalone
    title="${escapeHtml(storyTitle)}"
    publisher="Flash Concurso TI"
    publisher-logo-src="${escapeHtml(PUBLISHER_LOGO_URL)}"
    poster-portrait-src="${escapeHtml(posterAbsoluteUrl)}">
${pagesHtml}
  </amp-story>
</body>
</html>
`;
}

function renderConcursoStoryPages(concurso, posterPath, updatedAtLabel) {
  const posterAbsoluteUrl = `${SITE_ORIGIN}${posterPath}`;
  const materias = (concurso.materiasDestaque || []).slice(0, 3);
  const resumoCurto = truncateText(concurso.resumoEditorial, 172);
  const coverTitle = truncateText(`${concurso.orgao} — ${concurso.cargo}`, 72);
  const targetUrl = `${SITE_ORIGIN}/concursos-abertos/`;

  const materiasHtml = (materias.length ? materias : ['Engenharia de Software', 'Bancos de Dados', 'Segurança da Informação'])
    .map(
      (mat, idx) => `          <div class="list-item">
            <div class="list-title">Prioridade #${idx + 1}</div>
            <div class="list-desc">${escapeHtml(mat)}</div>
          </div>`
    )
    .join('\n');

  return `    <!-- Slide 1: Capa -->
    <amp-story-page id="capa">
      <amp-story-grid-layer template="fill">
        <amp-img src="${escapeHtml(posterAbsoluteUrl)}" width="${POSTER_WIDTH}" height="${POSTER_HEIGHT}" layout="responsive" alt="${escapeHtml(`${concurso.orgao} - ${concurso.cargo}`)}"></amp-img>
      </amp-story-grid-layer>
      <amp-story-grid-layer template="vertical" class="top-bar">
        <div class="brand-row">
          <span class="brand-pill"><span class="brand-dot"></span>Concurso de TI</span>
          <span class="slide-num">1 / 5</span>
        </div>
      </amp-story-grid-layer>
      <amp-story-grid-layer template="vertical" class="cover-layer">
        <div class="card-highlight" animate-in="fly-in-bottom" animate-in-duration="0.45s">
          <span class="kicker">${escapeHtml(concurso.status || 'Edital em Destaque')} · ${escapeHtml(concurso.uf || 'Nacional')}</span>
          <h1>${escapeHtml(coverTitle)}</h1>
          <p class="lead">${escapeHtml(truncateText(`Remuneração: ${concurso.salario || 'Conforme edital'} · ${concurso.vagas || 'Vagas para TI'}.`, 145))}</p>
          <div class="meta-strip">
            <span class="chip chip-accent">Atualizado em ${escapeHtml(updatedAtLabel)}</span>
          </div>
        </div>
      </amp-story-grid-layer>
    </amp-story-page>

    <!-- Slide 2: Raio-X do Edital -->
    <amp-story-page id="dados">
      <amp-story-grid-layer template="fill"><div class="bg-accent"></div></amp-story-grid-layer>
      <amp-story-grid-layer template="vertical" class="top-bar">
        <div class="brand-row">
          <span class="brand-pill"><span class="brand-dot"></span>Raio-X do Edital</span>
          <span class="slide-num">2 / 5</span>
        </div>
      </amp-story-grid-layer>
      <amp-story-grid-layer template="vertical" class="content-layer">
        <div class="card" animate-in="fade-in" animate-in-duration="0.4s">
          <span class="kicker">Principais Dados</span>
          <h2>${escapeHtml(truncateText(concurso.orgao, 56))}</h2>
          <div class="facts-grid">
            <div class="fact-box">
              <div class="fact-label">Salário</div>
              <div class="fact-value">${escapeHtml(truncateText(concurso.salario || 'Ver edital', 28))}</div>
            </div>
            <div class="fact-box">
              <div class="fact-label">Banca</div>
              <div class="fact-value">${escapeHtml(truncateText(concurso.banca || 'A definir', 28))}</div>
            </div>
            <div class="fact-box">
              <div class="fact-label">Vagas</div>
              <div class="fact-value">${escapeHtml(truncateText(concurso.vagas || 'Ver edital', 32))}</div>
            </div>
            <div class="fact-box">
              <div class="fact-label">Inscrições</div>
              <div class="fact-value">${escapeHtml(truncateText(concurso.prazoInscricao || 'Ver edital', 28))}</div>
            </div>
          </div>
        </div>
      </amp-story-grid-layer>
    </amp-story-page>

    <!-- Slide 3: Resumo Estratégico -->
    <amp-story-page id="resumo">
      <amp-story-grid-layer template="fill"><div class="bg-solid"></div></amp-story-grid-layer>
      <amp-story-grid-layer template="vertical" class="top-bar">
        <div class="brand-row">
          <span class="brand-pill"><span class="brand-dot"></span>Análise Editorial</span>
          <span class="slide-num">3 / 5</span>
        </div>
      </amp-story-grid-layer>
      <amp-story-grid-layer template="vertical" class="content-layer">
        <div class="card-highlight" animate-in="fly-in-bottom" animate-in-duration="0.45s">
          <span class="kicker">Por que vale acompanhar</span>
          <h2>${escapeHtml(truncateText(concurso.cargo, 56))}</h2>
          <p class="lead">${escapeHtml(resumoCurto)}</p>
          <div class="meta-strip">
            <span class="chip">Abrangência: ${escapeHtml(concurso.uf || 'Nacional')}</span>
            <span class="chip">${escapeHtml(concurso.status || 'Aberto')}</span>
          </div>
        </div>
      </amp-story-grid-layer>
    </amp-story-page>

    <!-- Slide 4: Matérias Prioritárias -->
    <amp-story-page id="materias">
      <amp-story-grid-layer template="fill"><div class="bg-accent"></div></amp-story-grid-layer>
      <amp-story-grid-layer template="vertical" class="top-bar">
        <div class="brand-row">
          <span class="brand-pill"><span class="brand-dot"></span>O que estudar</span>
          <span class="slide-num">4 / 5</span>
        </div>
      </amp-story-grid-layer>
      <amp-story-grid-layer template="vertical" class="content-layer">
        <div class="card" animate-in="fade-in" animate-in-duration="0.4s">
          <span class="kicker">Foco de Revisão</span>
          <h2>Matérias em destaque</h2>
          <div class="list-stack">
${materiasHtml}
          </div>
        </div>
      </amp-story-grid-layer>
    </amp-story-page>

    <!-- Slide 5: Chamada para o Radar Completo -->
    <amp-story-page id="cta">
      <amp-story-grid-layer template="fill">
        <amp-img src="${escapeHtml(posterAbsoluteUrl)}" width="${POSTER_WIDTH}" height="${POSTER_HEIGHT}" layout="responsive" alt="${escapeHtml(`Flash Concurso TI - ${concurso.orgao}`)}"></amp-img>
      </amp-story-grid-layer>
      <amp-story-grid-layer template="vertical" class="top-bar">
        <div class="brand-row">
          <span class="brand-pill"><span class="brand-dot"></span>Flash Concurso TI</span>
          <span class="slide-num">5 / 5</span>
        </div>
      </amp-story-grid-layer>
      <amp-story-grid-layer template="vertical" class="cover-layer">
        <div class="card-highlight" animate-in="fly-in-bottom" animate-in-duration="0.45s">
          <span class="kicker">Treine 20 min por dia</span>
          <h2>Confira o radar completo e estude grátis</h2>
          <p>Veja o link do edital, artigos relacionados e comece a revisar ${escapeHtml(concurso.topicoRecomendado || 'TI')} com flashcards SRS.</p>
          <p class="cta-note">Deslize ou toque abaixo para abrir ↓</p>
        </div>
      </amp-story-grid-layer>
      <amp-story-page-outlink layout="nodisplay" theme="light">
        <a href="${escapeHtml(targetUrl)}">Ver concursos abertos</a>
      </amp-story-page-outlink>
    </amp-story-page>`;
}

function renderBlogStoryPages(article, categoryMeta, posterPath) {
  const posterAbsoluteUrl = `${SITE_ORIGIN}${posterPath}`;
  const targetUrl = `${SITE_ORIGIN}/blog/${article.slug}/`;
  const introText = truncateText(
    (article.introParagraphs && article.introParagraphs[0]) || article.seo?.description || '',
    168
  );

  // Extract up to 3 concise comparison points from tableRows or first section bullets
  const comparisonItems = [];
  if (Array.isArray(article.tableRows) && article.tableRows.length > 0) {
    for (const row of article.tableRows.slice(0, 3)) {
      const title = truncateText(row[0] || '', 44);
      const rest = row.slice(1).filter(Boolean).join(' · ');
      const desc = truncateText(rest, 96);
      if (title && desc) {
        comparisonItems.push({ title, desc });
      }
    }
  }
  if (comparisonItems.length === 0 && Array.isArray(article.sections)) {
    for (const sec of article.sections.slice(0, 3)) {
      comparisonItems.push({
        title: truncateText(sec.heading, 46),
        desc: truncateText((sec.paragraphs && sec.paragraphs[0]) || '', 96),
      });
    }
  }

  const listItemsHtml = comparisonItems
    .slice(0, 3)
    .map(
      (item) => `          <div class="list-item">
            <div class="list-title">${escapeHtml(item.title)}</div>
            <div class="list-desc">${escapeHtml(item.desc)}</div>
          </div>`
    )
    .join('\n');

  const correctOption = (article.questionOptions || []).find((opt) => opt.correta);
  const quizStatement = truncateText(article.questionStatement || article.conclusionText, 145);
  const quizAnswer = correctOption
    ? truncateText(`${correctOption.letra}) ${correctOption.texto}`, 115)
    : truncateText(article.conclusionText, 130);

  return `    <!-- Slide 1: Capa -->
    <amp-story-page id="capa">
      <amp-story-grid-layer template="fill">
        <amp-img src="${escapeHtml(posterAbsoluteUrl)}" width="${POSTER_WIDTH}" height="${POSTER_HEIGHT}" layout="responsive" alt="${escapeHtml(article.imageAlt || article.title)}"></amp-img>
      </amp-story-grid-layer>
      <amp-story-grid-layer template="vertical" class="top-bar">
        <div class="brand-row">
          <span class="brand-pill"><span class="brand-dot"></span>${escapeHtml(categoryMeta.label)}</span>
          <span class="slide-num">1 / 5</span>
        </div>
      </amp-story-grid-layer>
      <amp-story-grid-layer template="vertical" class="cover-layer">
        <div class="card-highlight" animate-in="fly-in-bottom" animate-in-duration="0.45s">
          <span class="kicker">Macete de Prova · ${escapeHtml(article.level)}</span>
          <h1>${escapeHtml(truncateText(article.title, 74))}</h1>
          <p class="lead">${escapeHtml(truncateText(article.cardMacete || article.articleMacete, 130))}</p>
          <div class="meta-strip">
            <span class="chip chip-accent">${escapeHtml(article.readingTime || '5 min de leitura')}</span>
          </div>
        </div>
      </amp-story-grid-layer>
    </amp-story-page>

    <!-- Slide 2: Regra de Ouro / Macete -->
    <amp-story-page id="macete">
      <amp-story-grid-layer template="fill"><div class="bg-accent"></div></amp-story-grid-layer>
      <amp-story-grid-layer template="vertical" class="top-bar">
        <div class="brand-row">
          <span class="brand-pill"><span class="brand-dot"></span>Regra de Ouro</span>
          <span class="slide-num">2 / 5</span>
        </div>
      </amp-story-grid-layer>
      <amp-story-grid-layer template="vertical" class="content-layer">
        <div class="card" animate-in="fade-in" animate-in-duration="0.4s">
          <span class="kicker">Guarde para a Prova</span>
          <div class="macete-box">${escapeHtml(truncateText(article.articleMacete || article.cardMacete, 120))}</div>
          <p>${escapeHtml(introText)}</p>
        </div>
      </amp-story-grid-layer>
    </amp-story-page>

    <!-- Slide 3: Comparativo Rápido -->
    <amp-story-page id="pontos">
      <amp-story-grid-layer template="fill"><div class="bg-solid"></div></amp-story-grid-layer>
      <amp-story-grid-layer template="vertical" class="top-bar">
        <div class="brand-row">
          <span class="brand-pill"><span class="brand-dot"></span>Resumo Visual</span>
          <span class="slide-num">3 / 5</span>
        </div>
      </amp-story-grid-layer>
      <amp-story-grid-layer template="vertical" class="content-layer">
        <div class="card" animate-in="fly-in-bottom" animate-in-duration="0.45s">
          <span class="kicker">Pontos-Chave</span>
          <h2>${escapeHtml(truncateText(article.tableTitle || 'O que mais cai em prova', 54))}</h2>
          <div class="list-stack">
${listItemsHtml}
          </div>
        </div>
      </amp-story-grid-layer>
    </amp-story-page>

    <!-- Slide 4: Questão Comentada -->
    <amp-story-page id="questao">
      <amp-story-grid-layer template="fill"><div class="bg-accent"></div></amp-story-grid-layer>
      <amp-story-grid-layer template="vertical" class="top-bar">
        <div class="brand-row">
          <span class="brand-pill"><span class="brand-dot"></span>Como cai na banca</span>
          <span class="slide-num">4 / 5</span>
        </div>
      </amp-story-grid-layer>
      <amp-story-grid-layer template="vertical" class="content-layer">
        <div class="card" animate-in="fade-in" animate-in-duration="0.4s">
          <span class="kicker">${escapeHtml(truncateText(article.questionBancaStyle || 'Questão Estilo Banca', 48))}</span>
          <p class="lead">${escapeHtml(quizStatement)}</p>
          <div class="answer-box">
            <div class="answer-title">Gabarito Comentado</div>
            <div class="answer-text">${escapeHtml(quizAnswer)}</div>
          </div>
        </div>
      </amp-story-grid-layer>
    </amp-story-page>

    <!-- Slide 5: Ler Artigo Completo -->
    <amp-story-page id="cta">
      <amp-story-grid-layer template="fill">
        <amp-img src="${escapeHtml(posterAbsoluteUrl)}" width="${POSTER_WIDTH}" height="${POSTER_HEIGHT}" layout="responsive" alt="${escapeHtml(article.title)}"></amp-img>
      </amp-story-grid-layer>
      <amp-story-grid-layer template="vertical" class="top-bar">
        <div class="brand-row">
          <span class="brand-pill"><span class="brand-dot"></span>Flash Concurso TI</span>
          <span class="slide-num">5 / 5</span>
        </div>
      </amp-story-grid-layer>
      <amp-story-grid-layer template="vertical" class="cover-layer">
        <div class="card-highlight" animate-in="fly-in-bottom" animate-in-duration="0.45s">
          <span class="kicker">Aprofunde em 5 minutos</span>
          <h2>Veja a tabela completa e a explicação passo a passo</h2>
          <p>${escapeHtml(truncateText(article.conclusionText, 140))}</p>
          <p class="cta-note">Toque abaixo para ler o artigo completo ↓</p>
        </div>
      </amp-story-grid-layer>
      <amp-story-page-outlink layout="nodisplay" theme="light">
        <a href="${escapeHtml(targetUrl)}">Ler artigo completo</a>
      </amp-story-page-outlink>
    </amp-story-page>`;
}

function renderStoriesIndexHtml(manifest) {
  const concursosStories = manifest.stories.filter((s) => s.type === 'concurso');
  const blogStories = manifest.stories.filter((s) => s.type === 'blog');

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Web Stories de Concursos de TI e Macetes | Flash Concurso TI',
    description:
      'Explore Web Stories visuais e rápidas sobre concursos abertos de TI, salários, editais e macetes de estudo para FGV, Cebraspe e Cesgranrio.',
    url: `${SITE_ORIGIN}/stories/`,
    inLanguage: 'pt-BR',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: manifest.stories.length,
      itemListElement: manifest.stories.map((story, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${SITE_ORIGIN}${story.url}`,
        name: story.title,
      })),
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'Web Stories', item: `${SITE_ORIGIN}/stories/` },
    ],
  };

  const renderCard = (story) => `          <a
            href="${escapeHtml(story.url)}"
            class="group relative flex flex-col justify-end overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 aspect-[9/16] shadow-xl hover:border-indigo-500/60 transition-all"
          >
            <img
              src="${escapeHtml(story.poster)}"
              alt="${escapeHtml(story.title)}"
              width="360"
              height="640"
              loading="lazy"
              decoding="async"
              class="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-slate-950/15"></div>
            <div class="relative z-10 p-4 space-y-2">
              <div class="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider">
                <span class="px-2 py-0.5 rounded-full bg-indigo-600/90 text-white">${escapeHtml(story.badge)}</span>
                <span class="text-slate-300">${escapeHtml(story.slidesCount)} telas</span>
              </div>
              <h3 class="text-sm font-extrabold text-white leading-snug group-hover:text-indigo-300 transition-colors">
                ${escapeHtml(story.title)}
              </h3>
              <p class="text-[11px] text-slate-300 leading-relaxed line-clamp-2">
                ${escapeHtml(story.subtitle)}
              </p>
              <span class="inline-flex items-center gap-1 text-[11px] font-bold text-sky-400 pt-1">
                Abrir Web Story →
              </span>
            </div>
          </a>`;

  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Web Stories de Concursos de TI e Macetes | Flash Concurso TI</title>
    <link rel="icon" type="image/png" sizes="256x256" href="/favicon.png" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
    <link rel="shortcut icon" href="/favicon.ico" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <meta
      name="description"
      content="Acompanhe Web Stories visuais sobre concursos abertos de TI, salários, editais e macetes técnicos em 5 telas para revisar no celular com o Flash Concurso TI."
    />
    <meta name="robots" content="noindex, follow" />
    <link rel="canonical" href="${SITE_ORIGIN}/stories/" />

    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:site_name" content="Flash Concurso TI" />
    <meta property="og:title" content="Web Stories de Concursos de TI e Macetes | Flash Concurso TI" />
    <meta
      property="og:description"
      content="Acompanhe Web Stories visuais sobre concursos abertos de TI, salários, editais e macetes técnicos em 5 telas para revisar no celular com o Flash Concurso TI."
    />
    <meta property="og:url" content="${SITE_ORIGIN}/stories/" />
    <meta property="og:image" content="${SITE_ORIGIN}/og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Web Stories de Concursos de TI e Macetes | Flash Concurso TI" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Web Stories de Concursos de TI e Macetes | Flash Concurso TI" />
    <meta
      name="twitter:description"
      content="Acompanhe Web Stories visuais sobre concursos abertos de TI, salários, editais e macetes técnicos em 5 telas para revisar no celular com o Flash Concurso TI."
    />
    <meta name="twitter:image" content="${SITE_ORIGIN}/og-image.png" />

    <!-- Google Consent Mode v2 (LGPD) & Analytics (GA4) -->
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
    </script>
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-B91XT5E6VF"></script>
    <script>
      gtag('js', new Date());
      gtag('config', 'G-B91XT5E6VF');
    </script>

    <script type="application/ld+json">${JSON.stringify(itemListSchema)}</script>
    <script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>

    <link rel="stylesheet" href="/static-pages.css" />
    <script src="https://analytics.ahrefs.com/analytics.js" data-key="THq8uJlMN5chU0tufthFnA" async></script>
  </head>
  <body class="bg-slate-950 text-slate-200 font-sans min-h-screen flex flex-col antialiased">
    <header class="border-b border-slate-800 bg-slate-900/90 backdrop-blur px-4 sm:px-6 py-3 sticky top-0 z-40">
      <div class="max-w-6xl mx-auto flex flex-col gap-2.5">
        <div class="flex items-center justify-between gap-3">
          <a href="/" class="flex items-center gap-2.5 text-white font-bold text-base sm:text-lg hover:text-indigo-400 transition-colors">
            <span class="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-black text-xs text-white shrink-0">FC</span>
            <span>Flash Concurso TI</span>
          </a>
          <nav class="hidden md:flex items-center gap-4 text-xs font-medium text-slate-300" aria-label="Navegação principal">
            <a href="/" class="hover:text-white transition-colors">Início</a>
            <a href="/concursos-abertos/" class="hover:text-white transition-colors">Concursos Abertos</a>
            <a href="/blog/" class="hover:text-white transition-colors">Blog</a>
            <a href="/guias/" class="hover:text-white transition-colors">Cadernos</a>
            <a href="/analise-provas/" class="hover:text-white transition-colors">Análise de Provas</a>
            <a href="/simulados/" class="hover:text-white transition-colors">Simulados</a>
            <a href="/guia-carreira-ti/" class="hover:text-white transition-colors">Carreira</a>
            <a href="/sobre/" class="hover:text-white transition-colors">Sobre</a>
          </nav>
          <a href="/flashcards" class="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-colors whitespace-nowrap">
            Praticar Flashcards
          </a>
        </div>
        <nav class="flex md:hidden items-center gap-3 overflow-x-auto pb-1 text-xs font-medium text-slate-300 border-t border-slate-800/70 pt-2" aria-label="Navegação rápida mobile">
          <a href="/" class="whitespace-nowrap hover:text-white">Início</a>
          <a href="/concursos-abertos/" class="whitespace-nowrap hover:text-white">Concursos</a>
          <a href="/blog/" class="whitespace-nowrap hover:text-white">Blog</a>
          <a href="/guias/" class="whitespace-nowrap hover:text-white">Cadernos</a>
          <a href="/analise-provas/" class="whitespace-nowrap hover:text-white">Provas</a>
          <a href="/simulados/" class="whitespace-nowrap hover:text-white">Simulados</a>
          <a href="/guia-carreira-ti/" class="whitespace-nowrap hover:text-white">Carreira</a>
          <a href="/sobre/" class="whitespace-nowrap hover:text-white">Sobre</a>
        </nav>
      </div>
    </header>

    <main class="max-w-6xl mx-auto w-full min-w-0 px-4 sm:px-6 py-8 sm:py-10 flex-1 space-y-10">
      <div class="space-y-3">
        <nav aria-label="Breadcrumb" class="text-xs text-slate-400 flex items-center gap-2">
          <a href="/" class="hover:text-white transition-colors">Início</a>
          <span aria-hidden="true">/</span>
          <span class="text-indigo-400 font-semibold">Web Stories</span>
        </nav>
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="space-y-2 max-w-3xl">
            <h1 class="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Web Stories de Concursos de TI e Macetes Rápidos
            </h1>
            <p class="text-sm sm:text-base text-slate-300 leading-relaxed">
              Resumos visuais em tela cheia (5 telas cada) gerados automaticamente a partir dos <strong class="text-white">editais abertos de TI</strong> e dos <strong class="text-white">artigos técnicos do blog</strong>. Ideal para revisar em 60 segundos no celular.
            </p>
          </div>
          <div class="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
            <p class="font-bold text-white">${manifest.stories.length} Web Stories publicadas</p>
            <p class="text-slate-400">Atualizado em ${escapeHtml(manifest.updatedAtLabel)}</p>
          </div>
        </div>
      </div>

      ${
        concursosStories.length > 0
          ? `<!-- Seção 1: Concursos Abertos -->
      <section class="space-y-4">
        <div class="flex flex-wrap items-end justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <p class="text-[11px] font-bold uppercase tracking-wider text-emerald-400">Radar Diário em Stories</p>
            <h2 class="text-xl sm:text-2xl font-bold text-white">Concursos Abertos de TI (${concursosStories.length})</h2>
          </div>
          <a href="/concursos-abertos/" class="text-xs font-semibold text-indigo-400 hover:text-indigo-300">
            Ver painel completo de editais →
          </a>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
${concursosStories.map(renderCard).join('\n')}
        </div>
      </section>`
          : `<section class="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 flex flex-wrap items-center justify-between gap-4">
        <div class="space-y-1">
          <p class="text-[11px] font-bold uppercase tracking-wider text-emerald-400">Radar Diário</p>
          <h2 class="text-lg font-bold text-white">Acompanhe os editais de TI no painel principal</h2>
          <p class="text-xs text-slate-300">Os editais abertos e previstos são atualizados com filtros e fontes oficiais na página pilar de Concursos Abertos.</p>
        </div>
        <a href="/concursos-abertos/" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold whitespace-nowrap">
          Abrir Radar de Concursos →
        </a>
      </section>`
      }

      <!-- Seção 2: Artigos e Macetes do Blog -->
      <section class="space-y-4">
        <div class="flex flex-wrap items-end justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <p class="text-[11px] font-bold uppercase tracking-wider text-indigo-400">Revisão Relâmpago</p>
            <h2 class="text-xl sm:text-2xl font-bold text-white">Artigos e Macetes do Blog (${blogStories.length})</h2>
          </div>
          <a href="/blog/" class="text-xs font-semibold text-indigo-400 hover:text-indigo-300">
            Ver todos os artigos do blog →
          </a>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
${blogStories.map(renderCard).join('\n')}
        </div>
      </section>
    </main>

    <footer class="border-t border-slate-800 bg-slate-900/90 py-8 px-6 text-xs text-slate-400">
      <div class="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="space-y-3">
          <p>© <span data-current-year>${CURRENT_YEAR_BR}</span> Flash Concurso TI. Todos os direitos reservados.</p>
${renderTailwindFooterSocialHtml('footer', '          ')}
        </div>
        <div class="flex flex-wrap gap-4">
          <a href="/concursos-abertos/" class="hover:text-white">Concursos Abertos</a>
          <a href="/blog/" class="hover:text-white">Blog</a>
          <a href="/guias/" class="hover:text-white">Cadernos Teóricos</a>
          <a href="/analise-provas/" class="hover:text-white">Análise de Provas</a>
          <a href="/simulados/" class="hover:text-white">Simulados</a>
          <a href="/guia-carreira-ti/" class="hover:text-white">Guia de Carreira</a>
          <a href="/tutorial/" class="hover:text-white">Tutorial</a>
          <a href="/sobre/" class="hover:text-white">Sobre</a>
          <a href="/privacidade/" class="hover:text-white">Privacidade</a>
          <a href="/termos/" class="hover:text-white">Termos de Uso</a>
          <a href="/contato/" class="hover:text-white">Contato</a>
          <a href="#cookies" data-open-cookie-preferences class="hover:text-white">Gerenciar cookies</a>
        </div>
      </div>
    </footer>
    <script src="/cookie-banner.js" defer></script>
  </body>
</html>
`;
}

function cleanupStaleFiles(dir, expectedFilenames, matcher) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir)) {
    if (!matcher(entry)) continue;
    if (!expectedFilenames.has(entry)) {
      fs.rmSync(path.join(dir, entry), { force: true });
    }
  }
}

async function main() {
  fs.mkdirSync(STORIES_DIR, { recursive: true });
  fs.mkdirSync(STORIES_ASSETS_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(STORIES_MANIFEST_PATH), { recursive: true });

  await generatePublisherLogo();

  const concursosData = loadConcursosData();
  const { BLOG_ARTICLES, BLOG_CATEGORIES } = await loadBlogModule();
  const articlesBySlug = new Map(BLOG_ARTICLES.map((a) => [a.slug, a]));

  const generatedStories = [];
  const expectedStoryHtmlFiles = new Set(['index.html']);
  const expectedAssetFiles = new Set([PUBLISHER_LOGO_FILENAME]);

  // 1. Web Stories voláteis de concursos desativadas por padrão (evita churn diário de 404s e cards rasos com placeholders).
  // Mantemos apenas as Web Stories perenes vinculadas aos artigos completos do blog (acessíveis em /stories/, fora do sitemap).
  const enableConcursoStories = process.env.ENABLE_CONCURSO_WEB_STORIES === 'true';
  const concursoPalettes = [
    ['#10b981', '#6366f1'],
    ['#38bdf8', '#6366f1'],
    ['#818cf8', '#10b981'],
    ['#f59e0b', '#6366f1'],
  ];

  for (const [idx, concurso] of (enableConcursoStories ? concursosData.concursos || [] : []).entries()) {
    const baseSlug = slugify(concurso.id || `${concurso.orgao}-${concurso.cargo}`);
    const slug = `concurso-${baseSlug}`;
    const posterFilename = `poster-${slug}.jpg`;
    const [accentHex, secondaryHex] = concursoPalettes[idx % concursoPalettes.length];

    let sourceImg = null;
    for (const relSlug of concurso.artigosRelacionados || []) {
      const relArticle = articlesBySlug.get(relSlug);
      if (relArticle) {
        const candidate = resolveArticleImageSource(relArticle);
        if (candidate) {
          sourceImg = candidate;
          break;
        }
      }
    }
    if (!sourceImg && BLOG_ARTICLES[idx % BLOG_ARTICLES.length]) {
      sourceImg = resolveArticleImageSource(BLOG_ARTICLES[idx % BLOG_ARTICLES.length]);
    }

    const posterPath = await generatePortraitPoster({
      sourceImagePath: sourceImg,
      outputFilename: posterFilename,
      accentHex,
      secondaryHex,
    });

    const storyTitle = `${concurso.orgao} — ${concurso.cargo}`;
    const metaTitle = truncateText(`${concurso.orgao} (${concurso.cargo}) — Web Story | Flash Concurso TI`, 68);
    const metaDescription = `Resumo visual do concurso ${concurso.orgao} para ${concurso.cargo}: salário ${concurso.salario || 'conforme edital'}, banca ${concurso.banca || 'a definir'}, vagas e matérias de TI.`;

    const pagesHtml = renderConcursoStoryPages(
      concurso,
      posterPath,
      concursosData.updatedAtLabel || formatDateBR(TODAY)
    );
    const html = renderAmpStoryDocument({
      slug,
      storyTitle,
      metaTitle,
      metaDescription,
      posterPath,
      posterAlt: `${concurso.orgao} - ${concurso.cargo}`,
      datePublished: concursosData.updatedAt || TODAY,
      dateModified: concursosData.updatedAt || TODAY,
      schemaType: 'NewsArticle',
      accentHex,
      secondaryHex,
      pagesHtml,
    });

    const htmlFilename = `${slug}.html`;
    fs.writeFileSync(path.join(STORIES_DIR, htmlFilename), html, 'utf8');
    expectedStoryHtmlFiles.add(htmlFilename);
    expectedAssetFiles.add(posterFilename);

    generatedStories.push({
      slug,
      type: 'concurso',
      title: storyTitle,
      subtitle: `${concurso.salario || 'Conforme edital'} · ${concurso.banca || 'Banca a definir'} · ${concurso.uf || 'Nacional'}`,
      badge: concurso.status || 'Concurso TI',
      category: concurso.uf || 'Nacional',
      url: `/stories/${htmlFilename}`,
      targetUrl: '/concursos-abertos/',
      poster: posterPath,
      updatedAt: concursosData.updatedAt || TODAY,
      slidesCount: 5,
    });
  }

  // 2. Gerar Web Stories para Artigos do Blog
  const blogCategoryPalettes = {
    estrategia: ['#06b6d4', '#6366f1'],
    lgpd: ['#3b82f6', '#8b5cf6'],
    bd: ['#10b981', '#0ea5e9'],
    code: ['#f97316', '#6366f1'],
    itil: ['#a855f7', '#3b82f6'],
  };

  for (const article of BLOG_ARTICLES) {
    const slug = slugify(article.slug);
    const posterFilename = `poster-${slug}.jpg`;
    const categoryMeta = BLOG_CATEGORIES[article.category] || {
      label: 'TI para Concursos',
      color: '#6366f1',
    };
    const [accentHex, secondaryHex] = blogCategoryPalettes[article.category] || ['#6366f1', '#06b6d4'];
    const sourceImg = resolveArticleImageSource(article);

    const posterPath = await generatePortraitPoster({
      sourceImagePath: sourceImg,
      outputFilename: posterFilename,
      accentHex,
      secondaryHex,
    });

    const metaTitle = truncateText(`${article.title} — Web Story | Flash Concurso TI`, 68);
    const metaDescription = article.seo?.description
      ? truncateText(`Web Story (5 telas): ${article.seo.description}`, 158)
      : `Web Story com macete de prova sobre ${article.title}: resumo em 5 telas e questão comentada para concursos de TI.`;

    const pagesHtml = renderBlogStoryPages(article, categoryMeta, posterPath);
    const html = renderAmpStoryDocument({
      slug,
      storyTitle: article.title,
      metaTitle,
      metaDescription,
      posterPath,
      posterAlt: article.imageAlt || article.title,
      datePublished: article.publishedAt || article.updatedAt || '2026-12-01',
      dateModified: article.updatedAt || TODAY,
      schemaType: 'Article',
      accentHex,
      secondaryHex,
      pagesHtml,
    });

    const htmlFilename = `${slug}.html`;
    fs.writeFileSync(path.join(STORIES_DIR, htmlFilename), html, 'utf8');
    expectedStoryHtmlFiles.add(htmlFilename);
    expectedAssetFiles.add(posterFilename);

    generatedStories.push({
      slug,
      type: 'blog',
      title: article.title,
      subtitle: truncateText(article.cardMacete || article.articleMacete, 95),
      badge: categoryMeta.label,
      category: article.category,
      url: `/stories/${htmlFilename}`,
      targetUrl: `/blog/${article.slug}/`,
      poster: posterPath,
      updatedAt: article.updatedAt || TODAY,
      slidesCount: 5,
    });
  }

  // Limpar arquivos antigos de concursos que saíram do radar
  cleanupStaleFiles(STORIES_DIR, expectedStoryHtmlFiles, (name) => name.endsWith('.html'));
  cleanupStaleFiles(STORIES_ASSETS_DIR, expectedAssetFiles, (name) => name.startsWith('poster-') && name.endsWith('.jpg'));

  const manifest = {
    updatedAt: TODAY,
    updatedAtLabel: formatDateBR(TODAY),
    total: generatedStories.length,
    concursosCount: generatedStories.filter((s) => s.type === 'concurso').length,
    blogCount: generatedStories.filter((s) => s.type === 'blog').length,
    publisherLogo: `/assets/stories/${PUBLISHER_LOGO_FILENAME}`,
    stories: generatedStories,
  };

  fs.writeFileSync(STORIES_MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  fs.writeFileSync(path.join(STORIES_DIR, 'index.html'), renderStoriesIndexHtml(manifest), 'utf8');

  console.log(
    `[web-stories] Geradas ${manifest.total} Web Stories AMP (${manifest.concursosCount} concursos + ${manifest.blogCount} artigos), capas 720x1280, manifesto e vitrine /stories/.`
  );
}

main().catch((err) => {
  console.error('[web-stories] Erro ao gerar Web Stories:', err);
  process.exit(1);
});
