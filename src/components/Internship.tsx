import { Briefcase, Clock } from 'lucide-react';
import { INTERNSHIP } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Internship() {
  return (
    <section id="internship" className="section-spacing border-t border-hairline/60">
      <div className="section-container">
        <Reveal>
          <p className="section-eyebrow">Experience</p>
          <h2 className="section-title">Internship</h2>
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <div className="relative pl-7 sm:pl-9">
            {/* Subtle timeline rail */}
            <div
              aria-hidden="true"
              className="absolute bottom-3 left-[11px] top-3 w-px bg-hairline sm:left-[15px]"
            />
            <span
              aria-hidden="true"
              className="absolute left-0 top-7 flex h-6 w-6 items-center justify-center rounded-full border border-[#45484e] bg-obsidian sm:h-8 sm:w-8"
            >
              <Briefcase className="h-3.5 w-3.5 text-cementLight sm:h-4 sm:w-4" strokeWidth={1.75} />
            </span>

            <article className="surface-card p-6 sm:p-8">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="font-heading text-xl sm:text-2xl font-semibold text-cement">
                    {INTERNSHIP.title}
                  </h3>
                  <p className="mt-1.5 text-base text-softWhite">
                    {INTERNSHIP.organization}
                  </p>
                  <p className="mt-1 text-sm text-mutedGray">{INTERNSHIP.mode}</p>
                </div>

                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-cement/30 bg-elevated px-4 py-1.5 font-heading text-xs font-semibold text-softWhite">
                  <Clock className="h-3.5 w-3.5 text-cementLight" />
                  {INTERNSHIP.duration}
                </span>
              </div>

              <ul className="mt-6 space-y-3 text-sm sm:text-base leading-relaxed text-softWhite/90">
                {INTERNSHIP.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cement"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-hairline pt-5">
                {INTERNSHIP.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-hairline bg-obsidian px-3.5 py-1.5 text-xs font-medium text-cementLight"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
