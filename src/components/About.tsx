import { Award, BarChart3, GraduationCap, Trophy } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, ABOUT_PARAGRAPHS, type HighlightCard } from '../data/portfolio';
import { Reveal } from './Reveal';

const iconMap: Record<HighlightCard['icon'], typeof GraduationCap> = {
  graduation: GraduationCap,
  barChart: BarChart3,
  trophy: Trophy,
  award: Award,
};

export function About() {
  return (
    <section id="about" className="section-spacing border-t border-hairline/60">
      <div className="section-container">
        <Reveal>
          <p className="section-eyebrow">Introduction</p>
          <h2 className="section-title">About Me</h2>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative copy */}
          <Reveal delay={0.08} className="lg:col-span-6 space-y-5">
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-softWhite/90"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          {/* Four highlight cards */}
          <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = iconMap[item.icon];
              return (
                <Reveal key={item.title} delay={0.1 + idx * 0.06}>
                  <article className="surface-card h-full p-6">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-obsidian text-cementLight">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="mt-4 font-heading text-sm font-medium uppercase tracking-[0.12em] text-cement">
                      {item.title}
                    </h3>
                    <p className="mt-2 font-heading text-lg font-semibold text-softWhite">
                      {item.primary}
                    </p>
                    {item.secondary && (
                      <p className="mt-1 text-sm text-mutedGray">{item.secondary}</p>
                    )}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
