import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { GitHubIcon } from './BrandIcons';
import { FarmerCreditPreview, FoodSalesDashboardPreview } from './ProjectPreviews';
import { Reveal } from './Reveal';

function renderPreview(type: ProjectItem['previewType']) {
  if (type === 'ml-credit') return <FarmerCreditPreview />;
  return <FoodSalesDashboardPreview />;
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="section-spacing border-t border-hairline/60">
      <div className="section-container">
        <Reveal>
          <p className="section-eyebrow">Selected Work</p>
          <h2 className="section-title">Projects</h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.1}>
              <article className="surface-card flex h-full flex-col overflow-hidden">
                {renderPreview(project.previewType)}

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-hairline bg-obsidian px-3 py-1 text-xs font-medium text-cementLight"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <h3 className="mt-4 font-heading text-xl sm:text-2xl font-semibold text-cement leading-snug">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-mutedGray">
                    {project.summary}
                  </p>

                  <div className="mt-auto pt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="pill-btn text-xs sm:text-sm px-4 py-2"
                    >
                      <span>Project Details</span>
                      <ArrowUpRight className="h-4 w-4 text-cementLight" />
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pill-btn text-xs sm:text-sm px-4 py-2"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>GitHub</span>
                      </a>
                    )}

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pill-btn text-xs sm:text-sm px-4 py-2"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Project details modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-hairline bg-charcoal shadow-card"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-obsidian/90 text-softWhite transition-colors hover:bg-hoverSurface"
              >
                <X className="h-4 w-4" />
              </button>

              {renderPreview(selectedProject.previewType)}

              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-hairline bg-obsidian px-3 py-1 text-xs font-medium text-cementLight"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-4 font-heading text-2xl font-semibold text-cement"
                >
                  {selectedProject.title}
                </h3>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-softWhite/90">
                  {selectedProject.details.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cement"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-hairline pt-5">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pill-btn text-sm"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {selectedProject.liveDemoUrl && (
                    <a
                      href={selectedProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pill-btn text-sm"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="pill-btn ml-auto text-sm"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
