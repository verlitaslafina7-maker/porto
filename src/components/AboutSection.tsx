import { useState } from 'react';
import { Palette } from 'lucide-react';
import { INTERESTS, PROFILE } from '../data/portfolio';
import { PaintSplatter, PaintTube, SparkleIcon } from './StudioArt';

export function AboutSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="tentang"
      className="relative overflow-x-clip px-5 py-16 sm:px-8 sm:py-24 scroll-mt-20"
    >
      {/* Properti tepi section (3 elemen) */}
      <PaintSplatter
        color="#FFFFFF"
        accent="#FFB3D1"
        className="pointer-events-none absolute -right-10 top-10 hidden w-28 md:block opacity-85"
      />
      <PaintTube
        tubeColor="#FFB3D1"
        capColor="#4A2040"
        className="animate-float-soft pointer-events-none absolute bottom-12 left-4 hidden w-11 lg:block opacity-80"
        style={{ ['--prop-rot' as string]: '-15deg' }}
      />

      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-center gap-3">
          <SparkleIcon className="h-5 w-5 shrink-0" color="#E0218A" />
          <h2 className="font-display text-3xl font-bold text-[#4A2040] sm:text-4xl">
            Tentang Aku
          </h2>
        </div>

        <div className="studio-card-static grid items-stretch gap-8 rounded-[2rem] p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
          {/* Foto profil Everlyn */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-[1.5rem] bg-[#FFE4EF]">
              {!imgFailed ? (
                <img
                  src={PROFILE.portrait}
                  alt="Potret Everlyn memegang kuas di dalam studio lukis bernuansa pink pastel"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full min-h-[340px] flex-col items-center justify-center bg-gradient-to-br from-[#FFE4EF] via-white to-[#BFE3F7]/40 p-6 text-center">
                  <Palette className="h-12 w-12 text-[#E0218A]" />
                  <p className="font-script mt-3 text-3xl text-[#E0218A]">
                    Everlyn
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#6E4163]">
                    Foto Profil Studio
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Bio singkat & minat */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-bold text-[#C41877]">
              Hai, aku Everlyn!
            </p>
            <h3 className="font-display text-balance mt-2 text-2xl font-bold leading-snug text-[#4A2040] sm:text-3xl">
              Merangkai cerita yang terasa dekat lewat warna, gerak, dan cahaya.
            </h3>

            <p className="mt-5 text-base font-medium leading-relaxed text-[#4A2040]/90">
              Sebagai mahasiswi Ilmu Komunikasi di {PROFILE.city}, aku percaya
              pesan yang baik bukan hanya terbaca rapi, tetapi juga meninggalkan
              rasa hangat. Sehari-hari aku membagi waktu antara kelas teori
              media, menyusun identitas visual, memotret momen kecil di sekitar
              kampus, dan bereksperimen dengan kuas lukis maupun kuas rias.
            </p>
            <p className="mt-4 text-base font-medium leading-relaxed text-[#6E4163]">
              Portofolio ini adalah versi mini dari studio impianku—cerah,
              tertata, dan selalu punya ruang untuk kolaborasi kreatif yang
              menyenangkan.
            </p>

            <div className="mt-8 border-t border-[#FFB3D1]/60 pt-6">
              <p className="font-display text-sm font-bold text-[#4A2040]">
                Minat &amp; Eksplorasi
              </p>
              <p className="mt-2.5 text-sm font-semibold leading-loose text-[#6E4163] sm:text-[15px]">
                {INTERESTS.map((interest, idx) => (
                  <span key={interest}>
                    {interest}
                    {idx < INTERESTS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="mx-2.5 text-[#E0218A]"
                      >
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
