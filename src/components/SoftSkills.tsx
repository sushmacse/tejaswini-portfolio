import { Compass, RefreshCw, Users } from 'lucide-react';
import { SOFT_SKILLS } from '../data/portfolio';
import { Reveal } from './Reveal';

const iconMap = {
  compass: Compass,
  users: Users,
  refresh: RefreshCw,
};

export function SoftSkills() {
  return (
    <section id="soft-skills" className="section-spacing border-t border-hairline/60">
      <div className="section-container">
        <Reveal>
          <p className="section-eyebrow">Interpersonal Strengths</p>
          <h2 className="section-title">Soft Skills</h2>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {SOFT_SKILLS.map((skill, idx) => {
            const Icon = iconMap[skill.icon];
            return (
              <Reveal key={skill.label} delay={idx * 0.07}>
                <div className="surface-card flex items-center gap-4 p-6">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-hairline bg-obsidian text-cementLight">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span className="font-heading text-lg font-semibold text-softWhite">
                    {skill.label}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
