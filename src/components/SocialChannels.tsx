import React from 'react';
import {
  SOCIAL_CHANNELS,
  buildSocialUrl,
  getSocialChannel,
  type SocialChannelId,
  type SocialUtmContent,
} from '../config/socialChannels';

interface SocialChannelIconProps {
  id: SocialChannelId;
  className?: string;
}

export const SocialChannelIcon: React.FC<SocialChannelIconProps> = ({
  id,
  className = 'w-[18px] h-[18px] shrink-0',
}) => {
  switch (id) {
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
          focusable="false"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case 'facebook':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
          focusable="false"
        >
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
          focusable="false"
        >
          <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
          focusable="false"
        >
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
  }
};

interface SocialFooterLinksProps {
  utmContent?: SocialUtmContent;
}

export const SocialFooterLinks: React.FC<SocialFooterLinksProps> = ({
  utmContent = 'footer',
}) => {
  return (
    <nav
      aria-label="Canais oficiais do Flash Concurso TI"
      className="flex flex-wrap items-center gap-2 pt-1"
    >
      {SOCIAL_CHANNELS.map((channel) => (
        <a
          key={channel.id}
          href={buildSocialUrl(channel.url, utmContent)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={channel.ariaLabel}
          title={channel.name}
          className="inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl bg-slate-900 border border-slate-700/80 text-slate-300 hover:text-white hover:border-indigo-400/80 hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        >
          <SocialChannelIcon id={channel.id} className="w-[18px] h-[18px]" />
        </a>
      ))}
    </nav>
  );
};

interface SocialChannelsSectionProps {
  utmContent: 'sobre' | 'contato';
}

export const SocialChannelsSection: React.FC<SocialChannelsSectionProps> = ({
  utmContent,
}) => {
  return (
    <section
      aria-labelledby={`acompanhe-flash-${utmContent}`}
      className="p-5 sm:p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3"
    >
      <div className="space-y-1">
        <h2
          id={`acompanhe-flash-${utmContent}`}
          className="text-base sm:text-lg font-bold text-white"
        >
          Acompanhe o Flash Concurso TI
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          Receba dicas rápidas de estudo ativo, revisões de TI e novidades sobre editais nos nossos canais oficiais:
        </p>
      </div>
      <div className="flex flex-wrap gap-2.5 pt-1">
        {SOCIAL_CHANNELS.map((channel) => (
          <a
            key={channel.id}
            href={buildSocialUrl(channel.url, utmContent)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={channel.ariaLabel}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-700/80 text-slate-200 hover:text-white hover:border-indigo-400/80 hover:bg-slate-800 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            <SocialChannelIcon id={channel.id} className="w-[18px] h-[18px] text-indigo-300 shrink-0" />
            <span>{channel.name}</span>
          </a>
        ))}
      </div>
    </section>
  );
};

export const ArticleInstagramCta: React.FC = () => {
  const instagram = getSocialChannel('instagram');
  return (
    <aside
      aria-label="Instagram oficial do Flash Concurso TI"
      className="rounded-xl bg-slate-50 border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
    >
      <div className="space-y-1">
        <p className="text-sm font-bold text-[#1E3A8A]">
          Quer revisões rápidas de TI no seu dia a dia?
        </p>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Publicamos resumos curtos, pegadinhas de bancas e avisos de novos artigos no Instagram oficial ({instagram.handle}).
        </p>
      </div>
      <a
        href={buildSocialUrl(instagram.url, 'artigo_instagram')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={instagram.ariaLabel}
        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-[#1E3A8A] text-[#1E3A8A] hover:bg-blue-50/60 text-sm font-bold whitespace-nowrap transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
      >
        <SocialChannelIcon id="instagram" className="w-[18px] h-[18px] shrink-0" />
        <span>Seguir @flashconcursoti</span>
      </a>
    </aside>
  );
};
