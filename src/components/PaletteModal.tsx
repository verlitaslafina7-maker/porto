import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { PALETTE_LINKS } from '../data/portfolio';

export function PaletteModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSelectSection = (id: string) => {
    onClose();
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-[#4A2040]/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="palette-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="animate-palette-in relative w-full max-w-[540px] rounded-[46%_54%_52%_48%/48%_44%_56%_52%] bg-white px-7 pb-9 pt-8 sm:px-10 sm:pb-11 sm:pt-10 shadow-[0_28px_70px_-18px_rgba(74,32,64,0.38)] ring-2 ring-[#FFB3D1]/70">
        {/* Tombol tutup */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Tutup palet lukis"
          className="absolute right-5 top-5 sm:right-7 sm:top-7 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFE4EF] text-[#4A2040] transition-colors hover:bg-[#E0218A] hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="pr-10 text-left sm:text-center sm:pr-0">
          <h2
            id="palette-modal-title"
            className="font-script text-3xl text-[#E0218A]"
          >
            Palet Studio
          </h2>
          <p className="mt-1 text-sm font-medium text-[#6E4163]">
            Pilih bercak warna untuk melompat ke bagian yang kamu suka
          </p>
        </div>

        {/* Bercak cat sebagai tautan cepat ke tiap section */}
        <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4">
          {PALETTE_LINKS.map((item) => {
            const isLightSwatch =
              item.color === '#FFFFFF' ||
              item.color === '#FFE4EF' ||
              item.color === '#BFE3F7' ||
              item.color === '#FFB3D1';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectSection(item.id)}
                style={{
                  backgroundColor: item.color,
                  borderRadius: item.blobRadius,
                }}
                className={`group flex min-h-[78px] cursor-pointer flex-col items-center justify-center px-3 py-3 text-center transition-transform duration-200 hover:scale-105 active:scale-95 ${
                  item.color === '#FFFFFF'
                    ? 'ring-2 ring-[#FFB3D1] shadow-sm'
                    : 'shadow-[0_8px_18px_-10px_rgba(74,32,64,0.32)]'
                }`}
              >
                <span
                  className={`font-display text-[15px] font-semibold leading-tight ${
                    isLightSwatch ? 'text-[#4A2040]' : 'text-white'
                  }`}
                >
                  {item.label}
                </span>
                <span
                  className={`mt-1 text-[11px] font-semibold ${
                    isLightSwatch ? 'text-[#6E4163]' : 'text-white/90'
                  }`}
                >
                  {item.note}
                </span>
              </button>
            );
          })}

          {/* Lubang ibu jari khas palet lukis */}
          <div
            aria-hidden="true"
            className="hidden sm:flex flex-col items-center justify-center rounded-full"
          >
            <div className="h-16 w-16 rounded-full bg-[#FFE4EF] shadow-inner ring-2 ring-[#FFB3D1]/60" />
          </div>
        </div>

        <p className="mt-6 text-center text-xs font-medium text-[#6E4163]">
          Klik di luar palet atau tekan Esc untuk menutup
        </p>
      </div>
    </div>
  );
}
