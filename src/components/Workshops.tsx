import { BookOpen } from 'lucide-react';
import { WORKSHOPS } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Workshops() {
  return (
    <section id="workshops" className="section-spacing border-t border-hairline/60">
      <div className="section-container">
        <Reveal>
          <p className="section-eyebrow">Continuous Learning</p>
          <h2 className="section-title">Workshops and Training</h2>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {WORKSHOPS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.08}>
              <article className="surface-card flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-hairline bg-obsidian text-cementLight">
                    <BookOpen className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span className="rounded-full border border-hairline bg-obsidian px-3 py-1 text-xs font-medium text-mutedGray">
                    {item.year}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-xl font-semibold text-cement">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm sm:text-base text-softWhite/90">
                  {item.organization}
                </p>

                {item.section && (
                  <p className="mt-1 text-sm text-mutedGray">{item.section}</p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
