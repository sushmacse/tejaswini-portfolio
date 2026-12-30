import { Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Education() {
  return (
    <section id="education" className="section-spacing border-t border-hairline/60">
      <div className="section-container">
        <Reveal>
          <p className="section-eyebrow">Academic Background</p>
          <h2 className="section-title">Education</h2>
        </Reveal>

        <div className="relative mt-10 pl-7 sm:pl-9">
          {/* Vertical timeline rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-3 left-[11px] top-3 w-px bg-hairline sm:left-[15px]"
          />

          <div className="space-y-6">
            {EDUCATION.map((item, idx) => (
              <Reveal key={item.qualification} delay={idx * 0.08}>
                <div className="relative">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-7 top-6 flex h-6 w-6 items-center justify-center rounded-full border border-[#45484e] bg-obsidian sm:-left-9 sm:h-8 sm:w-8"
                  >
                    <GraduationCap
                      className="h-3.5 w-3.5 text-cementLight sm:h-4 sm:w-4"
                      strokeWidth={1.75}
                    />
                  </span>

                  <article className="surface-card p-6 sm:p-7">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="font-heading text-xl font-semibold text-cement">
                          {item.qualification}
                        </h3>
                        <p className="mt-1.5 text-base text-softWhite">
                          {item.institution}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 sm:flex-col sm:items-end">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-obsidian px-3.5 py-1 text-xs font-medium text-mutedGray">
                          <Calendar className="h-3.5 w-3.5" />
                          {item.duration}
                        </span>
                        <span className="inline-flex items-center rounded-full border border-cement/30 bg-elevated px-3.5 py-1 font-heading text-xs font-semibold text-softWhite">
                          {item.scoreLabel}: {item.scoreValue}
                        </span>
                      </div>
                    </div>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
