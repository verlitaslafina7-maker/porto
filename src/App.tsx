import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BestPeopleSection } from './components/BestPeopleSection';
import { ContactSection } from './components/ContactSection';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PaletteModal } from './components/PaletteModal';
import { SkillsSection } from './components/SkillsSection';
import { SongsSection } from './components/SongsSection';
import { FloatingPaletteIcon } from './components/StudioArt';
import { NAV_ITEMS, PROFILE } from './data/portfolio';

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('beranda');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen text-[#4A2040]">
      <Navbar activeSection={activeSection} />

      <main>
        <HeroSection onOpenPalette={() => setPaletteOpen(true)} />
        <AboutSection />
        <SkillsSection />
        <GallerySection />
        <SongsSection />
        <BestPeopleSection />
        <ContactSection />
      </main>

      <footer className="border-t border-[#FFB3D1]/60 bg-white/65 px-5 py-8 text-center backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 sm:flex-row">
          <p className="font-script text-xl text-[#E0218A]">{PROFILE.name}</p>
          <p className="text-xs font-semibold text-[#6E4163]">
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.tagline}
          </p>
        </div>
      </footer>

      {/* Ikon palet lukis melayang di pojok kanan bawah layar */}
      <button
        type="button"
        onClick={() => setPaletteOpen(true)}
        aria-label="Buka palet navigasi lukis"
        title="Buka Palet Warna"
        className="fixed bottom-5 right-5 z-30 inline-flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-white shadow-[0_12px_28px_-8px_rgba(74,32,64,0.28)] ring-2 ring-[#FFB3D1] transition-transform duration-200 hover:scale-110 active:scale-95"
      >
        <FloatingPaletteIcon className="h-9 w-9" />
      </button>

      {/* Modal palet interaktif */}
      <PaletteModal
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
      />
    </div>
  );
}
