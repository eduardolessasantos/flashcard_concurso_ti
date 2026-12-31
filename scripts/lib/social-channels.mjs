/**
 * Fonte única de verdade dos canais oficiais do Flash Concurso TI para scripts
 * e geradores de HTML estático (sem dependências externas e sem scripts de terceiros).
 */

export const SOCIAL_CHANNELS = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@flashconcursoti',
    url: 'https://www.instagram.com/flashconcursoti/',
    ariaLabel: 'Instagram do Flash Concurso TI (abre em nova aba)',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'Flash Concurso TI',
    url: 'https://www.facebook.com/profile.php?id=1439850725884002',
    ariaLabel: 'Facebook do Flash Concurso TI (abre em nova aba)',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'Flash Concurso TI',
    url: 'https://www.linkedin.com/company/flashconcursoticombrsobre/',
    ariaLabel: 'LinkedIn do Flash Concurso TI (abre em nova aba)',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@FlashConcursoTI',
    url: 'https://www.youtube.com/@FlashConcursoTI',
    ariaLabel: 'YouTube do Flash Concurso TI (abre em nova aba)',
  },
];

export const SOCIAL_SAME_AS_URLS = SOCIAL_CHANNELS.map((c) => c.url);

export function buildSocialUrl(baseUrl, utmContent) {
  const parsed = new URL(baseUrl);
  parsed.searchParams.set('utm_source', 'site');
  parsed.searchParams.set('utm_medium', 'social_link');
  parsed.searchParams.set('utm_campaign', 'canais_oficiais');
  parsed.searchParams.set('utm_content', utmContent);
  return parsed.toString();
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function getSocialIconSvg(id, classAttr = '') {
  const cls = classAttr ? ` class="${escapeAttr(classAttr)}"` : '';
  switch (id) {
    case 'instagram':
      return `<svg${cls} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`;
    case 'facebook':
      return `<svg${cls} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"></path></svg>`;
    case 'linkedin':
      return `<svg${cls} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z"></path></svg>`;
    case 'youtube':
      return `<svg${cls} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path></svg>`;
    default:
      throw new Error(`Ícone social desconhecido: ${id}`);
  }
}

/**
 * Barra de ícones sociais para rodapés que usam Tailwind (`public/static-pages.css` ou `index.html`).
 */
export function renderTailwindFooterSocialHtml(utmContent = 'footer', indent = '        ') {
  const items = SOCIAL_CHANNELS.map(
    (c) =>
      `${indent}  <a href="${escapeAttr(buildSocialUrl(c.url, utmContent))}" target="_blank" rel="noopener noreferrer" aria-label="${escapeAttr(c.ariaLabel)}" title="${escapeAttr(c.name)}" class="inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl bg-slate-950/90 border border-slate-700/80 text-slate-300 hover:text-white hover:border-indigo-400/80 hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">${getSocialIconSvg(c.id, 'w-[18px] h-[18px]')}</a>`
  ).join('\n');

  return `${indent}<nav aria-label="Canais oficiais do Flash Concurso TI" class="flex flex-wrap items-center gap-2">\n${items}\n${indent}</nav>`;
}

/**
 * Barra de ícones sociais para rodapés com CSS próprio (blog, artigos, concursos-abertos).
 */
export function renderCustomFooterSocialHtml(utmContent = 'footer', indent = '      ') {
  const items = SOCIAL_CHANNELS.map(
    (c) =>
      `${indent}  <a href="${escapeAttr(buildSocialUrl(c.url, utmContent))}" target="_blank" rel="noopener noreferrer" aria-label="${escapeAttr(c.ariaLabel)}" title="${escapeAttr(c.name)}" class="social-icon-link">${getSocialIconSvg(c.id)}</a>`
  ).join('\n');

  return `${indent}<nav aria-label="Canais oficiais do Flash Concurso TI" class="footer-social-links">\n${items}\n${indent}</nav>`;
}

/**
 * CSS para `.footer-social-links` e `.social-icon-link` em páginas com estilo próprio.
 */
export function renderCustomFooterSocialCss(theme = 'dark') {
  if (theme === 'light') {
    return `
    .footer-social-links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin: 0 auto 14px;
    }

    .footer-social-links a.social-icon-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      min-width: 44px;
      min-height: 44px;
      margin: 0;
      border-radius: 10px;
      border: 1px solid #cbd5e1;
      background: #ffffff;
      color: #1e3a8a;
      text-decoration: none;
      transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
    }

    .footer-social-links a.social-icon-link:hover {
      border-color: #1e3a8a;
      background: #eff6ff;
      color: #1e3a8a;
      text-decoration: none;
    }

    .footer-social-links a.social-icon-link:focus-visible {
      outline: 2px solid #1e3a8a;
      outline-offset: 2px;
    }`;
  }

  return `
    .footer-social-links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }
    .footer-social-links a.social-icon-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      min-width: 44px;
      min-height: 44px;
      border-radius: 10px;
      border: 1px solid #334155;
      background: #020617;
      color: #cbd5e1;
      text-decoration: none;
      transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
    }
    .footer-social-links a.social-icon-link:hover {
      border-color: #818cf8;
      background: #1e293b;
      color: #ffffff;
    }
    .footer-social-links a.social-icon-link:focus-visible {
      outline: 2px solid #818cf8;
      outline-offset: 2px;
    }`;
}

/**
 * Barra de ícones sociais com estilos inline para o shell SPA prerenderizado (`prerender-spa-routes.mjs`).
 */
export function renderInlineFooterSocialHtml(utmContent = 'footer') {
  const items = SOCIAL_CHANNELS.map(
    (c) =>
      `<a href="${escapeAttr(buildSocialUrl(c.url, utmContent))}" target="_blank" rel="noopener noreferrer" aria-label="${escapeAttr(c.ariaLabel)}" title="${escapeAttr(c.name)}" style="display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;min-width:44px;min-height:44px;border-radius:10px;border:1px solid #334155;background:#020617;color:#cbd5e1;text-decoration:none;">${getSocialIconSvg(c.id)}</a>`
  ).join('\n            ');

  return `<nav aria-label="Canais oficiais do Flash Concurso TI" style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            ${items}
          </nav>`;
}

/**
 * Bloco discreto "Acompanhe o Flash Concurso TI" para Sobre e Contato estáticos.
 */
export function renderTailwindSocialBlockHtml(utmContent, indent = '      ') {
  const links = SOCIAL_CHANNELS.map(
    (c) =>
      `${indent}    <a href="${escapeAttr(buildSocialUrl(c.url, utmContent))}" target="_blank" rel="noopener noreferrer" aria-label="${escapeAttr(c.ariaLabel)}" class="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-700/80 text-slate-200 hover:text-white hover:border-indigo-400/80 hover:bg-slate-800 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">${getSocialIconSvg(c.id, 'w-[18px] h-[18px] text-indigo-300 shrink-0')}<span>${c.name}</span></a>`
  ).join('\n');

  return `${indent}<section aria-labelledby="acompanhe-flash-${escapeAttr(utmContent)}" class="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3">
${indent}  <div class="space-y-1">
${indent}    <h2 id="acompanhe-flash-${escapeAttr(utmContent)}" class="text-lg font-bold text-white">Acompanhe o Flash Concurso TI</h2>
${indent}    <p class="text-xs sm:text-sm text-slate-400 leading-relaxed">Receba dicas rápidas de estudo ativo, revisões de TI e novidades sobre editais nos nossos canais oficiais:</p>
${indent}  </div>
${indent}  <div class="flex flex-wrap gap-2.5 pt-1">
${links}
${indent}  </div>
${indent}</section>`;
}

/**
 * CTA discreto para o Instagram no final dos artigos estáticos do blog.
 */
export function renderArticleInstagramCtaHtml() {
  const instagram = SOCIAL_CHANNELS[0];
  const href = buildSocialUrl(instagram.url, 'artigo_instagram');
  return `
      <aside class="instagram-editorial-cta" aria-label="Instagram oficial do Flash Concurso TI">
        <div class="instagram-editorial-copy">
          <p class="instagram-editorial-title">Quer revisões rápidas de TI no seu dia a dia?</p>
          <p class="instagram-editorial-desc">Publicamos resumos curtos, pegadinhas de bancas e avisos de novos artigos no Instagram oficial (${instagram.handle}).</p>
        </div>
        <a
          href="${escapeAttr(href)}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="${escapeAttr(instagram.ariaLabel)}"
          class="instagram-editorial-btn"
        >
          ${getSocialIconSvg('instagram')}
          <span>Seguir @flashconcursoti</span>
        </a>
      </aside>`;
}

export function renderArticleInstagramCtaCss() {
  return `
    .instagram-editorial-cta {
      margin: 28px 0 12px;
      padding: 18px 20px;
      border-radius: 12px;
      border: 1px solid #e2e8f0;
      background: #f8fafc;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
    }

    .instagram-editorial-copy {
      flex: 1 1 260px;
      min-width: 0;
    }

    .instagram-editorial-title {
      font-size: 0.96rem;
      font-weight: 700;
      color: var(--heading-blue);
      margin: 0 0 4px;
    }

    .instagram-editorial-desc {
      font-size: 0.86rem;
      color: #475569;
      margin: 0;
      line-height: 1.5;
    }

    .instagram-editorial-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-height: 44px;
      padding: 10px 16px;
      border-radius: 10px;
      border: 1px solid #cbd5e1;
      background: #ffffff;
      color: var(--heading-blue);
      font-size: 0.88rem;
      font-weight: 700;
      text-decoration: none;
      white-space: nowrap;
      transition: border-color 0.15s ease, background-color 0.15s ease;
    }

    .instagram-editorial-btn:hover {
      border-color: var(--heading-blue);
      background: #eff6ff;
      text-decoration: none;
    }

    .instagram-editorial-btn:focus-visible {
      outline: 2px solid var(--heading-blue);
      outline-offset: 2px;
    }`;
}
