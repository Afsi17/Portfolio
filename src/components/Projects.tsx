import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Images, ShieldCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';
import { EASE_PREMIUM } from './motionConfig';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const openProject = (project: ProjectItem) => {
    setSelectedProject(project);
    setActiveSlide(0);
  };

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      } else if (e.key === 'ArrowRight' && selectedProject.screenshots?.length) {
        setActiveSlide((prev) => (prev + 1) % selectedProject.screenshots!.length);
      } else if (e.key === 'ArrowLeft' && selectedProject.screenshots?.length) {
        setActiveSlide(
          (prev) =>
            (prev - 1 + selectedProject.screenshots!.length) % selectedProject.screenshots!.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const screenshots = selectedProject?.screenshots ?? [];
  const currentScreenshot = screenshots[activeSlide];

  return (
    <section id="work" className="scroll-mt-16 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        {/* Template 2: Left Intro + 3-Column Numbered Selected Projects */}
        <div className="grid gap-10 border-b border-white/[0.07] pb-16 lg:grid-cols-12">
          <Reveal className="flex flex-col justify-between lg:col-span-3">
            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#f4f4f2]">
                Selected
                <br />
                Projects
              </h2>
              <div className="mt-3 h-[2px] w-8 bg-[#8fb9a8]" />
              <p className="mt-5 text-sm leading-relaxed text-[#9ca0a8]">
                Production ERPs and security-focused systems engineered with clarity, speed, and
                real-world impact.
              </p>
            </div>

            <button
              type="button"
              onClick={() => openProject(PROJECTS[0])}
              className="mt-8 inline-flex w-fit items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#8fb9a8] transition-colors hover:text-[#b6d5c8]"
            >
              Inspect Case Studies
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-3 lg:col-span-9">
            {PROJECTS.map((project, idx) => {
              const cover = project.screenshots?.[0];
              return (
                <Reveal key={project.id} delay={idx * 0.08}>
                  <article
                    onClick={() => openProject(project)}
                    className="group flex h-full cursor-pointer flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-serif text-xl text-[#f4f4f2]">{project.index}</span>
                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#f4f4f2] transition-colors group-hover:text-[#8fb9a8]">
                            {project.title.split('—')[0].trim()}
                          </h3>
                          <p className="text-[11px] text-[#7e828c]">{project.context}</p>
                        </div>
                      </div>

                      <div className="mt-3 h-[1.5px] w-5 bg-[#8fb9a8] transition-all duration-300 group-hover:w-10" />

                      {/* Preview Frame */}
                      <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.08] bg-[#1b1d22]">
                        {cover ? (
                          <div className="relative aspect-[4/3] overflow-hidden">
                            <img
                              src={cover.src}
                              alt={cover.caption}
                              loading="lazy"
                              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                            />
                            <div className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-black/80 px-2.5 py-0.5 font-mono text-[10px] text-[#f4f4f2] backdrop-blur-sm">
                              <Images className="h-3 w-3" />
                              {project.screenshots!.length}
                            </div>
                          </div>
                        ) : (
                          <div className="flex aspect-[4/3] flex-col justify-between bg-[#1b1d22] p-5 text-[#f4f4f2]">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[10px] uppercase tracking-widest text-[#8fb9a8]">
                                Tamper-Evident Ledger
                              </span>
                              <ShieldCheck className="h-4 w-4 text-[#8fb9a8]" />
                            </div>
                            <div>
                              <div className="font-serif text-2xl leading-tight">
                                Qlock Block Chain
                              </div>
                              <p className="mt-1 text-[11px] text-[#9ca0a8]">
                                Linked-list cryptographic exam paper custody
                              </p>
                            </div>
                            <div className="font-mono text-[10px] text-[#6e727c]">
                              HASH_CHAIN · VERIFIED
                            </div>
                          </div>
                        )}
                      </div>

                      <p className="mt-3.5 text-xs leading-relaxed text-[#9ca0a8]">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3">
                      <span className="font-mono text-[11px] font-medium text-[#8fb9a8]">
                        {project.impactMetric}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#f4f4f2] transition-transform duration-200 group-hover:translate-x-0.5">
                        View
                        <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* Case Study & Screenshot Gallery Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.28, ease: EASE_PREMIUM }}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/12 bg-[#1b1d22] p-6 text-[#f4f4f2] shadow-2xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <span className="font-mono text-xs text-[#8fb9a8]">
                    {selectedProject.index} · {selectedProject.context}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-serif text-2xl tracking-tight text-[#f4f4f2] sm:text-3xl"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#9ca0a8]">{selectedProject.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="rounded-lg border border-white/10 bg-[#141518] p-1.5 text-[#9ca0a8] transition-colors hover:text-[#f4f4f2]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {screenshots.length > 0 && currentScreenshot && (
                <div className="mt-6">
                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#111215]">
                    <div className="relative aspect-[16/9] w-full">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={currentScreenshot.src}
                          src={currentScreenshot.src}
                          alt={currentScreenshot.caption}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.22, ease: EASE_PREMIUM }}
                          className="h-full w-full object-contain bg-[#111215]"
                        />
                      </AnimatePresence>
                    </div>

                    {screenshots.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveSlide(
                              (prev) => (prev - 1 + screenshots.length) % screenshots.length,
                            )
                          }
                          aria-label="Previous screenshot"
                          className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full border border-white/15 bg-black/75 p-2 text-[#f4f4f2] shadow-md transition-colors hover:bg-black"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveSlide((prev) => (prev + 1) % screenshots.length)
                          }
                          aria-label="Next screenshot"
                          className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full border border-white/15 bg-black/75 p-2 text-[#f4f4f2] shadow-md transition-colors hover:bg-black"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-4 text-xs text-[#9ca0a8]">
                    <span>{currentScreenshot.caption}</span>
                    <span className="shrink-0 font-mono text-[11px]">
                      {activeSlide + 1} / {screenshots.length}
                    </span>
                  </div>

                  {screenshots.length > 1 && (
                    <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                      {screenshots.map((shot, idx) => (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => setActiveSlide(idx)}
                          className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                            idx === activeSlide
                              ? 'border-[#8fb9a8] opacity-100'
                              : 'border-transparent opacity-50 hover:opacity-85'
                          }`}
                        >
                          <img
                            src={shot.src}
                            alt={shot.caption}
                            className="h-full w-full object-cover object-top"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <p className="mt-6 text-sm leading-relaxed text-[#c4c7ce]">
                {selectedProject.description}
              </p>

              <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#141518] px-4 py-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#8fb9a8]">
                  Key Outcome
                </div>
                <div className="mt-1 text-sm font-medium text-[#f4f4f2]">
                  {selectedProject.impactMetric} —{' '}
                  <span className="font-normal text-[#9ca0a8]">{selectedProject.impactLabel}</span>
                </div>
              </div>

              <h4 className="mt-6 font-mono text-xs uppercase tracking-wider text-[#7e828c]">
                Implementation Highlights
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[#c4c7ce]">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8fb9a8]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-[#141518] px-2.5 py-1 font-mono text-xs text-[#c4c7ce]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
