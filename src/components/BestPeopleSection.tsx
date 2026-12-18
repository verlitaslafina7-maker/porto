import { useEffect, useRef, useState } from 'react';
import { Heart } from 'lucide-react';
import { BEST_PEOPLE, BestPerson, PROFILE } from '../data/portfolio';
import { PaintSplatter, PaintTube, SparkleIcon } from './StudioArt';

/**
 * Menghitung titik ujung panah di tepi lingkaran tengah Everlyn
 * agar kurva panah berhenti rapi dan arah segitiga tepat.
 */
function getArrowGeometry(person: BestPerson) {
  const centerX = 450;
  const centerY = 280;
  const personRadius = 48;
  const centerRadius = 74;

  // Vektor arah dari titik awal ke titik kontrol
  const startDx = person.qcx - person.cx;
  const startDy = person.qcy - person.cy;
  const startLen = Math.hypot(startDx, startDy) || 1;
  const sx = person.cx + (startDx / startLen) * personRadius;
  const sy = person.cy + (startDy / startLen) * personRadius;

  // Vektor arah dari titik kontrol ke pusat Everlyn
  const endDx = centerX - person.qcx;
  const endDy = centerY - person.qcy;
  const endLen = Math.hypot(endDx, endDy) || 1;
  const ex = centerX - (endDx / endLen) * (centerRadius + 4);
  const ey = centerY - (endDy / endLen) * (centerRadius + 4);

  // Sudut ujung panah
  const angle = Math.atan2(endDy, endDx);
  const headSize = 11;
  const p1x = ex - headSize * Math.cos(angle - Math.PI / 6);
  const p1y = ey - headSize * Math.sin(angle - Math.PI / 6);
  const p2x = ex - headSize * Math.cos(angle + Math.PI / 6);
  const p2y = ey - headSize * Math.sin(angle + Math.PI / 6);

  return {
    pathD: `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${person.qcx} ${person.qcy} ${ex.toFixed(1)} ${ey.toFixed(1)}`,
    headPoints: `${ex.toFixed(1)},${ey.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}`,
  };
}

export function BestPeopleSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [activePerson, setActivePerson] = useState<BestPerson>(BEST_PEOPLE[0]);
  const [portraitFailed, setPortraitFailed] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="orang-terbaik"
      className="relative overflow-x-clip px-5 py-16 sm:px-8 sm:py-24 scroll-mt-20"
    >
      {/* Properti tepi section (3 elemen) */}
      <PaintTube
        tubeColor="#BFE3F7"
        capColor="#E0218A"
        className="animate-float-soft pointer-events-none absolute left-4 top-10 hidden w-11 lg:block opacity-80"
        style={{ ['--prop-rot' as string]: '-16deg' }}
      />
      <PaintSplatter
        color="#FFB3D1"
        className="pointer-events-none absolute -right-10 bottom-10 hidden w-28 md:block opacity-65"
      />

      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <SparkleIcon className="h-5 w-5 shrink-0" color="#E0218A" />
            <h2 className="font-display text-3xl font-bold text-[#4A2040] sm:text-4xl">
              Orang-Orang Terbaik
            </h2>
          </div>
          <p className="mt-3 text-base font-medium text-[#6E4163]">
            Lingkaran hangat yang selalu menyalakan semangat di balik setiap
            karya. Sentuh atau arahkan kursor ke lingkaran untuk membaca cerita
            singkat mereka.
          </p>
        </div>

        {/* Peta relasi SVG untuk Desktop & Tablet */}
        <div className="studio-card-static mt-10 hidden md:block rounded-[2rem] p-6 lg:p-8">
          <div className="relative mx-auto max-w-[900px]">
            <svg
              viewBox="0 0 900 560"
              className="h-auto w-full overflow-visible"
              role="img"
              aria-label="Peta relasi Everlyn dikelilingi oleh enam orang terbaik"
            >
              <defs>
                <clipPath id="everlyn-center-clip">
                  <circle cx="450" cy="280" r="62" />
                </clipPath>
              </defs>

              {/* Cincin dekoratif lembut di belakang Everlyn */}
              <circle
                cx="450"
                cy="280"
                r="142"
                fill="none"
                stroke="#FFE4EF"
                strokeWidth="2"
                strokeDasharray="6 8"
              />
              <circle
                cx="450"
                cy="280"
                r="245"
                fill="none"
                stroke="#FFB3D1"
                strokeOpacity="0.35"
                strokeWidth="1.5"
                strokeDasharray="4 10"
              />

              {/* Panah melengkung dari tiap lingkaran menuju tengah */}
              {BEST_PEOPLE.map((person, index) => {
                const { pathD, headPoints } = getArrowGeometry(person);
                const isSelected = activePerson.id === person.id;
                const delayMs = index * 110;

                return (
                  <g key={`arrow-${person.id}`}>
                    <path
                      d={pathD}
                      fill="none"
                      stroke={isSelected ? '#E0218A' : '#FFB3D1'}
                      strokeWidth={isSelected ? 3.5 : 2.5}
                      strokeLinecap="round"
                      style={{
                        ['--path-len' as string]: '360',
                        transitionDelay: `${delayMs}ms`,
                      }}
                      className={`relation-path ${inView ? 'relation-path-visible' : ''}`}
                    />
                    <polygon
                      points={headPoints}
                      fill={isSelected ? '#E0218A' : '#FFB3D1'}
                      style={{ transitionDelay: `${delayMs + 600}ms` }}
                      className={`relation-arrow-head ${inView ? 'relation-arrow-head-visible' : ''}`}
                    />
                    {/* Label hubungan di dekat panah */}
                    <g
                      transform={`translate(${person.labelX}, ${person.labelY})`}
                    >
                      <rect
                        x="-48"
                        y="-13"
                        width="96"
                        height="26"
                        rx="13"
                        fill={isSelected ? '#E0218A' : '#FFFFFF'}
                        stroke={isSelected ? '#E0218A' : '#FFB3D1'}
                        strokeWidth="1.5"
                      />
                      <text
                        x="0"
                        y="4"
                        textAnchor="middle"
                        fontFamily="Quicksand, sans-serif"
                        fontSize="11.5"
                        fontWeight="700"
                        fill={isSelected ? '#FFFFFF' : '#4A2040'}
                      >
                        {person.relation}
                      </text>
                    </g>
                  </g>
                );
              })}

              {/* Lingkaran tengah: Everlyn */}
              <g>
                <circle
                  cx="450"
                  cy="280"
                  r="72"
                  fill="#FFE4EF"
                  stroke="#E0218A"
                  strokeWidth="4"
                />
                {!portraitFailed ? (
                  <image
                    href={PROFILE.portrait}
                    x="388"
                    y="218"
                    width="124"
                    height="124"
                    preserveAspectRatio="xMidYMin slice"
                    clipPath="url(#everlyn-center-clip)"
                    onError={() => setPortraitFailed(true)}
                  />
                ) : (
                  <text
                    x="450"
                    y="292"
                    textAnchor="middle"
                    fontFamily="Pacifico, cursive"
                    fontSize="38"
                    fill="#E0218A"
                  >
                    E
                  </text>
                )}
                <rect
                  x="398"
                  y="334"
                  width="104"
                  height="28"
                  rx="14"
                  fill="#E0218A"
                />
                <text
                  x="450"
                  y="353"
                  textAnchor="middle"
                  fontFamily="Pacifico, cursive"
                  fontSize="17"
                  fill="#FFFFFF"
                >
                  Everlyn
                </text>
              </g>

              {/* Lingkaran orang-orang terbaik */}
              {BEST_PEOPLE.map((person) => {
                const isSelected = activePerson.id === person.id;
                return (
                  <g
                    key={person.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${person.name}, ${person.relation}. Klik untuk membaca cerita.`}
                    aria-pressed={isSelected}
                    onClick={() => setActivePerson(person)}
                    onMouseEnter={() => setActivePerson(person)}
                    onFocus={() => setActivePerson(person)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActivePerson(person);
                      }
                    }}
                    className="cursor-pointer outline-none"
                  >
                    <circle
                      cx={person.cx}
                      cy={person.cy}
                      r={isSelected ? 52 : 46}
                      fill={person.color}
                      stroke={isSelected ? '#E0218A' : person.ringColor}
                      strokeWidth={isSelected ? 4 : 2.5}
                      style={{
                        transition: 'r 200ms ease, stroke-width 200ms ease',
                      }}
                    />
                    <text
                      x={person.cx}
                      y={person.cy + 7}
                      textAnchor="middle"
                      fontFamily="Fredoka, sans-serif"
                      fontSize="20"
                      fontWeight="700"
                      fill={person.textColor}
                    >
                      {person.initials}
                    </text>
                    <rect
                      x={person.cx - 56}
                      y={person.cy + 50}
                      width="112"
                      height="24"
                      rx="12"
                      fill={isSelected ? '#FFE4EF' : '#FFFFFF'}
                    />
                    <text
                      x={person.cx}
                      y={person.cy + 66}
                      textAnchor="middle"
                      fontFamily="Fredoka, sans-serif"
                      fontSize="13.5"
                      fontWeight="600"
                      fill="#4A2040"
                    >
                      {person.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Kartu cerita aktif */}
          <div className="mx-auto mt-6 flex max-w-2xl items-start gap-4 rounded-[1.5rem] bg-[#FFE4EF]/70 p-5 sm:p-6">
            <div
              style={{
                backgroundColor: activePerson.color,
                borderColor: activePerson.ringColor,
              }}
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 font-display text-lg font-bold text-[#4A2040]"
            >
              {activePerson.initials}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <h3 className="font-display text-xl font-bold text-[#4A2040]">
                  {activePerson.name}
                </h3>
                <span aria-hidden="true" className="text-[#E0218A]">
                  ·
                </span>
                <span className="text-sm font-bold text-[#C41877]">
                  {activePerson.relation}
                </span>
              </div>
              <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#4A2040]/90 sm:text-[15px]">
                “{activePerson.story}”
              </p>
            </div>
          </div>
        </div>

        {/* Susunan vertikal untuk Ponsel */}
        <div className="mt-8 md:hidden">
          <div className="flex flex-col items-center">
            {/* Lingkaran pusat Everlyn di atas */}
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-[#FFE4EF] ring-4 ring-[#E0218A] shadow-md">
              {!portraitFailed ? (
                <img
                  src={PROFILE.portrait}
                  alt="Everlyn"
                  className="h-full w-full object-cover object-top"
                  onError={() => setPortraitFailed(true)}
                />
              ) : (
                <span className="font-script text-3xl text-[#E0218A]">E</span>
              )}
            </div>
            <span className="font-script -mt-3 rounded-full bg-[#E0218A] px-4 py-0.5 text-base text-white shadow-sm">
              Everlyn
            </span>

            {/* Daftar orang terbaik vertikal dengan panah SVG mengarah ke atas */}
            <div className="mt-3 flex w-full flex-col items-center gap-1">
              {BEST_PEOPLE.map((person, index) => {
                const isSelected = activePerson.id === person.id;
                return (
                  <div
                    key={person.id}
                    className="flex w-full flex-col items-center"
                  >
                    {/* Panah melengkung kecil */}
                    <svg
                      viewBox="0 0 60 32"
                      className="h-8 w-14 overflow-visible"
                      aria-hidden="true"
                    >
                      <path
                        d={
                          index % 2 === 0
                            ? 'M 30 30 Q 18 16 30 5'
                            : 'M 30 30 Q 42 16 30 5'
                        }
                        fill="none"
                        stroke="#E0218A"
                        strokeOpacity={isSelected ? '1' : '0.45'}
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                      <polygon
                        points="30,2 25,10 35,10"
                        fill="#E0218A"
                        fillOpacity={isSelected ? '1' : '0.55'}
                      />
                    </svg>

                    <button
                      type="button"
                      onClick={() => setActivePerson(person)}
                      className={`studio-card-static w-full rounded-[1.5rem] p-4 text-left transition-all ${
                        isSelected
                          ? 'ring-2 ring-[#E0218A]'
                          : 'ring-1 ring-[#FFB3D1]/50'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          style={{
                            backgroundColor: person.color,
                            borderColor: person.ringColor,
                          }}
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 font-display text-base font-bold text-[#4A2040]"
                        >
                          {person.initials}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-display text-base font-bold text-[#4A2040]">
                            {person.name}
                          </h3>
                          <p className="text-xs font-bold text-[#C41877]">
                            {person.relation}
                          </p>
                        </div>
                        <Heart
                          className={`h-4 w-4 shrink-0 ${
                            isSelected
                              ? 'fill-[#E0218A] text-[#E0218A]'
                              : 'text-[#FFB3D1]'
                          }`}
                        />
                      </div>
                      {isSelected && (
                        <p className="mt-3 border-t border-[#FFE4EF] pt-3 text-sm font-medium leading-relaxed text-[#6E4163]">
                          “{person.story}”
                        </p>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
