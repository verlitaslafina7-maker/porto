import React from 'react';

/**
 * Koleksi ilustrasi SVG sebaris bergaya studio lukis ala Barbie.
 * Seluruh properti ringan, bersih, dan ditempatkan hanya di tepi section.
 */

export function SparkleIcon({
  className = 'w-5 h-5',
  color = '#E0218A',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2C12.5 7.5 16.5 11.5 22 12C16.5 12.5 12.5 16.5 12 22C11.5 16.5 7.5 12.5 2 12C7.5 11.5 11.5 7.5 12 2Z"
        fill={color}
      />
    </svg>
  );
}

export function PaintSplatter({
  className = 'w-16 h-16',
  color = '#FFB3D1',
  accent = '#FFFFFF',
  style,
}: {
  className?: string;
  color?: string;
  accent?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M52 14C62 12 67 24 76 28C86 32 90 45 84 55C78 65 72 64 66 73C60 82 47 89 37 82C27 75 29 64 21 57C13 50 11 36 22 28C33 20 42 16 52 14Z"
        fill={color}
        fillOpacity="0.62"
      />
      <circle cx="84" cy="22" r="4.5" fill={color} fillOpacity="0.58" />
      <circle cx="15" cy="70" r="5" fill={color} fillOpacity="0.5" />
      <circle cx="76" cy="82" r="3.2" fill={color} fillOpacity="0.65" />
      <path
        d="M36 33C42 29 50 28 54 31"
        stroke={accent}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeOpacity="0.72"
      />
    </svg>
  );
}

export function PaintTube({
  className = 'w-14 h-20',
  tubeColor = '#FFB3D1',
  capColor = '#E0218A',
  labelColor = '#FFFFFF',
  style,
}: {
  className?: string;
  tubeColor?: string;
  capColor?: string;
  labelColor?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 64 96"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* Ujung lipatan bawah */}
      <rect x="13" y="76" width="38" height="10" rx="3" fill={tubeColor} />
      <path
        d="M17 81H47"
        stroke="#4A2040"
        strokeOpacity="0.22"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Badan tube */}
      <path
        d="M14 78L20 26H44L50 78H14Z"
        fill={labelColor}
        stroke="#4A2040"
        strokeOpacity="0.16"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Pita warna cat */}
      <path d="M18.5 40H45.5L47.5 62H16.5L18.5 40Z" fill={tubeColor} />
      <rect x="24" y="48" width="16" height="4" rx="2" fill={labelColor} fillOpacity="0.85" />
      <rect x="27" y="54" width="10" height="2.5" rx="1.25" fill={labelColor} fillOpacity="0.65" />
      {/* Leher dan tutup */}
      <path d="M24 26L27 18H37L40 26H24Z" fill="#E8D8E2" />
      <rect x="25" y="8" width="14" height="11" rx="3" fill={capColor} />
      <line x1="29" y1="10" x2="29" y2="17" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function PaintBrush({
  className = 'w-10 h-28',
  handleColor = '#E0218A',
  tipColor = '#BFE3F7',
  style,
}: {
  className?: string;
  handleColor?: string;
  tipColor?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 40 120"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* Ujung bulu kuas */}
      <path
        d="M20 6C26 14 29 22 27 32H13C11 22 14 14 20 6Z"
        fill="#F4E3D7"
        stroke="#4A2040"
        strokeOpacity="0.14"
        strokeWidth="1.5"
      />
      {/* Cat di ujung kuas */}
      <path d="M20 6C24 11 26.5 16 27 21H13C13.5 16 16 11 20 6Z" fill={tipColor} />
      {/* Ferrule logam */}
      <rect x="13" y="31" width="14" height="16" rx="2" fill="#E9ECF2" />
      <line x1="13" y1="36" x2="27" y2="36" stroke="#C5CBD6" strokeWidth="1.5" />
      <line x1="13" y1="42" x2="27" y2="42" stroke="#C5CBD6" strokeWidth="1.5" />
      {/* Gagang kuas */}
      <path
        d="M14 47H26L23 110C22.8 113 21.6 115 20 115C18.4 115 17.2 113 17 110L14 47Z"
        fill={handleColor}
      />
      <line x1="18.2" y1="53" x2="19.3" y2="104" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function FloatingPaletteIcon({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 8C17.5 8 7 18.2 7 31.4C7 44.6 17.8 54 31.5 54C36.6 54 40 50.8 40 46.8C40 44.8 39.1 43.2 38.2 41.8C37.3 40.4 38.4 38.4 40.4 38.4H45.2C52.4 38.4 57 33.8 57 27.2C57 16.2 46.2 8 32 8Z"
        fill="#FFFFFF"
        stroke="#4A2040"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Lubang ibu jari */}
      <circle cx="46.5" cy="27.5" r="4.5" fill="#FFE4EF" stroke="#4A2040" strokeWidth="2" />
      {/* Bercak warna */}
      <circle cx="21" cy="24" r="5" fill="#E0218A" />
      <circle cx="32" cy="18" r="4.6" fill="#FFB3D1" />
      <circle cx="19" cy="36" r="4.8" fill="#BFE3F7" />
      <circle cx="29" cy="43" r="4.5" fill="#F472B6" />
    </svg>
  );
}

export function HeroEasel({
  onClick,
}: {
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Buka palet navigasi warna dari easel"
      className="group relative mx-auto block w-full max-w-[410px] cursor-pointer rounded-[2rem] p-2 transition-transform duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] focus-visible:outline-offset-4"
    >
      <svg
        viewBox="0 0 420 460"
        fill="none"
        className="w-full h-auto drop-shadow-[0_22px_36px_rgba(74,32,64,0.16)]"
      >
        {/* Bayangan lembut di lantai */}
        <ellipse cx="210" cy="436" rx="138" ry="16" fill="#E0218A" fillOpacity="0.11" />

        {/* Bintang kilau halus sekitar easel */}
        <path
          d="M54 96C55.5 103 60 107.5 67 109C60 110.5 55.5 115 54 122C52.5 115 48 110.5 41 109C48 107.5 52.5 103 54 96Z"
          fill="#E0218A"
          className="transition-transform duration-300 origin-[54px_109px] group-hover:scale-125"
        />
        <path
          d="M368 62C369 68 372.5 71.5 378 72.5C372.5 73.5 369 77 368 83C367 77 363.5 73.5 358 72.5C363.5 71.5 367 68 368 62Z"
          fill="#FFFFFF"
        />
        <path
          d="M380 154C381 159 384 162 389 163C384 164 381 167 380 172C379 167 376 164 371 163C376 162 379 159 380 154Z"
          fill="#BFE3F7"
        />

        {/* Kaki belakang easel */}
        <path
          d="M202 86L218 86L222 418C222 422 218 425 214 425H206C202 425 198 422 198 418L202 86Z"
          fill="#D9B199"
        />
        {/* Kaki kiri & kanan easel */}
        <path
          d="M196 52L216 54L126 424C124.5 430 119 433 113 431C107 429.5 104 424 105.5 418L196 52Z"
          fill="#F2D4C2"
          stroke="#4A2040"
          strokeOpacity="0.16"
          strokeWidth="2"
        />
        <path
          d="M224 52L204 54L294 424C295.5 430 301 433 307 431C313 429.5 316 424 314.5 418L224 52Z"
          fill="#EBC6B1"
          stroke="#4A2040"
          strokeOpacity="0.16"
          strokeWidth="2"
        />
        {/* Puncak tiang tengah */}
        <rect x="197" y="34" width="26" height="44" rx="8" fill="#F2D4C2" stroke="#4A2040" strokeOpacity="0.16" strokeWidth="2" />
        {/* Palang bawah */}
        <rect x="136" y="346" width="148" height="15" rx="6" fill="#E6BCA4" />

        {/* Bingkai kanvas putih */}
        <rect
          x="74"
          y="78"
          width="272"
          height="236"
          rx="18"
          fill="#FFFFFF"
          stroke="#4A2040"
          strokeOpacity="0.14"
          strokeWidth="2.5"
        />

        {/* Area lukisan di dalam kanvas */}
        <clipPath id="everlyn-canvas-clip">
          <rect x="88" y="92" width="244" height="208" rx="12" />
        </clipPath>
        <g clipPath="url(#everlyn-canvas-clip)">
          <rect x="88" y="92" width="244" height="208" fill="#FFF7FA" />
          {/* Lapisan sapuan cat langit baby blue lembut */}
          <path
            d="M84 128C136 96 206 110 264 98C294 92 320 96 340 108V166C290 158 220 172 164 156C124 145 100 156 84 162V128Z"
            fill="#BFE3F7"
            fillOpacity="0.68"
          />
          {/* Sapuan cat pink lembut */}
          <path
            d="M80 186C132 146 218 190 278 158C306 143 326 154 344 166V250C284 236 226 266 156 244C116 232 94 238 80 246V186Z"
            fill="#FFB3D1"
            fillOpacity="0.88"
          />
          {/* Sapuan cat Barbie pink utama */}
          <path
            d="M114 236C166 206 234 218 286 196C306 188 324 198 340 208V304H84V256C94 248 104 242 114 236Z"
            fill="#E0218A"
            fillOpacity="0.22"
          />
          {/* Awan putih impasto */}
          <ellipse cx="144" cy="142" rx="36" ry="18" fill="#FFFFFF" fillOpacity="0.85" />
          <ellipse cx="172" cy="148" rx="28" ry="14" fill="#FFFFFF" fillOpacity="0.9" />
          <ellipse cx="272" cy="128" rx="34" ry="15" fill="#FFFFFF" fillOpacity="0.8" />
          {/* Goresan kelopak bunga abstrak di bagian bawah */}
          <circle cx="136" cy="248" r="18" fill="#E0218A" fillOpacity="0.72" />
          <circle cx="162" cy="236" r="13" fill="#FFFFFF" fillOpacity="0.9" />
          <circle cx="242" cy="244" r="21" fill="#E0218A" fillOpacity="0.62" />
          <circle cx="278" cy="252" r="16" fill="#FFB3D1" />
          <circle cx="204" cy="260" r="15" fill="#BFE3F7" fillOpacity="0.85" />
          {/* Bintang kecil emas/pink di kanvas */}
          <path
            d="M210 156C211.2 162 214.5 165.5 220 166.5C214.5 167.5 211.2 171 210 177C208.8 171 205.5 167.5 200 166.5C205.5 165.5 208.8 162 210 156Z"
            fill="#E0218A"
          />
          {/* Teks tipis pada kanvas */}
          <text
            x="210"
            y="206"
            textAnchor="middle"
            fill="#4A2040"
            fontFamily="Pacifico, cursive"
            fontSize="26"
          >
            Klik Palet!
          </text>
          <text
            x="210"
            y="224"
            textAnchor="middle"
            fill="#4A2040"
            fillOpacity="0.72"
            fontFamily="Quicksand, sans-serif"
            fontWeight="700"
            fontSize="11.5"
            letterSpacing="0.8"
          >
            PILIH WARNA &amp; JELAJAHI
          </text>
        </g>

        {/* Rak penyangga kanvas */}
        <rect
          x="64"
          y="308"
          width="292"
          height="20"
          rx="9"
          fill="#E8BEA7"
          stroke="#4A2040"
          strokeOpacity="0.16"
          strokeWidth="2"
        />

        {/* Gelas kecil berisi kuas di sisi kiri rak */}
        <g transform="translate(88, 250)">
          <line x1="12" y1="6" x2="20" y2="38" stroke="#E0218A" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="11" cy="5" r="3.5" fill="#BFE3F7" />
          <line x1="28" y1="2" x2="24" y2="38" stroke="#4A2040" strokeWidth="4" strokeLinecap="round" />
          <circle cx="28" cy="1" r="3.2" fill="#FFB3D1" />
          <rect x="6" y="32" width="32" height="28" rx="6" fill="#FFFFFF" stroke="#4A2040" strokeOpacity="0.2" strokeWidth="2" />
          <rect x="10" y="42" width="24" height="14" rx="3" fill="#BFE3F7" fillOpacity="0.55" />
        </g>

        {/* Tube cat mini di sisi kanan rak */}
        <g transform="translate(274, 290) rotate(-6)">
          <rect x="0" y="4" width="38" height="14" rx="3" fill="#FFFFFF" stroke="#4A2040" strokeOpacity="0.18" strokeWidth="1.8" />
          <rect x="11" y="4" width="16" height="14" fill="#E0218A" fillOpacity="0.82" />
          <rect x="38" y="7" width="8" height="8" rx="2" fill="#FFB3D1" />
        </g>
      </svg>

      <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#4A2040] shadow-[0_6px_18px_-8px_rgba(74,32,64,0.22)] transition-colors duration-200 group-hover:bg-[#E0218A] group-hover:text-white">
        <span className="h-2.5 w-2.5 rounded-full bg-[#E0218A] group-hover:bg-white" />
        Sentuh easel untuk membuka palet
      </span>
    </button>
  );
}

export function SkillStudioIcon({
  variant,
}: {
  variant: 'desain' | 'branding' | 'foto' | 'tulis' | 'makeup';
}) {
  if (variant === 'desain') {
    return (
      <svg viewBox="0 0 56 56" fill="none" className="w-12 h-12" aria-hidden="true">
        <rect x="6" y="6" width="44" height="44" rx="14" fill="#FFE4EF" />
        <path d="M18 39L37 20C39 18 41 18 42.5 19.5C44 21 44 23 42 25L23 44H18V39Z" fill="#E0218A" />
        <path d="M16 40C14 38 14 34 18 32C20 34 21 37 19 41L16 40Z" fill="#BFE3F7" />
        <circle cx="19" cy="19" r="5" fill="#FFB3D1" />
      </svg>
    );
  }
  if (variant === 'branding') {
    return (
      <svg viewBox="0 0 56 56" fill="none" className="w-12 h-12" aria-hidden="true">
        <rect x="6" y="6" width="44" height="44" rx="14" fill="#FFE4EF" />
        <rect x="16" y="21" width="24" height="20" rx="5" fill="#FFFFFF" stroke="#E0218A" strokeWidth="2.5" />
        <rect x="20" y="26" width="16" height="10" rx="2.5" fill="#FFB3D1" />
        <rect x="22" y="13" width="12" height="8" rx="3" fill="#BFE3F7" />
        <circle cx="28" cy="31" r="2.6" fill="#FFFFFF" />
      </svg>
    );
  }
  if (variant === 'foto') {
    return (
      <svg viewBox="0 0 56 56" fill="none" className="w-12 h-12" aria-hidden="true">
        <rect x="6" y="6" width="44" height="44" rx="14" fill="#FFE4EF" />
        <rect x="12" y="19" width="32" height="22" rx="6" fill="#FFFFFF" stroke="#4A2040" strokeWidth="2.4" />
        <path d="M21 19L24 14H32L35 19H21Z" fill="#FFB3D1" />
        <circle cx="28" cy="30" r="7" fill="#BFE3F7" stroke="#E0218A" strokeWidth="2.5" />
        <circle cx="38" cy="24" r="2" fill="#E0218A" />
      </svg>
    );
  }
  if (variant === 'tulis') {
    return (
      <svg viewBox="0 0 56 56" fill="none" className="w-12 h-12" aria-hidden="true">
        <rect x="6" y="6" width="44" height="44" rx="14" fill="#FFE4EF" />
        <rect x="14" y="13" width="24" height="30" rx="5" fill="#FFFFFF" stroke="#4A2040" strokeOpacity="0.3" strokeWidth="2" />
        <line x1="20" y1="22" x2="32" y2="22" stroke="#FFB3D1" strokeWidth="3" strokeLinecap="round" />
        <line x1="20" y1="29" x2="30" y2="29" stroke="#BFE3F7" strokeWidth="3" strokeLinecap="round" />
        <path d="M28 38L41 25L45 29L32 42L27 43L28 38Z" fill="#E0218A" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 56 56" fill="none" className="w-12 h-12" aria-hidden="true">
      <rect x="6" y="6" width="44" height="44" rx="14" fill="#FFE4EF" />
      <path d="M20 15C23 11 33 11 36 15C38 18 37 25 32 27H24C19 25 18 18 20 15Z" fill="#FFB3D1" />
      <rect x="24" y="27" width="8" height="7" rx="1.5" fill="#BFE3F7" />
      <rect x="25" y="34" width="6" height="11" rx="3" fill="#E0218A" />
      <path d="M23 17C26 14 30 14 33 17" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
