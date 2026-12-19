import React from 'react';

export const SeatSpaceChairIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    {/* Backrest & Seat */}
    <path
      d="M11 8.5C11 7.12 12.12 6 13.5 6H27.5C29.43 6 31 7.57 31 9.5V19.5C31 20.6 30.1 21.5 29 21.5H13.5C12.12 21.5 11 20.38 11 19V8.5Z"
      fill="#C95220"
    />
    {/* Cushion lip / front perspective */}
    <path
      d="M8.5 17.5C8.5 15.84 9.84 14.5 11.5 14.5H26C28.49 14.5 30.5 16.51 30.5 19V22.5C30.5 23.88 29.38 25 28 25H11.5C9.84 25 8.5 23.66 8.5 22V17.5Z"
      fill="#DE6632"
    />
    {/* Left Armrest curve */}
    <path
      d="M7.5 15.5C7.5 14.4 8.4 13.5 9.5 13.5H11.5V22.5H9.5C8.4 22.5 7.5 21.6 7.5 20.5V15.5Z"
      fill="#B44215"
    />
    {/* Legs */}
    <path
      d="M11.5 25L9.5 33.5M14.5 25L14 31.5M27 25L29 33.5M24 25L24.5 31.5"
      stroke="#A23910"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

export const UzbekFlagIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-3.5' }) => (
  <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] border border-black/10`} aria-hidden="true">
    <rect width="24" height="5.3" fill="#0099B5" />
    <rect y="5.3" width="24" height="0.7" fill="#CE1126" />
    <rect y="6" width="24" height="4" fill="#FFFFFF" />
    <rect y="10" width="24" height="0.7" fill="#CE1126" />
    <rect y="10.7" width="24" height="5.3" fill="#1EB53A" />
    <circle cx="4.5" cy="2.6" r="1.4" fill="#FFFFFF" />
    <circle cx="5.2" cy="2.6" r="1.15" fill="#0099B5" />
  </svg>
);

export const VisaBadge: React.FC = () => (
  <span className="inline-flex items-center font-extrabold italic text-[13px] tracking-tight text-[#1A1F71]">
    VISA
  </span>
);

export const MastercardBadge: React.FC = () => (
  <span className="inline-flex items-center" aria-label="Mastercard">
    <span className="w-4 h-4 rounded-full bg-[#EB001B] inline-block" />
    <span className="w-4 h-4 rounded-full bg-[#F79E1B] -ml-1.5 inline-block opacity-90" />
  </span>
);

export const UzcardBadge: React.FC<{ compact?: boolean }> = ({ compact }) => (
  <span
    className={`inline-flex items-center font-extrabold tracking-tight ${
      compact ? 'text-[10px] px-1.5 py-0.5 bg-[#E6EFFA] text-[#0D4FA6] rounded' : 'text-[11px] font-extrabold text-[#1255B3]'
    }`}
  >
    UZCARD
  </span>
);

export const HumoBadge: React.FC<{ compact?: boolean }> = ({ compact }) => (
  <span
    className={`inline-flex items-center font-extrabold tracking-tight ${
      compact
        ? 'text-[10px] px-1.5 py-0.5 bg-[#10384F] text-white rounded'
        : 'text-[11px] font-extrabold text-[#14374E]'
    }`}
  >
    HUMO
  </span>
);

export const ClickBadge: React.FC = () => (
  <span className="inline-flex items-center gap-1">
    <span className="w-4 h-4 rounded-full bg-[#0073FF] inline-flex items-center justify-center">
      <span className="w-1.5 h-1.5 rounded-full bg-white" />
    </span>
    <span className="text-[12px] font-bold text-[#1B253B]">click</span>
  </span>
);

export const PaymeBadge: React.FC = () => (
  <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-[#14B8C4]/15 border border-[#14B8C4]/40 text-[10px] font-extrabold text-[#0A8E99]">
    payme
  </span>
);

export const UzumBadge: React.FC = () => (
  <span className="w-5 h-5 rounded-full bg-[#7000FF] text-white text-[10px] font-extrabold inline-flex items-center justify-center">
    U
  </span>
);

export const ApelsinBadge: React.FC = () => (
  <span className="inline-flex items-center gap-1">
    <span className="w-4 h-4 rounded-full bg-[#FF7A00] inline-flex items-center justify-center">
      <span className="w-1.5 h-1.5 rounded-full bg-white" />
    </span>
    <span className="text-[12px] font-bold text-[#241008]">Apelsin</span>
  </span>
);

export const GoogleLogo: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.4 3.6 1.5 7.4l3.6 2.8C6 7.3 8.7 5 12 5z" />
    <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z" />
    <path fill="#FBBC05" d="M5.1 14.8c-.2-.8-.4-1.8-.4-2.8s.2-2 .4-2.8L1.5 6.4C.5 8.1 0 10 0 12s.5 3.9 1.5 5.6l3.6-2.8z" />
    <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.3 0-6-2.2-7-5.2L1.4 16c1.9 4 5.9 7 10.6 7z" />
  </svg>
);

export const AppleLogo: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
  </svg>
);

export const TelegramLogo: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#229ED9"
      d="M21.9 4.4c.3-.9-.5-1.6-1.4-1.2L2.7 10.1c-.9.3-.9 1.6 0 1.9l4.5 1.4 1.7 5.3c.2.7 1.1.9 1.6.4l2.5-2.5 4.8 3.5c.7.5 1.7.1 1.9-.7l2.2-15zM9.2 12.6l8.9-5.6-6.9 7.1-.3 3.1-1.7-4.6z"
    />
  </svg>
);

export const AdminBrandLogo: React.FC<{ code: string }> = ({ code }) => {
  switch (code) {
    case 'apple':
      return <AppleLogo className="w-5 h-5 text-[#111]" />;
    case 'asus':
      return <span className="font-black text-[11px] tracking-wider text-[#1A1A1A]">ASUS</span>;
    case 'samsung':
      return <span className="font-black text-[10px] tracking-tight text-[#1428A0]">SAMSUNG</span>;
    case 'xiaomi':
      return (
        <span className="w-6 h-6 rounded-md bg-[#FF6900] text-white font-extrabold text-[10px] inline-flex items-center justify-center">
          mi
        </span>
      );
    case 'ikea':
      return (
        <span className="px-2 py-0.5 rounded bg-[#0058A3] text-[#FFDA1A] font-black text-[10px] tracking-tight">
          IKEA
        </span>
      );
    case 'lenovo':
      return (
        <span className="px-1.5 py-0.5 rounded bg-[#E2231A] text-white font-bold text-[10px]">
          Lenovo
        </span>
      );
    case 'hp':
      return (
        <span className="w-6 h-6 rounded-full bg-[#0096D6] text-white font-black italic text-[11px] inline-flex items-center justify-center">
          hp
        </span>
      );
    case 'dell':
      return <span className="font-black text-[11px] text-[#007DB8] tracking-tight">DELL</span>;
    default:
      return <span className="font-bold text-xs">{code}</span>;
  }
};

export const ForgotEnvelopeIllustration: React.FC = () => (
  <svg viewBox="0 0 120 88" className="w-28 h-20 mx-auto" aria-hidden="true">
    <ellipse cx="60" cy="78" rx="44" ry="7" fill="#F5E4D3" />
    <rect x="24" y="28" width="72" height="46" rx="8" fill="#EB9C52" />
    <path d="M24 34L60 12L96 34V38H24V34Z" fill="#DF8538" />
    <rect x="33" y="18" width="54" height="32" rx="6" fill="#FFF8F0" stroke="#F0D8C3" />
    <text x="60" y="39" textAnchor="middle" fill="#A54B23" fontSize="15" fontWeight="800" letterSpacing="3">
      ****
    </text>
    <path d="M24 36L60 57L96 36V66C96 70.4 92.4 74 88 74H32C27.6 74 24 70.4 24 66V36Z" fill="#F4AD66" />
    <path d="M24 70L48 51M96 70L72 51" stroke="#DF8538" strokeWidth="1.8" opacity="0.6" />
    <path d="M101 18L108 13M104 26H112M99 33L106 36" stroke="#D96B27" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const ShieldLockIllustration: React.FC = () => (
  <svg viewBox="0 0 100 100" className="w-20 h-20 mx-auto" aria-hidden="true">
    <circle cx="50" cy="50" r="46" fill="#F7E5D6" opacity="0.6" />
    <circle cx="50" cy="50" r="36" fill="#F2D7C0" opacity="0.7" />
    <path
      d="M50 18L76 28V48C76 64.5 64.8 78.2 50 82C35.2 78.2 24 64.5 24 48V28L50 18Z"
      fill="#C9591E"
      stroke="#A84312"
      strokeWidth="2"
    />
    <rect x="39" y="47" width="22" height="17" rx="3.5" fill="#FFFFFF" />
    <path d="M44 47V41C44 37.7 46.7 35 50 35C53.3 35 56 37.7 56 41V47" stroke="#FFFFFF" strokeWidth="3.2" fill="none" />
    <circle cx="50" cy="55" r="2.2" fill="#C9591E" />
  </svg>
);

export const TashkentMapSVG: React.FC<{
  variant?: 'contact' | 'tracking' | 'mini' | 'couriers';
}> = ({ variant = 'tracking' }) => {
  return (
    <svg viewBox="0 0 420 200" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice">
      {/* Base warm map land */}
      <rect width="420" height="200" fill="var(--ss-map-bg)" />
      {/* Park blocks */}
      <polygon points="40,25 110,18 122,68 48,75" fill="var(--ss-map-park)" />
      <polygon points="245,95 310,88 320,132 252,140" fill="var(--ss-map-park)" />
      <polygon points="150,130 198,125 206,165 154,170" fill="var(--ss-map-park)" />
      {/* River / Canal */}
      <path d="M180 0 C175 55, 225 90, 210 140 C200 172, 175 190, 165 200" stroke="var(--ss-map-water)" strokeWidth="14" fill="none" />
      {/* Secondary street grid */}
      <g stroke="var(--ss-map-grid)" strokeWidth="2.5" fill="none">
        <path d="M0 40 L420 65" />
        <path d="M0 95 L420 82" />
        <path d="M0 148 L420 132" />
        <path d="M65 0 L82 200" />
        <path d="M140 0 L125 200" />
        <path d="M265 0 L282 200" />
        <path d="M355 0 L340 200" />
      </g>
      {/* Main white roads */}
      <g stroke="var(--ss-map-road)" strokeWidth="5.5" fill="none" strokeLinecap="round">
        <path d="M0 72 Q120 60 220 96 T420 108" />
        <path d="M105 0 L155 200" />
        <path d="M295 0 L245 200" />
        <path d="M0 175 Q180 140 420 165" />
      </g>

      {variant === 'contact' && (
        <g transform="translate(155, 76)">
          <ellipse cx="0" cy="22" rx="14" ry="5" fill="#00000018" />
          <path d="M0 -24 C-12 -24 -20 -14 -20 -4 C-20 10 0 22 0 22 C0 22 20 10 20 -4 C20 -14 12 -24 0 -24Z" fill="#BA4A1C" />
          <circle cx="0" cy="-5" r="10" fill="#FFFFFF" opacity="0.18" />
          <path d="M-6 -8 H6 V-1 H-6 Z M-6 -1 L-7 4 M6 -1 L7 4" stroke="#FFFFFF" strokeWidth="1.6" fill="none" />
        </g>
      )}

      {variant === 'mini' && (
        <g transform="translate(210, 102)">
          <ellipse cx="0" cy="18" rx="12" ry="4" fill="#00000020" />
          <path d="M0 -22 C-11 -22 -18 -13 -18 -4 C-18 8 0 18 0 18 C0 18 18 8 18 -4 C18 -13 11 -22 0 -22Z" fill="#DF2E2E" />
          <circle cx="0" cy="-4" r="6" fill="#FFFFFF" />
        </g>
      )}

      {variant === 'tracking' && (
        <>
          {/* Route line */}
          <path
            d="M84 146 L142 156 L186 122 L252 138 L314 108 L342 66"
            stroke="#9E3B14"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="84" cy="146" r="6" fill="#FFFFFF" stroke="#9E3B14" strokeWidth="3" />
          {/* Courier truck pin */}
          <g transform="translate(84, 114)">
            <circle cx="0" cy="0" r="17" fill="#A54B23" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x="-8" y="-5" width="10" height="8" rx="1.5" fill="#FFFFFF" />
            <path d="M2 -2 H7 L9 1 V3 H2 Z" fill="#FFFFFF" />
            <circle cx="-4" cy="5" r="2" fill="#FFFFFF" />
            <circle cx="6" cy="5" r="2" fill="#FFFFFF" />
          </g>
          {/* Home destination pin */}
          <g transform="translate(342, 54)">
            <path d="M0 -18 C-10 -18 -16 -10 -16 -2 C-16 8 0 18 0 18 C0 18 16 8 16 -2 C16 -10 10 -18 0 -18Z" fill="#A54B23" stroke="#FFFFFF" strokeWidth="2" />
            <path d="M-6 0 L0 -6 L6 0 V6 H-6 Z" fill="#FFFFFF" />
          </g>
        </>
      )}

      {variant === 'couriers' && (
        <>
          <text x="200" y="102" fill="#3B2317" fontSize="16" fontWeight="700" textAnchor="middle" opacity="0.85">
            Tashkent
          </text>
          {/* Active route */}
          <path d="M122 145 L178 168 L224 146 L278 112 L308 82" stroke="#2563EB" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          {/* Green courier */}
          <g transform="translate(56, 68)">
            <circle r="14" fill="#16A34A" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x="-6" y="-4" width="8" height="6" rx="1" fill="#FFFFFF" />
            <path d="M2 -2 H6 L7 1 V2 H2 Z" fill="#FFFFFF" />
          </g>
          {/* Blue courier */}
          <g transform="translate(122, 134)">
            <circle r="15" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x="-6" y="-4" width="8" height="6" rx="1" fill="#FFFFFF" />
            <path d="M2 -2 H6 L7 1 V2 H2 Z" fill="#FFFFFF" />
          </g>
          {/* Orange courier */}
          <g transform="translate(308, 72)">
            <circle r="15" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x="-6" y="-4" width="8" height="6" rx="1" fill="#FFFFFF" />
            <path d="M2 -2 H6 L7 1 V2 H2 Z" fill="#FFFFFF" />
          </g>
          {/* Red courier */}
          <g transform="translate(340, 152)">
            <circle r="14" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x="-6" y="-4" width="8" height="6" rx="1" fill="#FFFFFF" />
            <path d="M2 -2 H6 L7 1 V2 H2 Z" fill="#FFFFFF" />
          </g>
        </>
      )}
    </svg>
  );
};

export const UzbekistanMapSVG: React.FC<{ activeRegion?: string; onSelect?: (name: string) => void }> = ({
  activeRegion = 'Toshkent',
  onSelect,
}) => {
  const regions = [
    { name: 'Qoraqalpog‘iston', d: 'M16,44 L88,20 L118,52 L112,102 L58,108 L18,78 Z', fill: '#EED8C7' },
    { name: 'Xorazm', d: 'M62,108 L108,102 L116,126 L74,132 Z', fill: '#EAD0BC' },
    { name: 'Navoiy', d: 'M116,54 L198,64 L208,118 L158,136 L114,124 Z', fill: '#E5C6AF' },
    { name: 'Buxoro', d: 'M106,126 L158,136 L168,166 L118,164 Z', fill: '#EAD0BC' },
    { name: 'Samarqand', d: 'M172,126 L218,120 L226,154 L176,158 Z', fill: '#D9A989' },
    { name: 'Qashqadaryo', d: 'M162,158 L220,156 L224,186 L164,182 Z', fill: '#E5C6AF' },
    { name: 'Surxondaryo', d: 'M208,184 L244,174 L248,208 L214,208 Z', fill: '#EAD0BC' },
    { name: 'Jizzax', d: 'M216,102 L252,106 L254,142 L222,140 Z', fill: '#DFB698' },
    { name: 'Toshkent', d: 'M248,88 L290,74 L302,106 L278,126 L252,118 Z', fill: '#A54B23' },
    { name: 'Namangan', d: 'M288,102 L322,94 L328,114 L292,118 Z', fill: '#C96D3B' },
    { name: 'Farg‘ona', d: 'M290,118 L328,114 L330,136 L284,134 Z', fill: '#D5875A' },
    { name: 'Andijon', d: 'M324,104 L350,104 L348,126 L326,124 Z', fill: '#DF9B70' },
  ];

  return (
    <svg viewBox="0 0 365 215" className="w-full h-full">
      {regions.map((r) => {
        const isActive = activeRegion === r.name;
        return (
          <path
            key={r.name}
            d={r.d}
            fill={isActive ? '#A54B23' : r.fill}
            stroke="var(--ss-map-stroke)"
            strokeWidth="2"
            className="cursor-pointer transition-colors hover:opacity-90"
            onClick={() => onSelect?.(r.name)}
          >
            <title>{r.name}</title>
          </path>
        );
      })}
    </svg>
  );
};
