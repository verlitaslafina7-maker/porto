import { useState } from 'react';
import { ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/portfolio';
import { PaintSplatter, PaintTube, SparkleIcon } from './StudioArt';

function PlatformGlyph({ platform }: { platform: 'instagram' | 'tiktok' }) {
  if (platform === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <path
        d="M14 4v11.5a3.5 3.5 0 1 1-2.5-3.35V9.1a6.5 6.5 0 1 0 5.5 6.4V9.7a6.6 6.6 0 0 0 3.5 1V7.7a3.8 3.8 0 0 1-3.5-3.7H14Z"
        fill="currentColor"
      />
    </svg>
  );
}

function GalleryCard({ item }: { item: GalleryItem }) {
  const [failed, setFailed] = useState(false);

  const heightClass =
    item.layout === 'hero' || item.layout === 'tall'
      ? 'h-[300px] sm:h-[360px] lg:h-[400px]'
      : 'h-[260px] sm:h-[275px]';

  const platformLabel = item.platform === 'instagram' ? 'Instagram' : 'TikTok';

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${item.title} — buka postingan ${platformLabel} di tab baru`}
      className={`group studio-card relative block overflow-hidden rounded-[1.75rem] bg-white p-2.5 ${
        item.layout === 'hero'
          ? 'md:col-span-7'
          : item.layout === 'tall'
            ? 'md:col-span-5'
            : 'md:col-span-4'
      }`}
    >
      <div className={`relative w-full overflow-hidden rounded-[1.25rem] bg-[#FFE4EF] ${heightClass}`}>
        {!failed ? (
          <img
            src={item.image}
            alt={item.alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FFE4EF] via-white to-[#BFE3F7]/40 p-4 text-center">
            <ImageIcon className="h-9 w-9 text-[#E0218A]" />
            <p className="mt-2 font-display text-sm font-semibold text-[#4A2040]">
              {item.title}
            </p>
          </div>
        )}

        {/* Scrim bawah lembut untuk kontras teks */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#4A2040]/85 via-[#4A2040]/35 to-transparent"
        />

        {/* Ikon kecil penanda tujuan Instagram / TikTok di pojok foto */}
        <span
          title={`Buka di ${platformLabel}`}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#E0218A] shadow-sm transition-colors duration-200 group-hover:bg-[#E0218A] group-hover:text-white"
        >
          <PlatformGlyph platform={item.platform} />
        </span>

        {/* Judul & keterangan */}
        <div className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-3 text-white">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-white/85">
              {item.category} · {platformLabel}
            </p>
            <h3 className="font-display truncate text-lg font-bold leading-snug">
              {item.title}
            </h3>
          </div>
          <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </div>
    </a>
  );
}

export function GallerySection() {
  return (
    <section
      id="galeri"
      className="relative overflow-x-clip px-5 py-16 sm:px-8 sm:py-24 scroll-mt-20"
    >
      {/* Properti tepi section (3 elemen) */}
      <PaintTube
        tubeColor="#E0218A"
        capColor="#FFFFFF"
        className="animate-float-soft pointer-events-none absolute -right-1 top-8 hidden w-11 lg:block opacity-85"
        style={{ ['--prop-rot' as string]: '14deg' }}
      />
      <PaintSplatter
        color="#FFB3D1"
        className="pointer-events-none absolute -left-8 top-14 hidden w-24 md:block opacity-65"
      />

      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <SparkleIcon className="h-5 w-5 shrink-0" color="#E0218A" />
            <h2 className="font-display text-3xl font-bold text-[#4A2040] sm:text-4xl">
              Galeri Karya
            </h2>
          </div>
          <p className="mt-3 text-base font-medium text-[#6E4163]">
            Potongan proyek kreatif, sketsa warna, dan eksperimen cahaya. Klik
            foto mana saja untuk membuka postingannya di Instagram atau TikTok.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-12">
          {GALLERY_ITEMS.map((item) => (
            <GalleryCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
