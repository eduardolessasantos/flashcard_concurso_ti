export type SocialChannelId = 'instagram' | 'facebook' | 'linkedin' | 'youtube';

export type SocialUtmContent = 'footer' | 'sobre' | 'contato' | 'artigo_instagram';

export interface SocialChannel {
  id: SocialChannelId;
  name: string;
  handle: string;
  url: string;
  ariaLabel: string;
}

export const SOCIAL_CHANNELS: readonly SocialChannel[] = [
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
] as const;

export const SOCIAL_SAME_AS_URLS: readonly string[] = SOCIAL_CHANNELS.map((c) => c.url);

export function buildSocialUrl(baseUrl: string, utmContent: SocialUtmContent): string {
  const parsed = new URL(baseUrl);
  parsed.searchParams.set('utm_source', 'site');
  parsed.searchParams.set('utm_medium', 'social_link');
  parsed.searchParams.set('utm_campaign', 'canais_oficiais');
  parsed.searchParams.set('utm_content', utmContent);
  return parsed.toString();
}

export function getSocialChannel(id: SocialChannelId): SocialChannel {
  const channel = SOCIAL_CHANNELS.find((item) => item.id === id);
  if (!channel) {
    throw new Error(`Canal social não encontrado: ${id}`);
  }
  return channel;
}
