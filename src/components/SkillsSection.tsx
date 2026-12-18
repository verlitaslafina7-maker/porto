import { SKILLS } from '../data/portfolio';
import {
  PaintBrush,
  PaintSplatter,
  SkillStudioIcon,
  SparkleIcon,
} from './StudioArt';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative overflow-x-clip px-5 py-16 sm:px-8 sm:py-24 scroll-mt-20"
    >
      {/* Properti tepi section (3 elemen) */}
      <PaintBrush
        handleColor="#E0218A"
        tipColor="#BFE3F7"
        className="animate-float-slow pointer-events-none absolute right-6 top-10 hidden w-8 lg:block opacity-80"
        style={{ ['--prop-rot' as string]: '22deg' }}
      />
      <PaintSplatter
        color="#BFE3F7"
        className="pointer-events-none absolute -left-8 bottom-8 hidden w-24 md:block opacity-75"
      />

      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <SparkleIcon className="h-5 w-5 shrink-0" color="#E0218A" />
            <h2 className="font-display text-3xl font-bold text-[#4A2040] sm:text-4xl">
              My Skills
            </h2>
          </div>
          <p className="mt-3 text-base font-medium text-[#6E4163]">
            Lima alat utama yang paling sering kupakai di dalam studio maupun di
            luar kelas.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((skill, index) => (
            <article
              key={skill.id}
              className={`studio-card flex flex-col rounded-[1.75rem] p-6 sm:p-7 ${
                index === 4 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <SkillStudioIcon variant={skill.variant} />
                <span className="font-display text-sm font-semibold tabular-nums text-[#C41877]/75">
                  0{index + 1}
                </span>
              </div>

              <h3 className="font-display mt-5 text-xl font-bold text-[#4A2040]">
                {skill.title}
              </h3>
              <p className="mt-2 text-sm font-medium leading-relaxed text-[#6E4163] sm:text-[15px]">
                {skill.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
