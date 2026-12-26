#!/usr/bin/env node
/**
 * Compila um arquivo CSS estático enxuto (`public/static-pages.css`) com Tailwind CSS v4
 * cobrindo exclusivamente as classes usadas nas páginas estáticas de guias e institucionais,
 * eliminando o carregamento em runtime de `https://cdn.tailwindcss.com`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { compile } = await import('tailwindcss');

const ROOT = process.cwd();
const STATIC_HTML_FILES = [
  'public/guias/index.html',
  'public/guias/iso-27002-2022/index.html',
  'public/guias/lgpd-concursos/index.html',
  'public/guias/itil4-cobit2019/index.html',
  'public/guia-carreira-ti/index.html',
  'public/sobre/index.html',
  'public/privacidade/index.html',
  'public/termos/index.html',
  'public/contato/index.html',
  'public/tutorial/index.html',
  'public/stories/index.html',
  'public/concursos/mpu-tecnico-tecnologia-informacao-comunicacao-2025/index.html',
  'public/concursos/tcu-auditor-federal-controle-externo-tecnologia-informacao-2025/index.html',
  'public/concursos/tj-pe-tecnico-judiciario-tecnologia-informacao-2025/index.html',
  'public/concursos/policia-federal-agente-policia-federal-2025/index.html',
  'public/analise-provas/index.html',
  'public/simulados/index.html',
  'public/404.html',
];

const candidates = new Set();
for (const rel of STATIC_HTML_FILES) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) continue;
  const html = fs.readFileSync(full, 'utf8');
  const classMatches = html.matchAll(/class="([^"]+)"/g);
  for (const m of classMatches) {
    for (const token of m[1].split(/\s+/)) {
      if (token.trim()) candidates.add(token.trim());
    }
  }
}

const tailwindIndexCssPath = require.resolve('tailwindcss/index.css');
const tailwindIndexCss = fs.readFileSync(tailwindIndexCssPath, 'utf8');

const compiler = await compile(tailwindIndexCss, {
  base: path.dirname(tailwindIndexCssPath),
  onDependency: () => {},
});

const rawCss = compiler.build([...candidates]);
// Compact whitespace safely while preserving CSS syntax
const extraCss = `
html, body { overflow-x: clip; }
`;

const outPath = path.join(ROOT, 'public/static-pages.css');
fs.writeFileSync(outPath, rawCss + extraCss, 'utf8');
console.log(
  `[static-css] Gerado public/static-pages.css (${candidates.size} classes, ${(Buffer.byteLength(rawCss + extraCss) / 1024).toFixed(1)} KB)`
);
