#!/usr/bin/env node
/**
 * Gera HTML inicial próprio (pós-build do Vite) para as rotas interativas SPA
 * que não possuem página estática independente em `public/` (/flashcards, /digitacao, /preparatorios).
 *
 * Preserva integralmente os bundles gerados pelo Vite, Consent Mode v2, GA4, AdSense e Ahrefs,
 * trocando apenas title, meta description, canonical, Open Graph, Twitter Card, H1 e texto inicial.
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const BASE_INDEX_PATH = path.join(DIST_DIR, 'index.html');
const SITE_ORIGIN = 'https://flashconcursoti.com.br';

if (!fs.existsSync(BASE_INDEX_PATH)) {
  console.error('[prerender-spa] dist/index.html não encontrado. Execute "vite build" antes.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(BASE_INDEX_PATH, 'utf8');

const SPA_ROUTES = [
  {
    outputFile: 'flashcards.html',
    title: 'Flashcards de TI com Repetição Espaçada (SRS) Grátis',
    description:
      'Pratique com flashcards gratuitos de TI para concursos FGV, Cebraspe e Cesgranrio usando repetição espaçada (SRS) em LGPD, Cloud, SQL e Java.',
    canonical: `${SITE_ORIGIN}/flashcards`,
    h1: 'Flashcards de TI com Repetição Espaçada (SRS) para Concursos',
    intro:
      'Revise os temas mais cobrados em provas de Tecnologia da Informação (Segurança da Informação, ISO/IEC 27002, LGPD, ITIL 4, COBIT 2019, Bancos de Dados, Engenharia de Software e Linguagens) com sessões diárias de repetição espaçada.',
  },
  {
    outputFile: 'digitacao.html',
    title: 'Treinar Digitando Código e Conceitos para Concursos TI',
    description:
      'Pratique digitação técnica em Java, Python, SQL, Linux e termos de concursos de TI para ganhar velocidade e memorizar junto com flashcards SRS.',
    canonical: `${SITE_ORIGIN}/digitacao`,
    h1: 'Treino de Digitação de Código e Conceitos para Concursos de TI',
    intro:
      'Fixe sintaxe, comandos e conceitos de SQL, Python, Java, Linux, Docker e Kubernetes praticando com digitação guiada focada em provas de Tecnologia da Informação.',
  },
  {
    outputFile: 'preparatorios.html',
    title: 'Melhores Cursos Preparatórios para Concursos de TI',
    description:
      'Compare cursos preparatórios e materiais recomendados para concursos públicos de TI e combine teoria completa com revisão diária em flashcards.',
    canonical: `${SITE_ORIGIN}/preparatorios`,
    h1: 'Cursos Preparatórios e Materiais Recomendados para Concursos de TI',
    intro:
      'Compare opções de materiais preparatórios para concursos públicos de Tecnologia da Informação e combine o estudo teórico com revisão ativa diária nos flashcards SRS.',
  },
];

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderRouteHtml(template, route) {
  const safeTitle = escapeText(route.title);
  const safeTitleAttr = escapeAttr(route.title);
  const safeDescAttr = escapeAttr(route.description);
  const safeCanonical = escapeAttr(route.canonical);
  const safeH1 = escapeText(route.h1);
  const safeIntro = escapeText(route.intro);

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDescAttr}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitleAttr}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDescAttr}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:alt" content="${safeTitleAttr}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitleAttr}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDescAttr}" />`
  );
  html = html.replace(
    /<h1([^>]*)>[\s\S]*?<\/h1>/i,
    `<h1$1>\n              ${safeH1}\n            </h1>`
  );
  html = html.replace(
    /(<h1[^>]*>[\s\S]*?<\/h1>\s*<p[^>]*>)[\s\S]*?(<\/p>)/i,
    `$1\n              ${safeIntro}\n            $2`
  );

  return html;
}

for (const route of SPA_ROUTES) {
  const rendered = renderRouteHtml(baseHtml, route);
  const outPath = path.join(DIST_DIR, route.outputFile);
  fs.writeFileSync(outPath, rendered, 'utf8');
  console.log(`[prerender-spa] Gerado dist/${route.outputFile} -> ${route.canonical}`);
}
