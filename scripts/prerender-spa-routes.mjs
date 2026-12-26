#!/usr/bin/env node
/**
 * Gera HTML inicial próprio (pós-build do Vite) para as rotas interativas SPA
 * que não possuem página estática independente em `public/` (/flashcards, /digitacao, /preparatorios).
 *
 * Preserva integralmente os bundles gerados pelo Vite, Consent Mode v2, GA4, AdSense e Ahrefs,
 * substituindo title, meta description, canonical, Open Graph, Twitter Card e todo o conteúdo
 * inicial de <main> dentro de #seo-content para evitar vazamento de conteúdo da Home.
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
    breadcrumbLabel: 'Flashcards SRS',
    title: 'Flashcards de TI com Repetição Espaçada (SRS) Grátis',
    description:
      'Pratique com flashcards gratuitos de TI para concursos FGV, Cebraspe e Cesgranrio usando repetição espaçada (SRS) em LGPD, Cloud, SQL e Java.',
    canonical: `${SITE_ORIGIN}/flashcards`,
    h1: 'Flashcards de TI com Repetição Espaçada (SRS) para Concursos',
    intro:
      'Revise os temas mais cobrados em provas de Tecnologia da Informação (Segurança da Informação, ISO/IEC 27002, LGPD, ITIL 4, COBIT 2019, Bancos de Dados, Engenharia de Software e Linguagens) com sessões diárias de repetição espaçada.',
    highlightsTitle: 'Disciplinas disponíveis nos Flashcards SRS',
    highlights: [
      {
        title: 'Segurança da Informação & LGPD',
        text: 'ISO/IEC 27002:2022, criptografia simétrica e assimétrica, assinatura digital, ataques cibernéticos e princípios/bases legais da LGPD.',
      },
      {
        title: 'Governança & Gestão de TI',
        text: 'ITIL 4 (Sistema de Valor de Serviço, 4 dimensões e 34 práticas) e COBIT 2019 (domínios EDM, APO, BAI, DSS e MEA).',
      },
      {
        title: 'Banco de Dados, Cloud e Desenvolvimento',
        text: 'Normalização (1FN–BCNF), propriedades ACID, SQL, Cloud (IaaS/PaaS/SaaS), Java, Python, Docker e Kubernetes.',
      },
    ],
    links: [
      { href: `${SITE_ORIGIN}/concursos-abertos/`, label: 'Editais de TI abertos e previstos' },
      { href: `${SITE_ORIGIN}/guias/`, label: 'Cadernos Teóricos de TI' },
      { href: `${SITE_ORIGIN}/blog/`, label: 'Artigos rápidos com macetes' },
      { href: `${SITE_ORIGIN}/digitacao`, label: 'Treinar digitando código' },
      { href: `${SITE_ORIGIN}/simulados/`, label: 'Prática e questões comentadas' },
    ],
  },
  {
    outputFile: 'digitacao.html',
    breadcrumbLabel: 'Treino de Digitação',
    title: 'Treinar Digitando Código e Conceitos para Concursos TI',
    description:
      'Pratique digitação técnica em Java, Python, SQL, Linux e termos de concursos de TI para ganhar velocidade e memorizar junto com flashcards SRS.',
    canonical: `${SITE_ORIGIN}/digitacao`,
    h1: 'Treino de Digitação de Código e Conceitos para Concursos de TI',
    intro:
      'Fixe sintaxe, comandos e conceitos de SQL, Python, Java, Linux, Docker e Kubernetes praticando com digitação guiada focada em provas de Tecnologia da Informação.',
    highlightsTitle: 'Modos de prática disponíveis',
    highlights: [
      {
        title: 'Sintaxe de Linguagens e SQL',
        text: 'Treine comandos SQL (SELECT, JOIN, GROUP BY, CTEs), estruturas de dados em Python e coleções/anotações em Java sem depender de autocomplete.',
      },
      {
        title: 'Infraestrutura, Linux e Containers',
        text: 'Pratique comandos essenciais de Linux, Docker, Docker Compose, Kubernetes (kubectl) e redes para fixar parâmetros cobrados em prova.',
      },
      {
        title: 'Conceitos e Normas de TI',
        text: 'Combine digitação ativa de definições de LGPD, ITIL 4, COBIT 2019 e ISO/IEC 27002 com revisão nos flashcards SRS.',
      },
    ],
    links: [
      { href: `${SITE_ORIGIN}/flashcards`, label: 'Revisar nos Flashcards SRS' },
      { href: `${SITE_ORIGIN}/concursos-abertos/`, label: 'Radar de concursos de TI 2026' },
      { href: `${SITE_ORIGIN}/blog/`, label: 'Artigos técnicos e macetes' },
      { href: `${SITE_ORIGIN}/guias/`, label: 'Biblioteca de Cadernos Teóricos' },
      { href: `${SITE_ORIGIN}/analise-provas/`, label: 'Análise de provas FGV e Cebraspe' },
    ],
  },
  {
    outputFile: 'preparatorios.html',
    breadcrumbLabel: 'Cursos Preparatórios',
    title: 'Melhores Cursos Preparatórios para Concursos de TI',
    description:
      'Compare cursos preparatórios e materiais recomendados para concursos públicos de TI e combine teoria completa com revisão diária em flashcards.',
    canonical: `${SITE_ORIGIN}/preparatorios`,
    h1: 'Cursos Preparatórios e Materiais Recomendados para Concursos de TI',
    intro:
      'Compare opções de materiais preparatórios para concursos públicos de Tecnologia da Informação e combine o estudo teórico com revisão ativa diária nos flashcards SRS.',
    highlightsTitle: 'Como combinar teoria completa e revisão ativa',
    highlights: [
      {
        title: 'Base Teórica Estruturada',
        text: 'Avalie materiais completos em PDF e videoaulas voltados para as principais bancas (FGV, Cebraspe e Cesgranrio).',
      },
      {
        title: 'Retenção com Flashcards SRS',
        text: 'Transforme o estudo teórico em memória de longo prazo com sessões curtas diárias nos flashcards gratuitos da plataforma.',
      },
      {
        title: 'Acompanhamento de Editais',
        text: 'Cruze a escolha do material com os editais abertos e previstos para Analista e Auditor de Tecnologia da Informação.',
      },
    ],
    links: [
      { href: `${SITE_ORIGIN}/concursos-abertos/`, label: 'Concursos de TI abertos e previstos' },
      { href: `${SITE_ORIGIN}/guia-carreira-ti/`, label: 'Guia da carreira de TI pública' },
      { href: `${SITE_ORIGIN}/guias/`, label: 'Cadernos Teóricos gratuitos' },
      { href: `${SITE_ORIGIN}/blog/`, label: 'Blog de artigos rápidos de TI' },
      { href: `${SITE_ORIGIN}/flashcards`, label: 'Iniciar revisão em Flashcards SRS' },
    ],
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

function renderRouteSchemasLdJson(route) {
  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: route.title,
    description: route.description,
    url: route.canonical,
    inLanguage: 'pt-BR',
    isPartOf: {
      '@type': 'WebSite',
      name: 'Flash Concurso TI',
      url: `${SITE_ORIGIN}/`,
    },
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Início',
        item: `${SITE_ORIGIN}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: route.breadcrumbLabel,
        item: route.canonical,
      },
    ],
  };
  return (
    `  <script type="application/ld+json">\n${JSON.stringify(webPageSchema, null, 2)}\n  </script>\n` +
    `  <script type="application/ld+json">\n${JSON.stringify(breadcrumbSchema, null, 2)}\n  </script>\n`
  );
}

function renderRouteMain(route) {
  const cardsHtml = route.highlights
    .map(
      (item) => `              <div class="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
                <h3 class="text-base font-bold text-indigo-400">${escapeText(item.title)}</h3>
                <p class="text-sm text-slate-400">${escapeText(item.text)}</p>
              </div>`
    )
    .join('\n');

  const linksHtml = route.links
    .map(
      (link, idx) =>
        `              <a href="${escapeAttr(link.href)}" class="${
          idx === 0
            ? 'px-5 py-3 bg-indigo-600 text-white rounded-xl font-bold text-sm'
            : 'px-5 py-3 bg-slate-900 border border-slate-700 text-white rounded-xl font-bold text-sm'
        }">${escapeText(link.label)}</a>`
    )
    .join('\n');

  return `<main class="space-y-10">
          <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <a href="${SITE_ORIGIN}/" class="hover:text-white hover:underline">Início</a>
            <span aria-hidden="true">›</span>
            <span class="text-indigo-400 font-medium" aria-current="page">${escapeText(route.breadcrumbLabel)}</span>
          </nav>

          <section class="space-y-4">
            <h1 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              ${escapeText(route.h1)}
            </h1>
            <p class="text-base text-slate-300 leading-relaxed max-w-2xl">
              ${escapeText(route.intro)}
            </p>
            <div class="flex flex-wrap gap-3 pt-1">
${linksHtml}
            </div>
          </section>

          <section class="space-y-4">
            <h2 class="text-2xl font-bold text-white">${escapeText(route.highlightsTitle)}</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
${cardsHtml}
            </div>
          </section>
        </main>`;
}

function renderRouteHtml(template, route) {
  const safeTitle = escapeText(route.title);
  const safeTitleAttr = escapeAttr(route.title);
  const safeDescAttr = escapeAttr(route.description);
  const safeCanonical = escapeAttr(route.canonical);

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
  html = html.replace(/<\/head>/i, `${renderRouteSchemasLdJson(route)}</head>`);
  html = html.replace(/<main\b[^>]*>[\s\S]*?<\/main>/i, renderRouteMain(route));

  return html;
}

for (const route of SPA_ROUTES) {
  const rendered = renderRouteHtml(baseHtml, route);
  const outPath = path.join(DIST_DIR, route.outputFile);
  fs.writeFileSync(outPath, rendered, 'utf8');
  console.log(`[prerender-spa] Gerado dist/${route.outputFile} -> ${route.canonical}`);
}
