import React from 'react';

interface MarqueeItem {
  id: string;
  label: string;
  sublabel?: string;
  icon: React.ReactNode;
}

/* ==================== EMBLEMS: BANCAS ==================== */
const BancaCrest: React.FC<{ code: string; accent: string; secondary: string }> = ({
  code,
  accent,
  secondary,
}) => (
  <svg
    viewBox="0 0 28 28"
    className="w-5 h-5 shrink-0"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M14 2.2L24 5.8V13.8C24 19.6 19.7 24.3 14 26C8.3 24.3 4 19.6 4 13.8V5.8L14 2.2Z"
      fill={secondary}
      stroke={accent}
      strokeWidth="1.6"
    />
    <text
      x="14"
      y="16.8"
      textAnchor="middle"
      fill={accent}
      fontSize={code.length >= 4 ? '6.4' : '7.4'}
      fontWeight="800"
      fontFamily="ui-sans-serif, system-ui, sans-serif"
      letterSpacing="-0.3"
    >
      {code}
    </text>
  </svg>
);

const BANCAS_ITEMS: MarqueeItem[] = [
  {
    id: 'fgv',
    label: 'FGV',
    sublabel: 'Projetos',
    icon: <BancaCrest code="FGV" accent="#38BDF8" secondary="rgba(14,165,233,0.14)" />,
  },
  {
    id: 'cebraspe',
    label: 'Cebraspe',
    sublabel: 'CESPE',
    icon: <BancaCrest code="CEB" accent="#818CF8" secondary="rgba(99,102,241,0.15)" />,
  },
  {
    id: 'cesgranrio',
    label: 'Cesgranrio',
    icon: <BancaCrest code="CES" accent="#34D399" secondary="rgba(16,185,129,0.14)" />,
  },
  {
    id: 'fcc',
    label: 'FCC',
    sublabel: 'Carlos Chagas',
    icon: <BancaCrest code="FCC" accent="#C084FC" secondary="rgba(168,85,247,0.14)" />,
  },
  {
    id: 'vunesp',
    label: 'VUNESP',
    icon: <BancaCrest code="VUN" accent="#FBBF24" secondary="rgba(245,158,11,0.14)" />,
  },
  {
    id: 'quadrix',
    label: 'Quadrix',
    icon: <BancaCrest code="QDX" accent="#22D3EE" secondary="rgba(6,182,212,0.14)" />,
  },
  {
    id: 'idecan',
    label: 'IDECAN',
    icon: <BancaCrest code="IDE" accent="#2DD4BF" secondary="rgba(20,184,166,0.14)" />,
  },
  {
    id: 'ibfc',
    label: 'IBFC',
    icon: <BancaCrest code="IBFC" accent="#60A5FA" secondary="rgba(59,130,246,0.14)" />,
  },
  {
    id: 'aocp',
    label: 'Instituto AOCP',
    icon: <BancaCrest code="AOCP" accent="#A78BFA" secondary="rgba(139,92,246,0.14)" />,
  },
  {
    id: 'fundep',
    label: 'FUNDEP',
    icon: <BancaCrest code="FUN" accent="#7DD3FC" secondary="rgba(56,189,248,0.14)" />,
  },
];

/* ==================== EMBLEMS: ÓRGÃOS DE TI ==================== */
const OrganIcon: React.FC<{ kind: 'data' | 'cloud' | 'justice' | 'bank' | 'shield' | 'dome' | 'energy'; color: string }> = ({
  kind,
  color,
}) => {
  switch (kind) {
    case 'data':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" stroke={color} strokeWidth="1.7" />
          <path d="M4.5 5.5v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V5.5" stroke={color} strokeWidth="1.7" />
          <path d="M4.5 12v6.2c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V12" stroke={color} strokeWidth="1.7" />
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M7 18.5h10.2a4.3 4.3 0 0 0 .8-8.52A5.8 5.8 0 0 0 6.7 8.4 3.9 3.9 0 0 0 7 18.5Z"
            stroke={color}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="13.5" r="1.5" fill={color} />
        </svg>
      );
    case 'justice':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
          <path d="M12 3v17M7.5 20h9M5 7h14" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
          <path d="M5 7l-2.3 5h4.6L5 7ZM19 7l-2.3 5h4.6L19 7Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 'bank':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
          <path d="M3 9.5L12 4l9 5.5H3Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M6 10v7M10 10v7M14 10v7M18 10v7M3.5 19.5h17" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'dome':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
          <path d="M4 19h16M6 19v-5h12v5" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7.5 14a4.5 4.5 0 0 1 9 0" stroke={color} strokeWidth="1.6" />
          <path d="M12 5v4.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'energy':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
          <path d="M12 3l7 4v10l-7 4-7-4V7l7-4Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 8.2L9.2 13h2.8l-.6 3.5L14.8 11.5H12l0-3.3Z" fill={color} />
        </svg>
      );
    case 'shield':
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M12 3l7.5 3v6.2c0 4.5-3.2 7.8-7.5 9.3-4.3-1.5-7.5-4.8-7.5-9.3V6L12 3Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M9.5 12l1.7 1.7 3.5-3.7" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
};

const ORGAOS_ITEMS: MarqueeItem[] = [
  { id: 'dataprev', label: 'Dataprev', icon: <OrganIcon kind="data" color="#38BDF8" /> },
  { id: 'serpro', label: 'Serpro', icon: <OrganIcon kind="cloud" color="#34D399" /> },
  { id: 'tribunais', label: 'Tribunais (STF · STJ · TRF · TJ)', icon: <OrganIcon kind="justice" color="#FBBF24" /> },
  { id: 'receita', label: 'Receita Federal', icon: <OrganIcon kind="shield" color="#818CF8" /> },
  { id: 'bb', label: 'Banco do Brasil', icon: <OrganIcon kind="bank" color="#FACC15" /> },
  { id: 'caixa', label: 'Caixa Econômica', icon: <OrganIcon kind="bank" color="#60A5FA" /> },
  { id: 'petrobras', label: 'Petrobras', icon: <OrganIcon kind="energy" color="#4ADE80" /> },
  { id: 'pf', label: 'Polícia Federal', icon: <OrganIcon kind="shield" color="#38BDF8" /> },
  { id: 'tcu-cgu', label: 'TCU & CGU', icon: <OrganIcon kind="shield" color="#A78BFA" /> },
  { id: 'bacen', label: 'Banco Central', icon: <OrganIcon kind="bank" color="#2DD4BF" /> },
  { id: 'congresso', label: 'Câmara & Senado', icon: <OrganIcon kind="dome" color="#93C5FD" /> },
  { id: 'bndes', label: 'BNDES', icon: <OrganIcon kind="bank" color="#34D399" /> },
  { id: 'mgi', label: 'MGI & ATI Federal', icon: <OrganIcon kind="cloud" color="#22D3EE" /> },
];

/* ==================== ICONS: TECNOLOGIAS DE TI ==================== */
const TECH_ITEMS: MarqueeItem[] = [
  {
    id: 'java',
    label: 'Java',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
        <path d="M5 12.5h10v3.2a4.3 4.3 0 0 1-4.3 4.3H9.3A4.3 4.3 0 0 1 5 15.7v-3.2Z" stroke="#FB923C" strokeWidth="1.7" />
        <path d="M15 13.5h2a2 2 0 0 1 0 4h-2" stroke="#FB923C" strokeWidth="1.7" />
        <path d="M8.5 9.5c0-1.4 1.3-1.7 1.3-3.2M12 9.5c0-1.4 1.3-1.7 1.3-3.2" stroke="#F87171" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'python',
    label: 'Python',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
        <path d="M12 3c-3.5 0-3.3 1.5-3.3 1.5v2h4.8v1H7.2S4 7.1 4 11.2c0 3.7 2.5 3.6 2.5 3.6h1.6v-2c0-1.6 1.4-2.8 3-2.8h4.2c1.4 0 2.5-1.1 2.5-2.5V5.2C17.8 3.6 15.8 3 12 3Z" fill="#38BDF8" />
        <path d="M12 21c3.5 0 3.3-1.5 3.3-1.5v-2h-4.8v-1h6.3s3.2.4 3.2-3.7c0-3.7-2.5-3.6-2.5-3.6h-1.6v2c0 1.6-1.4 2.8-3 2.8H8.7c-1.4 0-2.5 1.1-2.5 2.5v2.3C6.2 20.4 8.2 21 12 21Z" fill="#FACC15" />
      </svg>
    ),
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#2563EB" />
        <text x="12" y="16.2" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">
          TS
        </text>
      </svg>
    ),
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#FACC15" />
        <text x="12" y="16.2" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="900" fontFamily="ui-sans-serif, system-ui, sans-serif">
          JS
        </text>
      </svg>
    ),
  },
  {
    id: 'docker',
    label: 'Docker',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
        <rect x="6" y="8" width="2.8" height="2.6" rx="0.4" fill="#38BDF8" />
        <rect x="9.6" y="8" width="2.8" height="2.6" rx="0.4" fill="#38BDF8" />
        <rect x="13.2" y="8" width="2.8" height="2.6" rx="0.4" fill="#38BDF8" />
        <rect x="9.6" y="4.8" width="2.8" height="2.6" rx="0.4" fill="#7DD3FC" />
        <path d="M3.2 12.2h14.6c1.1 0 2.1-.6 2.8-1.5.5 1.1.3 2.7-.6 3.7-1.5 2.4-4.2 4.1-8.2 4.1-5.2 0-8.6-2.5-8.6-6.3Z" fill="#0EA5E9" />
      </svg>
    ),
  },
  {
    id: 'kubernetes',
    label: 'Kubernetes',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
        <polygon points="12,2.5 19.6,6.2 21.4,14.4 16.2,20.8 7.8,20.8 2.6,14.4 4.4,6.2" stroke="#60A5FA" strokeWidth="1.6" fill="rgba(37,99,235,0.22)" />
        <circle cx="12" cy="12" r="3" stroke="#93C5FD" strokeWidth="1.5" />
        <path d="M12 5.5V9M12 15v3.5M6.3 9l2.9 1.6M14.8 13.4l2.9 1.6M17.7 9l-2.9 1.6M9.2 13.4l-2.9 1.6" stroke="#93C5FD" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'rabbitmq',
    label: 'RabbitMQ',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M5 4.5h2.6v6h2.6v-6h2.6v6h5.2a1.5 1.5 0 0 1 1.5 1.5v6.5a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 18.5V6a1.5 1.5 0 0 1 1-1.5Z"
          fill="#FB923C"
        />
        <rect x="13.5" y="13.5" width="3" height="3" rx="0.6" fill="#0F172A" />
      </svg>
    ),
  },
  {
    id: 'postgresql',
    label: 'PostgreSQL',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="6" rx="7" ry="2.8" fill="rgba(56,189,248,0.2)" stroke="#38BDF8" strokeWidth="1.6" />
        <path d="M5 6v11.5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8V6" stroke="#38BDF8" strokeWidth="1.6" />
        <path d="M5 11.8c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8" stroke="#38BDF8" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    id: 'spring',
    label: 'Spring Boot',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
        <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5Z" fill="rgba(34,197,94,0.18)" stroke="#4ADE80" strokeWidth="1.6" />
        <path d="M12 7.5v4.5M8.8 9.8a4.2 4.2 0 1 0 6.4 0" stroke="#4ADE80" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'django',
    label: 'Django',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#15803D" />
        <text x="12" y="15.8" textAnchor="middle" fill="#ECFDF5" fontSize="9.2" fontWeight="800" fontFamily="ui-monospace, monospace">
          dj
        </text>
      </svg>
    ),
  },
  {
    id: 'react',
    label: 'React',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2" fill="#22D3EE" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#22D3EE" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#22D3EE" strokeWidth="1.4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#22D3EE" strokeWidth="1.4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    id: 'kafka',
    label: 'Apache Kafka',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
        <circle cx="8" cy="12" r="2.6" stroke="#E2E8F0" strokeWidth="1.6" />
        <circle cx="8" cy="5.2" r="1.8" stroke="#38BDF8" strokeWidth="1.5" />
        <circle cx="8" cy="18.8" r="1.8" stroke="#38BDF8" strokeWidth="1.5" />
        <circle cx="16.8" cy="7.5" r="2" stroke="#A78BFA" strokeWidth="1.5" />
        <circle cx="16.8" cy="16.5" r="2" stroke="#A78BFA" strokeWidth="1.5" />
        <path d="M8 7v2.4M8 14.6V17M10.3 10.8l4.6-2.4M10.3 13.2l4.6 2.4" stroke="#94A3B8" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    id: 'linux',
    label: 'Linux',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
        <rect x="3" y="4.5" width="18" height="15" rx="3" stroke="#FBBF24" strokeWidth="1.6" fill="rgba(251,191,36,0.1)" />
        <path d="M7.5 10l2.8 2.2-2.8 2.2M12.2 14.5h4.3" stroke="#FDE047" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'git',
    label: 'Git',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
        <circle cx="7" cy="6" r="2.2" stroke="#FB7185" strokeWidth="1.6" />
        <circle cx="7" cy="18" r="2.2" stroke="#FB7185" strokeWidth="1.6" />
        <circle cx="17" cy="10" r="2.2" stroke="#FB7185" strokeWidth="1.6" />
        <path d="M7 8.2v7.6M17 12.2c0 3-4.5 2-10 3.6" stroke="#FB7185" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M6.8 18h10.5a4 4 0 0 0 .8-7.92A5.5 5.5 0 0 0 7.4 8.5 3.6 3.6 0 0 0 6.8 18Z"
          stroke="#38BDF8"
          strokeWidth="1.6"
          fill="rgba(56,189,248,0.12)"
        />
      </svg>
    ),
  },
];

interface MarqueeRowProps {
  items: MarqueeItem[];
  direction: 'rtl' | 'ltr';
  durationSec: number;
  ariaLabel: string;
  surfaceClass: string;
}

const MarqueeRow: React.FC<MarqueeRowProps> = ({
  items,
  direction,
  durationSec,
  ariaLabel,
  surfaceClass,
}) => {
  const trackClass = direction === 'rtl' ? 'marquee-track-rtl' : 'marquee-track-ltr';

  const renderGroup = (isDuplicate: boolean) => (
    <div
      aria-hidden={isDuplicate ? 'true' : undefined}
      className="flex items-center shrink-0"
    >
      {items.map((item) => (
        <div
          key={`${isDuplicate ? 'dup-' : ''}${item.id}`}
          className="inline-flex items-center gap-2 shrink-0 px-4 sm:px-5 py-1.5 text-slate-300/90 hover:text-white transition-colors select-none"
        >
          {item.icon}
          <span className="text-xs font-semibold tracking-tight whitespace-nowrap">
            {item.label}
          </span>
          {item.sublabel && (
            <span className="text-[10px] font-medium text-slate-500 whitespace-nowrap">
              {item.sublabel}
            </span>
          )}
          <span
            aria-hidden="true"
            className="ml-3 sm:ml-4 w-1 h-1 rounded-full bg-slate-700/80 shrink-0"
          />
        </div>
      ))}
    </div>
  );

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className={`marquee-row relative w-full overflow-hidden marquee-fade-mask ${surfaceClass}`}
    >
      <div
        className={trackClass}
        style={{ ['--marquee-duration' as string]: `${durationSec}s` }}
      >
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
};

export const HeroMarqueeRibbons: React.FC = () => {
  return (
    <div
      aria-label="Panorama de bancas, órgãos públicos e tecnologias de TI"
      className="w-full border-b border-slate-800/80 bg-slate-950/95 divide-y divide-slate-800/50"
    >
      {/* Barra 1: Bancas (Direita -> Esquerda) */}
      <MarqueeRow
        items={BANCAS_ITEMS}
        direction="rtl"
        durationSec={36}
        ariaLabel="Principais bancas organizadoras de concursos de TI"
        surfaceClass="bg-slate-950/80 py-0.5"
      />

      {/* Barra 2: Órgãos com oportunidades em TI (Esquerda -> Direita) */}
      <MarqueeRow
        items={ORGAOS_ITEMS}
        direction="ltr"
        durationSec={44}
        ariaLabel="Principais órgãos públicos com vagas na área de TI"
        surfaceClass="bg-slate-900/45 py-0.5"
      />

      {/* Barra 3: Tecnologias de TI (Direita -> Esquerda) */}
      <MarqueeRow
        items={TECH_ITEMS}
        direction="rtl"
        durationSec={40}
        ariaLabel="Principais tecnologias cobradas na área de Tecnologia da Informação"
        surfaceClass="bg-slate-950/80 py-0.5"
      />
    </div>
  );
};
