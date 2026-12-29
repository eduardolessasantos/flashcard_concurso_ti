#!/usr/bin/env node
/**
 * Validação pós-geração dos artefatos estáticos antes do commit/deploy no CI.
 * Garante integridade de JSON, HTML estático, JSON-LD, sitemap.xml e index.html.
 */

import fs from 'node:fs';
import path from 'node:path';
import { isHollowPlaceholderItem, hasOwnTiSourceEvidence } from './concursos/reconcile.mjs';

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
      Array.isArray(data.concursos),
      'concursos-abertos.json deve conter array `concursos` válido (0 ou mais itens)'
    );

    if (Array.isArray(data.concursos)) {
      concursosCount = data.concursos.length;
      for (const [idx, item] of data.concursos.entries()) {
        assert(Boolean(item.id && item.orgao && item.cargo), `Concurso #${idx + 1} sem id/orgao/cargo`);
        assert(
          !(isHollowPlaceholderItem(item) && !hasOwnTiSourceEvidence(item)),
          `Concurso #${idx + 1} (${item.orgao || 'sem nome'}) é placeholder oco sem evidência de TI na fonte`
        );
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

        if (item.verificationStatus !== undefined) {
          assert(
            ['confirmed_official', 'confirmed_banca', 'unconfirmed'].includes(item.verificationStatus),
            `verificationStatus inválido em concurso #${idx + 1}: ${item.verificationStatus}`
          );
        }
        if (item.confidence !== undefined) {
          assert(
            typeof item.confidence === 'number' && item.confidence >= 0 && item.confidence <= 100,
            `confidence inválido em concurso #${idx + 1}: ${item.confidence}`
          );
        }
        for (const optUrlField of ['officialUrl', 'sourceUrl', 'evidenceUrl']) {
          if (item[optUrlField]) {
            try {
              const u = new URL(item[optUrlField]);
              assert(
                u.protocol === 'https:' || u.protocol === 'http:',
                `${optUrlField} inválido em concurso #${idx + 1}: ${item[optUrlField]}`
              );
            } catch {
              errors.push(`${optUrlField} malformado em concurso #${idx + 1}: ${item[optUrlField]}`);
            }
          }
        }
        if (item.dataQualityWarnings !== undefined) {
          assert(
            Array.isArray(item.dataQualityWarnings),
            `dataQualityWarnings deve ser array em concurso #${idx + 1}`
          );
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
    cardMatches.length === concursosCount,
    `Contagem de cards HTML (${cardMatches.length}) difere do JSON (${concursosCount})`
  );
  if (concursosCount === 0) {
    assert(
      concursosHtml.includes('id="radar-vazio"'),
      'public/concursos-abertos/index.html com 0 concursos precisa renderizar estado vazio editorial honesto (#radar-vazio)'
    );
  }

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
  assert(
    /https:\/\/flashconcursoti\.netlify\.app\/\*\s+https:\/\/flashconcursoti\.com\.br\/:splat\s+301!/.test(redirectsTxt),
    'public/_redirects sem 301 canônico do host flashconcursoti.netlify.app para flashconcursoti.com.br'
  );
  assert(/\/concursos\s+\/concursos-abertos\/\s+301!/.test(redirectsTxt), 'public/_redirects sem 301 de /concursos para /concursos-abertos/');
  assert(/\/flashcards\s+\/flashcards\.html\s+200/.test(redirectsTxt), 'public/_redirects sem rewrite 200 explícito para /flashcards');
  assert(/\/\*\s+\/404\.html\s+404/.test(redirectsTxt), 'public/_redirects sem fallback 404 real (/* /404.html 404)');
}

const notFoundHtml = readText('public/404.html');
if (notFoundHtml) {
  assert(/noindex/i.test(notFoundHtml), 'public/404.html sem meta robots noindex');
  assert(!/<link\s+rel=["']canonical["']/i.test(notFoundHtml), 'public/404.html não deve declarar rel="canonical"');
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

const simuladosHtml = readText('public/simulados/index.html');
if (simuladosHtml) {
  const questionMatches = simuladosHtml.match(/data-question="/g) || [];
  assert(
    questionMatches.length >= 10,
    `public/simulados/index.html deve conter ao menos 10 questões comentadas (encontradas: ${questionMatches.length})`
  );
}

for (const adFreePage of [
  'public/sobre/index.html',
  'public/contato/index.html',
  'public/privacidade/index.html',
  'public/termos/index.html',
  'public/404.html',
]) {
  const html = readText(adFreePage);
  if (html) {
    assert(!html.includes('adsbygoogle.js'), `${adFreePage} não deve carregar adsbygoogle.js`);
  }
}

const distPreparatoriosPath = path.join(ROOT, 'dist/preparatorios.html');
if (fs.existsSync(distPreparatoriosPath)) {
  const prepHtml = fs.readFileSync(distPreparatoriosPath, 'utf8');
  assert(/noindex/i.test(prepHtml), 'dist/preparatorios.html deve conter meta robots noindex');
  assert(!prepHtml.includes('adsbygoogle.js'), 'dist/preparatorios.html não deve carregar adsbygoogle.js');
  assert(!prepHtml.includes('google-adsense-account'), 'dist/preparatorios.html não deve conter meta google-adsense-account');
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
  assert(
    !storiesIndexHtml.includes('adsbygoogle.js'),
    'public/stories/index.html não deve carregar adsbygoogle.js'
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
      typeof manifest.concursosCount === 'number' && manifest.concursosCount >= 0,
      `manifest.concursosCount inválido em public/data/web-stories.json: ${manifest.concursosCount}`
    );

    if (Array.isArray(manifest.stories)) {
      storiesCount = manifest.stories.length;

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
      }
    }
  } catch (err) {
    errors.push(`JSON inválido em public/data/web-stories.json: ${err.message}`);
  }
}

// 7. Auditoria técnica de SEO (canonicals, unicidade de title/description, JSON-LD, OG/Twitter, sitemap e links)
{
  const SITE_ORIGIN = 'https://flashconcursoti.com.br';
  const decodeHtml = (value) =>
    String(value ?? '')
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/\s+/g, ' ')
      .trim();

  const getAttr = (tag, attr) => {
    const re = new RegExp(`\\b${attr}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i');
    const match = tag.match(re);
    return match ? decodeHtml(match[1] ?? match[2] ?? match[3] ?? '') : null;
  };

  const getMetaContent = (html, attrName, attrVal) => {
    const tags = html.match(/<meta\b[^>]*>/gi) || [];
    for (const tag of tags) {
      const val = getAttr(tag, attrName);
      if (val && val.toLowerCase() === attrVal.toLowerCase()) {
        return getAttr(tag, 'content') || '';
      }
    }
    return '';
  };

  const walkHtmlFiles = (dir, out = []) => {
    if (!fs.existsSync(dir)) return out;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === 'assets') continue;
        walkHtmlFiles(full, out);
      } else if (entry.name.endsWith('.html')) {
        out.push(full);
      }
    }
    return out;
  };

  const htmlTargets = [{ file: path.join(ROOT, 'index.html'), route: '/' }];
  for (const pubFile of walkHtmlFiles(path.join(ROOT, 'public'))) {
    const rel = path.relative(path.join(ROOT, 'public'), pubFile).replace(/\\/g, '/');
    const route =
      rel === '404.html'
        ? '/404.html'
        : rel.endsWith('/index.html')
          ? `/${rel.slice(0, -11)}/`
          : `/${rel}`;
    htmlTargets.push({ file: pubFile, route });
  }
  for (const spaFile of ['flashcards.html', 'digitacao.html', 'preparatorios.html']) {
    const distSpa = path.join(ROOT, 'dist', spaFile);
    if (fs.existsSync(distSpa)) {
      htmlTargets.push({ file: distSpa, route: `/${spaFile.replace(/\.html$/, '')}` });
    }
  }

  const robotsTxt = readText('public/robots.txt');
  if (robotsTxt) {
    assert(
      robotsTxt.includes(`Sitemap: ${SITE_ORIGIN}/sitemap.xml`),
      'public/robots.txt sem declaração absoluta do sitemap.xml'
    );
  }

  const seenTitles = new Map();
  const seenDescs = new Map();
  const noindexRoutes = new Set();

  for (const { file, route } of htmlTargets) {
    const html = fs.readFileSync(file, 'utf8');
    const relLabel = path.relative(ROOT, file);
    const robots = getMetaContent(html, 'name', 'robots');
    const isNoindex = /noindex/i.test(robots);
    const canonicals = [...html.matchAll(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi)].map((m) =>
      getAttr(m[0], 'href')
    );

    if (route === '/404.html') {
      assert(canonicals.length === 0, `${relLabel} não deve ter canonical`);
      noindexRoutes.add(`${SITE_ORIGIN}/404.html`);
      continue;
    }

    const expectedCanonical = `${SITE_ORIGIN}${route}`;
    assert(
      canonicals.length === 1 && canonicals[0] === expectedCanonical,
      `${relLabel} canonical inválido (${canonicals.join(', ') || 'ausente'}), esperado ${expectedCanonical}`
    );

    if (isNoindex) {
      noindexRoutes.add(expectedCanonical);
    } else {
      const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      const title = titleMatch ? decodeHtml(titleMatch[1]) : '';
      const desc = getMetaContent(html, 'name', 'description');
      assert(title.length > 0, `${relLabel} sem <title>`);
      assert(desc.length > 0, `${relLabel} sem meta description`);

      if (seenTitles.has(title)) {
        errors.push(`Title duplicado entre ${seenTitles.get(title)} e ${route}: "${title}"`);
      } else {
        seenTitles.set(title, route);
      }

      if (seenDescs.has(desc)) {
        errors.push(`Meta description duplicada entre ${seenDescs.get(desc)} e ${route}: "${desc.slice(0, 70)}..."`);
      } else {
        seenDescs.set(desc, route);
      }
    }

    const ogUrl = getMetaContent(html, 'property', 'og:url');
    const ogImage = getMetaContent(html, 'property', 'og:image');
    const twImage = getMetaContent(html, 'name', 'twitter:image');
    assert(ogUrl === expectedCanonical, `${relLabel} og:url (${ogUrl || 'ausente'}) difere do canonical (${expectedCanonical})`);
    assert(/^https:\/\//.test(ogImage), `${relLabel} og:image deve ser URL absoluta https://`);
    assert(/^https:\/\//.test(twImage), `${relLabel} twitter:image deve ser URL absoluta https://`);

    for (const imgUrl of [ogImage, twImage]) {
      if (imgUrl.startsWith(`${SITE_ORIGIN}/`)) {
        const localAsset = path.join(ROOT, 'public', imgUrl.slice(SITE_ORIGIN.length + 1));
        assert(fs.existsSync(localAsset), `${relLabel} imagem social ausente em disco: ${imgUrl}`);
      }
    }

    // Validar JSON-LD
    const ldBlocks = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
    for (let i = 0; i < ldBlocks.length; i++) {
      try {
        const parsed = JSON.parse(ldBlocks[i][1]);
        const serialized = JSON.stringify(parsed);
        assert(
          !/www\.flashconcursoti\.com\.br|netlify\.app|http:\/\/flashconcursoti\.com\.br/i.test(serialized),
          `${relLabel} JSON-LD #${i + 1} contém URL não-canônica`
        );
      } catch (err) {
        errors.push(`${relLabel} JSON-LD #${i + 1} inválido: ${err.message}`);
      }
    }

    // Validar links internos e recursos
    const refs = [...html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)].map((m) => m[1]);
    for (const ref of refs) {
      assert(!/www\.flashconcursoti\.com\.br|netlify\.app|http:\/\/flashconcursoti\.com\.br/i.test(ref), `${relLabel} contém referência não-canônica: ${ref}`);
      assert(
        !/^(?:https:\/\/flashconcursoti\.com\.br)?\/(?:concursos|cadernos|home|politica-de-privacidade|termos-de-uso|estudar|praticar|aprenda-digitacao|teclado|cursos)(?:\/)?(?:#|\?|$)/i.test(ref),
        `${relLabel} contém link interno para rota de redirect: ${ref}`
      );
    }
  }

  if (sitemapXml) {
    const locMatches = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
    const uniqueLocs = new Set(locMatches);
    assert(uniqueLocs.size === locMatches.length, `public/sitemap.xml contém URLs duplicadas (${locMatches.length - uniqueLocs.size})`);
    for (const loc of locMatches) {
      assert(
        loc.startsWith(`${SITE_ORIGIN}/`) && !/www\.|netlify\.app|\?/.test(loc),
        `public/sitemap.xml contém URL não-canônica: ${loc}`
      );
      assert(!noindexRoutes.has(loc), `public/sitemap.xml contém página noindex: ${loc}`);
    }
    for (const requiredRoute of ['/flashcards', '/digitacao']) {
      assert(
        uniqueLocs.has(`${SITE_ORIGIN}${requiredRoute}`),
        `public/sitemap.xml não lista rota indexável ${requiredRoute}`
      );
    }
    assert(
      !uniqueLocs.has(`${SITE_ORIGIN}/preparatorios`),
      'public/sitemap.xml não deve listar /preparatorios (noindex)'
    );
    assert(
      ![...uniqueLocs].some((loc) => loc.startsWith(`${SITE_ORIGIN}/stories/`)),
      'public/sitemap.xml não deve listar Web Stories derivadas (/stories/*)'
    );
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
  `[validate] Todos os artefatos validados com sucesso (${concursosCount} concursos, ${storiesCount} Web Stories AMP, HTML estático, JSON-LD, sitemap.xml, redirects e SEO técnico OK).`
);
