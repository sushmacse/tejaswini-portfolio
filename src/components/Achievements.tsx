import { ArrowUpRight, Award, Cloud, Code2, Terminal, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CODING_PROFILES, type AchievementItem } from '../data/portfolio';
import { GitHubIcon, HackerRankIcon, LeetCodeIcon, LinkedInIcon } from './BrandIcons';
import { Reveal } from './Reveal';

const achievementIcons: Record<AchievementItem['icon'], typeof Trophy> = {
  trophy: Trophy,
  award: Award,
  cloud: Cloud,
  code: Code2,
  terminal: Terminal,
};

function ProfileIcon({ type }: { type: (typeof CODING_PROFILES)[number]['icon'] }) {
  switch (type) {
    case 'leetcode':
      return <LeetCodeIcon className="h-4 w-4" />;
    case 'hackerrank':
      return <HackerRankIcon className="h-4 w-4" />;
    case 'github':
      return <GitHubIcon className="h-4 w-4" />;
    case 'linkedin':
      return <LinkedInIcon className="h-4 w-4" />;
  }
}

export function Achievements() {
  return (
    <section id="achievements" className="section-spacing border-t border-hairline/60">
      <div className="section-container">
        <Reveal>
          <p className="section-eyebrow">Recognition &amp; Practice</p>
          <h2 className="section-title">Achievements and Coding Profiles</h2>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = achievementIcons[item.icon];
            return (
              <Reveal key={`${item.title}-${item.subtitle}`} delay={idx * 0.06}>
                <article className="surface-card flex h-full flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-hairline bg-obsidian text-cementLight">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    {item.year && (
                      <span className="rounded-full border border-hairline bg-obsidian px-3 py-1 text-xs font-medium text-mutedGray">
                        {item.year}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-semibold text-cement">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-softWhite/90">
                    {item.subtitle}
                  </p>
                  {item.detail && (
                    <p className="mt-1 text-sm text-mutedGray">{item.detail}</p>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Coding profile links */}
        <Reveal delay={0.2} className="mt-10">
          <div className="surface-card p-6 sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-heading text-lg font-semibold text-cement">
                  Coding &amp; Developer Profiles
                </h3>
                <p className="mt-1 text-sm text-mutedGray">
                  Explore my problem-solving profiles and repositories.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {CODING_PROFILES.map((profile) => (
                  <a
                    key={profile.label}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-btn px-4 py-2 text-sm"
                  >
                    <ProfileIcon type={profile.icon} />
                    <span>{profile.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-mutedGray" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
