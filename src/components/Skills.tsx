import { Brain, Code2, Database, Globe, Puzzle, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio';
import { Reveal } from './Reveal';

const iconMap: Record<SkillCategory['icon'], typeof Code2> = {
  code: Code2,
  globe: Globe,
  database: Database,
  brain: Brain,
  wrench: Wrench,
  puzzle: Puzzle,
};

export function Skills() {
  return (
    <section id="skills" className="section-spacing border-t border-hairline/60">
      <div className="section-container">
        <Reveal>
          <p className="section-eyebrow">Capabilities</p>
          <h2 className="section-title">Technical Skills</h2>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((group, idx) => {
            const Icon = iconMap[group.icon];
            return (
              <Reveal key={group.category} delay={idx * 0.06}>
                <article className="surface-card flex h-full flex-col p-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-obsidian text-cementLight">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <h3 className="font-heading text-lg font-semibold text-cement">
                      {group.category}
                    </h3>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-hairline bg-obsidian px-3.5 py-1.5 text-sm font-medium text-softWhite transition-colors duration-200 hover:border-[#4a4d52] hover:bg-hoverSurface"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
