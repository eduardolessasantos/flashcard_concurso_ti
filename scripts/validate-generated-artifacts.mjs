#!/usr/bin/env node
/**
 * Validação pós-geração dos artefatos estáticos antes do commit/deploy no CI.
 * Garante integridade de JSON, HTML estático, JSON-LD, sitemap.xml e index.html.
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const errors = [];

function assert(condition, message) {
  if (!condition) {
    errors.push(message);
  }
}

function readText(relPath) {
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Arquivo obrigatório ausente: ${relPath}`);
    return null;
  }
  const content = fs.readFileSync(fullPath, 'utf8');
  if (!content.trim()) {
    errors.push(`Arquivo vazio: ${relPath}`);
    return null;
  }
  return content;
}

// 1. Validar public/data/concursos-abertos.json
let concursosCount = 0;
const concursosJsonRaw = readText('public/data/concursos-abertos.json');
if (concursosJsonRaw) {
  try {
    const data = JSON.parse(concursosJsonRaw);
    assert(
      typeof data.updatedAt === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(data.updatedAt),
      `updatedAt inválido em concursos-abertos.json: ${data.updatedAt}`
    );
    assert(
      typeof data.updatedAtLabel === 'string' && /^\d{2}\/\d{2}\/\d{4}$/.test(data.updatedAtLabel),
      `updatedAtLabel inválido em concursos-abertos.json: ${data.updatedAtLabel}`
    );
    assert(
      Array.isArray(data.panoramaEditorial) && data.panoramaEditorial.length >= 2,
      'panoramaEditorial precisa ter ao menos 2 parágrafos em concursos-abertos.json'
    );
    assert(
      Array.isArray(data.concursos) && data.concursos.length >= 4,
      `concursos-abertos.json deve conter ao menos 4 concursos (encontrados: ${data.concursos?.length ?? 0})`
    );

    if (Array.isArray(data.concursos)) {
      concursosCount = data.concursos.length;
      for (const [idx, item] of data.concursos.entries()) {
        assert(Boolean(item.id && item.orgao && item.cargo), `Concurso #${idx + 1} sem id/orgao/cargo`);
        assert(
          typeof item.resumoEditorial === 'string' && item.resumoEditorial.trim().length >= 30,
          `Concurso #${idx + 1} (${item.orgao || 'sem nome'}) com resumoEditorial muito curto`
        );
        try {
          const parsedUrl = new URL(item.linkEdital);
          assert(
            parsedUrl.protocol === 'https:' || parsedUrl.protocol === 'http:',
            `URL inválida em concurso #${idx + 1}: ${item.linkEdital}`
          );
        } catch {
          errors.push(`linkEdital malformado em concurso #${idx + 1}: ${item.linkEdital}`);
        }
      }
    }
  } catch (err) {
    errors.push(`JSON inválido em public/data/concursos-abertos.json: ${err.message}`);
  }
}

// 2. Validar public/concursos-abertos/index.html
const concursosHtml = readText('public/concursos-abertos/index.html');
if (concursosHtml) {
  assert(/^<!DOCTYPE html>/i.test(concursosHtml.trim()), 'public/concursos-abertos/index.html sem DOCTYPE');
  assert(/<title>[\s\S]+?<\/title>/i.test(concursosHtml), 'public/concursos-abertos/index.html sem <title>');
  assert(/<h1[\s>]/i.test(concursosHtml), 'public/concursos-abertos/index.html sem <h1>');
  assert(!/\b(undefined|NaN)\b/.test(concursosHtml), 'public/concursos-abertos/index.html contém undefined ou NaN');

  const cardMatches = concursosHtml.match(/<article class="card"[\s>]/g) || [];
  assert(
    cardMatches.length === concursosCount && concursosCount >= 4,
    `Contagem de cards HTML (${cardMatches.length}) difere do JSON (${concursosCount})`
  );

  const jsonLdMatch = concursosHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i);
  assert(Boolean(jsonLdMatch), 'public/concursos-abertos/index.html sem JSON-LD');
  if (jsonLdMatch) {
    try {
      const ld = JSON.parse(jsonLdMatch[1]);
      assert(ld['@type'] === 'CollectionPage', 'JSON-LD de concursos-abertos não é CollectionPage');
      assert(
        !jsonLdMatch[1].includes('news.google.com/rss/articles/'),
        'JSON-LD de concursos-abertos não deve conter URLs de redirect do Google News'
      );
    } catch (err) {
      errors.push(`JSON-LD inválido em public/concursos-abertos/index.html: ${err.message}`);
    }
  }
}

// 3. Validar public/sitemap.xml
const sitemapXml = readText('public/sitemap.xml');
if (sitemapXml) {
  assert(sitemapXml.trim().startsWith('<?xml version="1.0"'), 'public/sitemap.xml sem cabeçalho XML');
  assert(sitemapXml.includes('<urlset') && sitemapXml.includes('</urlset>'), 'public/sitemap.xml incompleto');
  assert(
    sitemapXml.includes('<loc>https://flashconcursoti.com.br/concursos-abertos/</loc>'),
    'public/sitemap.xml não lista /concursos-abertos/'
  );
  assert(
    sitemapXml.includes('<loc>https://flashconcursoti.com.br/blog/</loc>'),
    'public/sitemap.xml não lista /blog/'
  );
  assert(!/\b(undefined|NaN)\b/.test(sitemapXml), 'public/sitemap.xml contém undefined ou NaN');

  const lastModMatches = [...sitemapXml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)];
  assert(lastModMatches.length >= 10, `Poucas tags <lastmod> em public/sitemap.xml (${lastModMatches.length})`);
  for (const m of lastModMatches) {
    assert(/^\d{4}-\d{2}-\d{2}$/.test(m[1].trim()), `Data <lastmod> inválida no sitemap: ${m[1]}`);
  }
}

// 4. Validar public/blog/index.html, public/_redirects e index.html
const blogIndexHtml = readText('public/blog/index.html');
if (blogIndexHtml) {
  assert(/^<!DOCTYPE html>/i.test(blogIndexHtml.trim()), 'public/blog/index.html sem DOCTYPE');
  assert(/<h1[\s>]/i.test(blogIndexHtml), 'public/blog/index.html sem <h1>');
}

const redirectsTxt = readText('public/_redirects');
if (redirectsTxt) {
  assert(/\/concursos\s+\/concursos-abertos\/\s+301!/.test(redirectsTxt), 'public/_redirects sem 301 de /concursos para /concursos-abertos/');
  assert(/\/flashcards\s+\/flashcards\.html\s+200/.test(redirectsTxt), 'public/_redirects sem rewrite 200 explícito para /flashcards');
  assert(/\/\*\s+\/404\.html\s+404/.test(redirectsTxt), 'public/_redirects sem fallback 404 real (/* /404.html 404)');
}

const notFoundHtml = readText('public/404.html');
if (notFoundHtml) {
  assert(/noindex/i.test(notFoundHtml), 'public/404.html sem meta robots noindex');
  assert(/<h1[\s>]/i.test(notFoundHtml), 'public/404.html sem <h1>');
}

for (const priorityPage of [
  'public/analise-provas/index.html',
  'public/simulados/index.html',
  'public/concursos/mpu-tecnico-tecnologia-informacao-comunicacao-2025/index.html',
  'public/concursos/tcu-auditor-federal-controle-externo-tecnologia-informacao-2025/index.html',
  'public/concursos/tj-pe-tecnico-judiciario-tecnologia-informacao-2025/index.html',
  'public/concursos/policia-federal-agente-policia-federal-2025/index.html',
]) {
  const html = readText(priorityPage);
  if (html) {
    assert(/<title>[\s\S]+?<\/title>/i.test(html), `${priorityPage} sem <title>`);
    assert(/<link\s+rel="canonical"/i.test(html), `${priorityPage} sem canonical`);
    assert(/<h1[\s>]/i.test(html), `${priorityPage} sem <h1>`);
  }
}
if (sitemapXml) {
  assert(
    sitemapXml.includes('<loc>https://flashconcursoti.com.br/concursos/tj-pe-tecnico-judiciario-tecnologia-informacao-2025/</loc>'),
    'public/sitemap.xml não lista /concursos/tj-pe-tecnico-judiciario-tecnologia-informacao-2025/'
  );
  assert(
    sitemapXml.includes('<loc>https://flashconcursoti.com.br/concursos/policia-federal-agente-policia-federal-2025/</loc>'),
    'public/sitemap.xml não lista /concursos/policia-federal-agente-policia-federal-2025/'
  );
}

const rootIndexHtml = readText('index.html');
if (rootIndexHtml) {
  assert(
    rootIndexHtml.includes('<!-- BLOG_LINKS_START -->') &&
      rootIndexHtml.includes('<!-- BLOG_LINKS_END -->'),
    'index.html perdeu os marcadores BLOG_LINKS_START / BLOG_LINKS_END'
  );
  assert(
    !rootIndexHtml.includes('"@type": "VideoObject"'),
    'index.html não deve conter VideoObject global (evita vazamento em rotas SPA como /flashcards)'
  );
}

// 5. Validar página dedicada de exibição de vídeo (/tutorial/) e assets compartilhados
const tutorialHtml = readText('public/tutorial/index.html');
if (tutorialHtml) {
  assert(
    tutorialHtml.includes('"@type": "VideoObject"'),
    'public/tutorial/index.html sem schema VideoObject'
  );
  assert(
    tutorialHtml.includes('https://www.youtube.com/embed/PxpO3M3OknQ'),
    'public/tutorial/index.html sem iframe do vídeo tutorial'
  );
  assert(
    !tutorialHtml.includes('"contentUrl"'),
    'public/tutorial/index.html não deve usar contentUrl para embed do YouTube (use apenas embedUrl)'
  );
}
if (sitemapXml) {
  assert(
    sitemapXml.includes('<loc>https://flashconcursoti.com.br/tutorial/</loc>'),
    'public/sitemap.xml não lista /tutorial/'
  );
}
readText('public/static-pages.css');
readText('public/cookie-banner.js');

// 6. Validar Web Stories AMP (manifesto, vitrine /stories/, arquivos AMP, capas 720x1280 e sitemap)
let storiesCount = 0;
const storiesManifestRaw = readText('public/data/web-stories.json');
const storiesIndexHtml = readText('public/stories/index.html');
assert(
  fs.existsSync(path.join(ROOT, 'public/assets/stories/publisher-logo-192.png')),
  'Logo AMP obrigatório ausente: public/assets/stories/publisher-logo-192.png'
);

if (storiesIndexHtml) {
  assert(/^<!doctype html>/i.test(storiesIndexHtml.trim()), 'public/stories/index.html sem DOCTYPE');
  assert(/<h1[\s>]/i.test(storiesIndexHtml), 'public/stories/index.html sem <h1>');
  assert(
    storiesIndexHtml.includes('"@type":"CollectionPage"'),
    'public/stories/index.html sem schema CollectionPage'
  );
}

if (storiesManifestRaw) {
  try {
    const manifest = JSON.parse(storiesManifestRaw);
    assert(
      Array.isArray(manifest.stories) && manifest.stories.length >= 10,
      `public/data/web-stories.json deve listar ao menos 10 Web Stories (encontradas: ${manifest.stories?.length ?? 0})`
    );
    assert(
      manifest.concursosCount === concursosCount,
      `Web Stories de concursos (${manifest.concursosCount}) diferem de concursos-abertos.json (${concursosCount})`
    );

    if (Array.isArray(manifest.stories)) {
      storiesCount = manifest.stories.length;
      if (sitemapXml) {
        assert(
          sitemapXml.includes('<loc>https://flashconcursoti.com.br/stories/</loc>'),
          'public/sitemap.xml não lista /stories/'
        );
      }

      for (const story of manifest.stories) {
        const relHtml = `public${story.url}`;
        const relPoster = `public${story.poster}`;
        assert(fs.existsSync(path.join(ROOT, relPoster)), `Poster ausente para Web Story ${story.slug}: ${relPoster}`);

        const html = readText(relHtml);
        if (html) {
          assert(/<html\s+amp\s+lang="pt-BR">/i.test(html), `${relHtml} sem <html amp lang="pt-BR">`);
          assert(html.includes('https://cdn.ampproject.org/v0.js'), `${relHtml} sem AMP runtime v0.js`);
          assert(html.includes('https://cdn.ampproject.org/v0/amp-story-1.0.js'), `${relHtml} sem amp-story-1.0.js`);
          assert(html.includes('style amp-boilerplate'), `${relHtml} sem style amp-boilerplate`);
          assert(html.includes('style amp-custom'), `${relHtml} sem style amp-custom`);
          assert(html.includes('poster-portrait-src="https://flashconcursoti.com.br/assets/stories/'), `${relHtml} sem poster-portrait-src absoluto`);
          assert(html.includes('publisher-logo-src="https://flashconcursoti.com.br/assets/stories/publisher-logo-192.png"'), `${relHtml} sem publisher-logo-src`);
          assert(html.includes('<amp-story-page-outlink'), `${relHtml} sem amp-story-page-outlink`);
          assert(!html.includes('googletagmanager.com') && !html.includes('adsbygoogle.js') && !html.includes('cookie-banner.js'), `${relHtml} contém script proibido no formato AMP`);
          assert(!/\b(undefined|NaN)\b/.test(html), `${relHtml} contém undefined ou NaN`);

          const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i);
          assert(Boolean(ldMatch), `${relHtml} sem JSON-LD`);
          if (ldMatch) {
            try {
              const ld = JSON.parse(ldMatch[1]);
              assert(Boolean(ld.headline && ld.image && ld.publisher), `${relHtml} JSON-LD incompleto`);
            } catch (err) {
              errors.push(`JSON-LD inválido em ${relHtml}: ${err.message}`);
            }
          }
        }

        if (sitemapXml) {
          assert(
            sitemapXml.includes(`<loc>https://flashconcursoti.com.br${story.url}</loc>`),
            `public/sitemap.xml não lista Web Story ${story.url}`
          );
        }
      }
    }
  } catch (err) {
    errors.push(`JSON inválido em public/data/web-stories.json: ${err.message}`);
  }
}

if (errors.length > 0) {
  console.error('[validate] Falhas encontradas na validação pós-geração:');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `[validate] Todos os artefatos validados com sucesso (${concursosCount} concursos, ${storiesCount} Web Stories AMP, HTML estático, JSON-LD, sitemap.xml e blog OK).`
);
