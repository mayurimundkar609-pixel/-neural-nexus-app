import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Cpu, ExternalLink, FileCode2, Play, X } from 'lucide-react';
import { PROJECTS, ProjectCaseStudy } from '../data/portfolioData';
import EngineeringDiagram from './EngineeringDiagram';

export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);
  const [selectedVisualProjectId, setSelectedVisualProjectId] = useState<string>(PROJECTS[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    if (activeProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  const selectedVisualProject =
    PROJECTS.find((p) => p.id === selectedVisualProjectId) || PROJECTS[0];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div>
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs text-[var(--nx-cyan)]">Engineering Portfolio</p>
          <h2
            id="projects-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--nx-text)] sm:text-4xl [text-wrap:balance]"
          >
            Selected Projects & Case Studies
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--nx-muted)] sm:text-base">
            Every project separates what is currently simulated or studied academically from
            proposed hardware and AI extensions.
          </p>
        </div>

        {/* 4 Neon Project Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => {
            const imgFailed = failedImages[project.id];
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl nx-glass transition-all duration-200 hover:border-[var(--nx-cyan)]/60"
              >
                <div>
                  {/* Visual Preview Container */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--nx-border)] bg-[var(--nx-surface-elevated)]">
                    {project.image && !imgFailed ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2563EB]/20 via-[var(--nx-surface)] to-[#8B5CF6]/20 p-6 text-center">
                        <Cpu className="h-8 w-8 text-[var(--nx-cyan)]" />
                        <p className="mt-3 font-display text-sm font-semibold text-[var(--nx-text)]">
                          {project.imageFallbackLabel}
                        </p>
                        <p className="mt-1 text-xs text-[var(--nx-muted)]">
                          Interactive architecture diagram available in case study
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--nx-muted)]">
                      <span className="font-medium text-[var(--nx-cyan)]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.implementationStatus}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-bold leading-snug text-[var(--nx-text)]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--nx-muted)]">
                      {project.shortExplanation}
                    </p>

                    <div className="mt-4 border-t border-[var(--nx-border)] pt-3 text-xs text-[var(--nx-muted)]">
                      <span className="font-medium text-[var(--nx-text)]">Confirmed Scope: </span>
                      <span>{project.confirmedTechnologies.join(' · ')}</span>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--nx-border)] px-6 py-4">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
                  >
                    <FileCode2 className="h-3.5 w-3.5" />
                    <span>View Case Study</span>
                  </button>

                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--nx-border)] px-3.5 py-2 text-xs font-medium text-[var(--nx-text)] transition-colors hover:border-[var(--nx-cyan)] hover:text-[var(--nx-cyan)] whitespace-nowrap shrink-0"
                    >
                      <span>Project Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="font-mono-tech text-xs text-[var(--nx-muted)]">
                      Academic Study · No Live URL
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Interactive Engineering Visuals Section */}
      <div className="rounded-2xl nx-glass p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs text-[var(--nx-violet)]">
              Interactive Engineering Visuals
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[var(--nx-text)]">
              Architecture Explorer & Simulation Diagrams
            </h3>
            <p className="mt-2 max-w-2xl text-sm text-[var(--nx-muted)]">
              Inspect confirmed component pipelines and proposed future hardware layers across all
              four engineering projects.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Select project architecture diagram"
            className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--nx-border)] bg-[var(--nx-bg)] p-1.5"
          >
            {PROJECTS.map((p) => {
              const active = p.id === selectedVisualProject.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedVisualProjectId(p.id)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[var(--nx-muted)] hover:text-[var(--nx-text)]'
                  }`}
                >
                  {p.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6">
          <EngineeringDiagram project={selectedVisualProject} interactiveSandbox />
        </div>
      </div>

      {/* Full Case Study Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[var(--nx-border)] bg-[var(--nx-surface)] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--nx-border)] pb-5">
              <div>
                <p className="font-mono-tech text-xs text-[var(--nx-cyan)]">
                  {activeProject.category} · {activeProject.implementationStatus}
                </p>
                <h3
                  id="case-study-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-[var(--nx-text)] sm:text-3xl"
                >
                  {activeProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close case study"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--nx-border)] text-[var(--nx-text)] hover:border-[var(--nx-cyan)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-8">
              {/* 1. Problem Statement & 2. Objectives */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-display text-sm font-semibold text-[var(--nx-cyan)]">
                    01. Problem Statement
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--nx-muted)]">
                    {activeProject.problemStatement}
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-sm font-semibold text-[var(--nx-cyan)]">
                    02. Objectives
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-[var(--nx-muted)]">
                    {activeProject.objectives.map((obj) => (
                      <li key={obj} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--nx-cyan)]" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 3. Proposed Solution & 4. Actual Implementation */}
              <div className="grid grid-cols-1 gap-6 border-t border-[var(--nx-border)] pt-6 md:grid-cols-2">
                <div>
                  <h4 className="font-display text-sm font-semibold text-[var(--nx-text)]">
                    03. Proposed Solution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--nx-muted)]">
                    {activeProject.proposedSolution}
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-sm font-semibold text-[var(--nx-text)]">
                    04. Actual Current Implementation
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--nx-muted)]">
                    {activeProject.actualImplementation}
                  </p>
                </div>
              </div>

              {/* 5. Architecture Diagram */}
              <div className="border-t border-[var(--nx-border)] pt-6">
                <h4 className="mb-3 font-display text-sm font-semibold text-[var(--nx-text)]">
                  05. Architecture Diagram
                </h4>
                <EngineeringDiagram project={activeProject} interactiveSandbox />
              </div>

              {/* 6. My Contribution & 7. Technologies */}
              <div className="grid grid-cols-1 gap-6 border-t border-[var(--nx-border)] pt-6 md:grid-cols-2">
                <div>
                  <h4 className="font-display text-sm font-semibold text-[var(--nx-text)]">
                    06. My Contribution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--nx-muted)]">
                    {activeProject.myContribution}
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-sm font-semibold text-[var(--nx-text)]">
                    07. Confirmed Technologies & Placeholders
                  </h4>
                  <p className="mt-2 text-sm text-[var(--nx-text)]">
                    {activeProject.confirmedTechnologies.join(' · ')}
                  </p>
                  {activeProject.techPlaceholderNote && (
                    <p className="mt-2 font-mono-tech text-xs text-[var(--nx-muted)]">
                      {activeProject.techPlaceholderNote}
                    </p>
                  )}
                </div>
              </div>

              {/* 8. Screenshots / Video Demo Placeholder */}
              <div className="border-t border-[var(--nx-border)] pt-6">
                <h4 className="font-display text-sm font-semibold text-[var(--nx-text)]">
                  08. Screenshots & Video Demo
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="overflow-hidden rounded-xl border border-[var(--nx-border)] bg-[var(--nx-bg)]">
                    {activeProject.image && !failedImages[activeProject.id] ? (
                      <img
                        src={activeProject.image}
                        alt={`${activeProject.shortTitle} technical visual`}
                        className="h-48 w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-48 flex-col items-center justify-center p-4 text-center">
                        <ExternalLink className="h-6 w-6 text-[var(--nx-cyan)]" />
                        <p className="mt-2 text-xs text-[var(--nx-muted)]">
                          {activeProject.imageFallbackLabel}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex h-48 flex-col items-center justify-center rounded-xl border border-dashed border-[var(--nx-border)] bg-[var(--nx-bg)] p-5 text-center">
                    <Play className="h-7 w-7 text-[var(--nx-violet)]" />
                    <p className="mt-2 text-xs font-medium text-[var(--nx-text)]">
                      Video Demo / Gallery Slot
                    </p>
                    <p className="mt-1 text-xs text-[var(--nx-muted)]">
                      {activeProject.videoDemoPlaceholder}
                    </p>
                  </div>
                </div>
              </div>

              {/* 9. Challenges, 10. Learning Outcomes, 11. Future Scope */}
              <div className="grid grid-cols-1 gap-6 border-t border-[var(--nx-border)] pt-6 md:grid-cols-3">
                <div>
                  <h4 className="font-display text-sm font-semibold text-[var(--nx-text)]">
                    09. Challenges
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-[var(--nx-muted)]">
                    {activeProject.challenges.map((c) => (
                      <li key={c}>· {c}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-sm font-semibold text-[var(--nx-text)]">
                    10. Learning Outcomes
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-[var(--nx-muted)]">
                    {activeProject.learningOutcomes.map((l) => (
                      <li key={l}>· {l}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-sm font-semibold text-[var(--nx-violet)]">
                    11. Proposed Future Scope
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-[var(--nx-muted)]">
                    {activeProject.futureHardwareScope.map((f) => (
                      <li key={f}>· {f}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--nx-border)] pt-5">
              {activeProject.demoUrl ? (
                <a
                  href={activeProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1D4ED8]"
                >
                  <span>Open Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <span className="text-xs text-[var(--nx-muted)]">
                  Academic exploration — no external deployment URL yet.
                </span>
              )}

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="min-h-[42px] rounded-lg border border-[var(--nx-border)] px-4 py-2 text-sm font-medium text-[var(--nx-text)] hover:border-[var(--nx-cyan)]"
              >
                Close Case Study
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
