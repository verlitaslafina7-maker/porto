import { ExternalLink, Music2 } from 'lucide-react';
import { FAVORITE_SONGS, SongItem } from '../data/portfolio';
import { PaintBrush, PaintSplatter, SparkleIcon } from './StudioArt';

function SongCoverArt({ song }: { song: SongItem }) {
  return (
    <div
      style={{ backgroundColor: song.coverBg }}
      className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl shadow-inner ring-1 ring-[#FFB3D1]/60"
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" fill="none" className="h-full w-full">
        <circle cx="52" cy="14" r="18" fill={song.coverSecondary} fillOpacity="0.65" />
        <circle cx="14" cy="52" r="20" fill={song.coverAccent} fillOpacity="0.18" />
        {/* Piringan hitam mini */}
        <circle cx="32" cy="32" r="19" fill="#4A2040" />
        <circle cx="32" cy="32" r="14" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1" />
        <circle cx="32" cy="32" r="7.5" fill={song.coverAccent} />
        <circle cx="32" cy="32" r="2.2" fill="#FFFFFF" />
      </svg>
    </div>
  );
}

export function SongsSection() {
  return (
    <section
      id="lagu"
      className="relative overflow-x-clip px-5 py-16 sm:px-8 sm:py-24 scroll-mt-20"
    >
      {/* Properti tepi section (3 elemen) */}
      <PaintSplatter
        color="#FFFFFF"
        accent="#BFE3F7"
        className="pointer-events-none absolute -left-8 top-12 hidden w-28 md:block opacity-85"
      />
      <PaintBrush
        handleColor="#FFB3D1"
        tipColor="#E0218A"
        className="animate-float-slow pointer-events-none absolute right-5 bottom-12 hidden w-8 lg:block opacity-80"
        style={{ ['--prop-rot' as string]: '-20deg' }}
      />

      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <SparkleIcon className="h-5 w-5 shrink-0" color="#E0218A" />
              <h2 className="font-display text-3xl font-bold text-[#4A2040] sm:text-4xl">
                Lagu Favorit
              </h2>
            </div>
            <p className="mt-3 text-base font-medium text-[#6E4163]">
              Daftar putar yang paling sering menemani sesi melukis, mengedit
              foto, dan menulis esai larut malam.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#C41877]">
            <Music2 className="h-4 w-4" />
            <span>5 Lagu Pilihan Studio</span>
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {FAVORITE_SONGS.map((song, idx) => (
            <article
              key={song.id}
              className={`studio-card-static flex flex-col gap-4 rounded-[1.75rem] p-5 sm:p-6 ${
                idx === 4 ? 'lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-[660px]' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 items-center gap-4">
                  <SongCoverArt song={song} />
                  <div className="min-w-0">
                    <h3 className="font-display truncate text-lg font-bold text-[#4A2040] sm:text-xl">
                      {song.title}
                    </h3>
                    <p className="truncate text-sm font-bold text-[#C41877]">
                      {song.artist}
                    </p>
                    <p className="mt-0.5 truncate text-xs font-medium text-[#6E4163]">
                      {song.mood}
                    </p>
                  </div>
                </div>

                <a
                  href={song.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#FFE4EF] px-3.5 py-2 text-xs font-bold text-[#4A2040] transition-colors duration-200 hover:bg-[#E0218A] hover:text-white"
                >
                  <span className="hidden sm:inline">Buka di Spotify</span>
                  <span className="sm:hidden">Spotify</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Pemutar Spotify tersemat */}
              <div className="overflow-hidden rounded-xl bg-[#FFE4EF]/45">
                <iframe
                  title={`Pemutar Spotify: ${song.title} oleh ${song.artist}`}
                  src={`https://open.spotify.com/embed/track/${song.spotifyTrackId}?utm_source=generator`}
                  width="100%"
                  height="80"
                  frameBorder="0"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="block w-full"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
