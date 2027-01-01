import { useEffect, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { Project } from '../data/content';
import { useDialog } from '../hooks/useDialog';
import { ProjectVisual } from './ProjectVisuals';
import { EASE_OUT } from './ui';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onNext: () => void;
}

export function ProjectModal({ project, onClose, onNext }: ProjectModalProps) {
  const open = project !== null;
  const dialogRef = useDialog<HTMLDivElement>(open, onClose);

  useEffect(() => {
    if (!project) return;
    dialogRef.current?.scrollTo({ top: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project?.id]);

  const stopPropagation = (event: MouseEvent) => event.stopPropagation();

  // Portaled to <body> so the dialog sits above the fixed header and grain layers.
  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal"
          className="fixed inset-0 z-[110] flex items-end justify-center sm:items-center sm:p-6 lg:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          <motion.div
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            tabIndex={-1}
            onClick={stopPropagation}
            className="relative z-10 max-h-[93svh] w-full max-w-5xl overflow-y-auto overscroll-contain rounded-t-[1.75rem] border border-white/[0.1] bg-[#0b0b0e] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] outline-none sm:max-h-[90svh] sm:rounded-[1.75rem]"
            initial={{ opacity: 0, y: 46, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.985 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          >
            {/* Visual */}
            <div className="relative">
              <div className="aspect-[10/7] w-full overflow-hidden sm:aspect-[16/8]">
                <ProjectVisual theme={project.theme} idPrefix={`modal-${project.id}`} />
              </div>
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0b0b0e] to-transparent"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/55 text-paper backdrop-blur-md transition-colors hover:border-white hover:bg-paper hover:text-ink sm:right-5 sm:top-5"
                aria-label="Close project details"
              >
                <X size={18} strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>

            {/* Content */}
            <div className="px-6 pb-8 pt-4 sm:px-10 sm:pb-10 sm:pt-5 lg:px-12">
              <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-accent">
                {project.category}
              </p>
              <h2
                id="project-modal-title"
                className="display-project mt-3 text-[2.3rem] sm:text-[3.4rem]"
              >
                {project.title}
              </h2>
              <p className="mt-4 max-w-2xl text-pretty text-[15px] leading-relaxed text-mist sm:text-[1.05rem]">
                {project.description}
              </p>

              <div className="mt-8 grid gap-8 border-t border-white/[0.09] pt-8 md:grid-cols-2 md:gap-12">
                <div>
                  <h3 className="eyebrow text-smoke">The idea</h3>
                  <p className="mt-3.5 text-pretty text-[14.5px] leading-[1.75] text-mist">
                    {project.overview}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.approach.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-mist"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="eyebrow text-smoke">What I focused on</h3>
                  <ul className="mt-4 space-y-3.5">
                    {project.focus.map((item, index) => (
                      <li key={item} className="flex gap-3.5 text-[14.5px] leading-relaxed text-mist">
                        <span className="mt-[0.45rem] font-mono text-[10px] font-medium text-accent">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3 border-t border-white/[0.09] pt-7">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  {project.liveLabel ?? 'Visit live site'}
                  <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
                </a>
                <button type="button" onClick={onNext} className="btn btn-secondary group">
                  Next project
                  <ArrowRight
                    size={17}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
