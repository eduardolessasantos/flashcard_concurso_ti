export interface PageSeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  robots?: string;
  type?: 'website' | 'article';
  image?: string;
  imageAlt?: string;
}

export const SITE_ORIGIN = 'https://flashconcursoti.com.br';
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og-image.png`;

function upsertMetaTag(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
): void {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applyPageSeo(meta: PageSeoMetadata): void {
  if (typeof document === 'undefined') return;

  const ogType = meta.type || 'website';
  const imageUrl = meta.image || DEFAULT_OG_IMAGE;

  document.title = meta.title;
  upsertMetaTag('meta[name="description"]', 'name', 'description', meta.description);
  upsertMetaTag('meta[name="robots"]', 'name', 'robots', meta.robots || 'index, follow');
  upsertCanonical(meta.canonicalUrl);

  upsertMetaTag('meta[property="og:type"]', 'property', 'og:type', ogType);
  upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
  upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
  upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', meta.canonicalUrl);
  upsertMetaTag('meta[property="og:image"]', 'property', 'og:image', imageUrl);
  upsertMetaTag(
    'meta[property="og:image:alt"]',
    'property',
    'og:image:alt',
    meta.imageAlt || meta.title
  );

  upsertMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  upsertMetaTag(
    'meta[name="twitter:description"]',
    'name',
    'twitter:description',
    meta.description
  );
  upsertMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);
}
