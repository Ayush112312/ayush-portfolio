import { useCallback, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { projects, type Project, type ProjectTheme } from '../data/content';
import { ProjectModal } from './ProjectModal';
import { ProjectVisual } from './ProjectVisuals';
import { Reveal, SectionTag } from './ui';

const visualLabels: Record<ProjectTheme, string> = {
  chat: 'AI Chat Interface',
  notes: 'AI Study Workspace',
  voxel: 'Voxel Server World',
  film: 'Cinematic Edit Suite',
};

function ProjectTitle({ project }: { project: Project }) {
  if (project.id === 'oursgpt') {
    return (
      <>
        OURSGPT<span className="text-accent">.</span>
      </>
    );
  }
  if (project.id === 'oursnotes') {
    return (
      <>
        OURS<span className="serif-accent font-normal text-accent-soft">NOTES</span>
      </>
    );
  }
  if (project.id === 'spiderx') {
    return (
      <span className="font-mono text-[0.82em] font-extrabold tracking-[-0.045em]">
        SPIDERX
      </span>
    );
  }
  return (
    <>
      GANGSTA <span className="serif-accent font-normal text-accent-soft">EDITZ</span>
    </>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  const closeModal = useCallback(() => setSelected(null), []);

  const showNextProject = useCallback(() => {
    setSelected((current) => {
      if (!current) return current;
      const index = projects.findIndex((project) => project.id === current.id);
      return projects[(index + 1) % projects.length];
    });
  }, []);

  return (
    <section id="work" aria-labelledby="work-heading" className="section-pad relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-40 top-1/4 -z-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(91,140,255,0.07),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container-x">
        <Reveal>
          <SectionTag index="03" label="Featured Projects" />
        </Reveal>

        <div className="mt-8 grid items-end gap-x-10 gap-y-7 sm:mt-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 id="work-heading" className="display-section text-balance">
              Featured <span className="serif-accent text-accent-soft">projects.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-1.5">
            <p className="max-w-[27rem] text-pretty text-[15px] leading-[1.75] text-mist sm:text-base">
              A mix of AI products, community worlds and visual brands. Each one began as a
              question — <span className="text-paper">what if I built this?</span> — and became an
              excuse to learn something new.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 space-y-20 sm:mt-20 sm:space-y-24 lg:mt-24 lg:space-y-32">
          {projects.map((project, index) => {
            const reversed = index % 2 === 1;

            return (
              <article
                key={project.id}
                aria-labelledby={`project-${project.id}-title`}
                className="grid items-center gap-x-10 gap-y-8 lg:grid-cols-12 xl:gap-x-16"
              >
                {/* Visual */}
                <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
                  <Reveal y={34}>
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="project-frame group/frame block w-full cursor-pointer text-left"
                      aria-label={`Open ${project.title} case study`}
                    >
                      <div className="aspect-[10/7] w-full">
                        <ProjectVisual theme={project.theme} idPrefix={`card-${project.id}`} />
                      </div>

                      {/* Overlay controls */}
                      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-4 sm:p-6">
                        <div className="flex items-start justify-between gap-4">
                          <span className="rounded-full border border-white/15 bg-black/45 px-3.5 py-1.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-paper backdrop-blur-md">
                            {visualLabels[project.theme]}
                          </span>
                          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/45 text-paper backdrop-blur-md transition-all duration-500 group-hover/frame:border-accent group-hover/frame:bg-accent group-hover/frame:text-[#05070f]">
                            <ArrowUpRight size={18} strokeWidth={1.7} aria-hidden="true" />
                          </span>
                        </div>
                        <div className="flex items-end justify-between">
                          <span className="hidden translate-y-2 items-center gap-2 rounded-full border border-white/15 bg-black/45 px-4 py-2 text-[12px] font-medium text-paper opacity-0 backdrop-blur-md transition-all duration-500 group-hover/frame:translate-y-0 group-hover/frame:opacity-100 sm:inline-flex">
                            View case study
                          </span>
                          <span className="ml-auto hidden font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-white/70 sm:block">
                            {project.number} / 04
                          </span>
                        </div>
                      </div>
                    </button>
                  </Reveal>
                </div>

                {/* Copy */}
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-1 lg:pr-2' : 'lg:pl-2'}`}>
                  <Reveal delay={0.08}>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-accent">
                        {project.number}
                      </span>
                      <span className="h-px w-7 bg-white/20" aria-hidden="true" />
                      <span className="eyebrow text-[10px] tracking-[0.17em]">{project.category}</span>
                    </div>

                    <h3
                      id={`project-${project.id}-title`}
                      className="display-project mt-5 text-paper"
                    >
                      <ProjectTitle project={project} />
                    </h3>

                    <p className="mt-5 max-w-[27rem] text-pretty text-[15.5px] leading-[1.75] text-mist">
                      {project.description}
                    </p>

                    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Project tags">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-white/[0.09] bg-white/[0.025] px-3 py-1.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-mist"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="btn btn-secondary group"
                      >
                        Explore project
                        <ArrowUpRight
                          size={17}
                          strokeWidth={1.8}
                          className="btn-icon transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 py-1 text-sm font-medium text-paper"
                      >
                        <span className="border-b border-white/25 pb-0.5 transition-colors duration-300 group-hover:border-accent group-hover:text-accent">
                          {project.liveLabel ?? 'Visit live site'}
                        </span>
                        <ArrowUpRight
                          size={15}
                          strokeWidth={1.8}
                          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </div>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>

        <Reveal className="mt-20 flex justify-center sm:mt-24">
          <a
            href="#showcase"
            className="group inline-flex items-center gap-3 rounded-full border border-white/[0.1] bg-white/[0.02] px-5 py-3 text-sm text-mist transition-colors duration-300 hover:border-accent/40 hover:text-paper"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">Next</span>
            <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
            More in the visual playground
            <ArrowDown
              size={15}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </Reveal>
      </div>

      <ProjectModal project={selected} onClose={closeModal} onNext={showNextProject} />
    </section>
  );
}
