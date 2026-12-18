import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolio';

export function Navbar({ activeSection }: { activeSection: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#FFB3D1]/55 bg-[#FFE4EF]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Brand wordmark tunggal */}
        <a
          href="#beranda"
          className="font-script whitespace-nowrap shrink-0 text-2xl text-[#E0218A] transition-opacity hover:opacity-85"
        >
          Everlyn
        </a>

        {/* Navigasi desktop */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative whitespace-nowrap shrink-0 py-1 text-sm font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'text-[#E0218A]'
                    : 'text-[#4A2040] hover:text-[#E0218A]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#E0218A] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Tombol menu ponsel */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full bg-white text-[#4A2040] shadow-sm transition-colors hover:bg-[#E0218A] hover:text-white"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Drawer menu ponsel */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Navigasi ponsel"
          className="lg:hidden border-t border-[#FFB3D1]/55 bg-white/95 px-5 py-4 backdrop-blur-md shadow-lg"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={handleLinkClick}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#FFE4EF] text-[#E0218A]'
                        : 'text-[#4A2040] hover:bg-[#FFE4EF]/70 hover:text-[#E0218A]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-[#E0218A]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
