import { ArrowDownRight, Palette } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import {
  HeroEasel,
  PaintBrush,
  PaintSplatter,
  PaintTube,
  SparkleIcon,
} from './StudioArt';

export function HeroSection({ onOpenPalette }: { onOpenPalette: () => void }) {
  return (
    <section
      id="beranda"
      className="relative overflow-x-clip px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:pt-20 scroll-mt-20"
    >
      {/* Properti studio di tepi section — maksimal 4 properti, tidak menutupi teks */}
      <PaintSplatter
        color="#FFB3D1"
        className="pointer-events-none absolute -left-8 top-6 hidden w-28 sm:block opacity-75"
        style={{ ['--prop-rot' as string]: '-12deg' }}
      />
      <PaintTube
        tubeColor="#BFE3F7"
        capColor="#E0218A"
        className="animate-float-slow pointer-events-none absolute right-6 top-8 hidden w-12 lg:block opacity-85"
        style={{ ['--prop-rot' as string]: '18deg' }}
      />
      <PaintBrush
        handleColor="#FFB3D1"
        tipColor="#E0218A"
        className="animate-float-soft pointer-events-none absolute bottom-10 left-4 hidden w-8 xl:block opacity-85"
        style={{ ['--prop-rot' as string]: '-24deg' }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Kolom kiri: tipografi utama & tombol */}
        <div className="relative z-10 text-center lg:col-span-6 lg:text-left">
          <div className="inline-flex items-center justify-center lg:justify-start gap-2 text-sm font-semibold text-[#C41877]">
            <SparkleIcon className="h-4 w-4" color="#E0218A" />
            <span>{PROFILE.major}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.city}</span>
          </div>

          <h1 className="font-script mt-3 text-[clamp(3.6rem,8vw,5.8rem)] leading-[1.08] text-[#E0218A] drop-shadow-[0_4px_0_rgba(255,255,255,0.9)]">
            {PROFILE.name}
          </h1>

          <p className="font-display mt-4 text-2xl font-semibold tracking-wide text-[#4A2040] sm:text-3xl">
            {PROFILE.tagline}
          </p>

          <p className="mx-auto mt-5 max-w-lg text-base font-medium leading-relaxed text-[#6E4163] lg:mx-0 sm:text-[17px]">
            Selamat datang di ruang lukis kecilku. Di sini aku meramu komunikasi
            visual, cerita dokumenter, dan sentuhan estetika hangat menjadi
            karya yang jujur dan penuh warna.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#galeri"
              className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-full bg-[#E0218A] px-7 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(224,33,138,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C41877]"
            >
              Lihat Galeri Karya
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onOpenPalette}
              className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-white px-6 py-3 text-sm font-bold text-[#4A2040] shadow-[0_8px_20px_-10px_rgba(74,32,64,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFE4EF] hover:text-[#E0218A]"
            >
              <Palette className="h-4 w-4 text-[#E0218A]" />
              Buka Palet Warna
            </button>
          </div>
        </div>

        {/* Kolom kanan: ilustrasi easel interaktif */}
        <div className="relative z-10 lg:col-span-6">
          <div className="mx-auto max-w-[430px] text-center">
            <HeroEasel onClick={onOpenPalette} />
          </div>
        </div>
      </div>
    </section>
  );
}
