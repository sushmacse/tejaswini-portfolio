import { Award, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Certifications() {
  return (
    <section id="certifications" className="section-spacing border-t border-hairline/60">
      <div className="section-container">
        <Reveal>
          <p className="section-eyebrow">Credentials</p>
          <h2 className="section-title">Certifications</h2>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.title} delay={idx * 0.06}>
              <article className="surface-card flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-hairline bg-obsidian text-cementLight">
                    <Award className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  {cert.year && (
                    <span className="rounded-full border border-hairline bg-obsidian px-3 py-1 text-xs font-medium text-mutedGray">
                      {cert.year}
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-heading text-lg font-semibold leading-snug text-cement">
                  {cert.title}
                </h3>

                <p className="mt-2 text-sm text-softWhite/90">{cert.organization}</p>

                {cert.verifyUrl && (
                  <div className="mt-auto pt-5">
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pill-btn px-4 py-2 text-xs"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
