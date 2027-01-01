import {
  Atom,
  BrainCircuit,
  Clapperboard,
  Code2,
  Image as ImageIcon,
  Layers,
  PenTool,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { skills, type SkillIcon } from '../data/content';
import { Reveal, SectionTag } from './ui';

const icons: Record<SkillIcon, LucideIcon> = {
  code: Code2,
  react: Atom,
  aftereffects: Layers,
  video: Clapperboard,
  motion: Sparkles,
  thumbnail: ImageIcon,
  uiux: PenTool,
  ai: BrainCircuit,
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="section-pad relative">
      {/* Section backdrop */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.035),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container-x">
        <Reveal>
          <SectionTag index="02" label="Skills & Expertise" />
        </Reveal>

        <div className="mt-8 grid items-end gap-x-10 gap-y-7 sm:mt-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 id="skills-heading" className="display-section text-balance">
              One mind,
              <br />
              <span className="serif-accent text-accent-soft">a mixed</span> toolkit.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-1.5">
            <p className="max-w-[27rem] text-pretty text-[15px] leading-[1.75] text-mist sm:text-base">
              Tools are only as good as the ideas behind them. Here&apos;s what I use to bring
              concepts to life — from the first line of code to the final frame.
            </p>
            <p className="mt-4 flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.17em] text-smoke">
              <span className="inline-block h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
              Right tool. Right story.
            </p>
          </Reveal>
        </div>

        <ul role="list" className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
          {skills.map((skill, index) => {
            const Icon = icons[skill.icon];
            return (
              <li key={skill.id} className="h-full">
                <Reveal delay={(index % 4) * 0.06} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-white/[0.08] bg-panel p-6 transition-[border-color,background-color,transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:border-accent/35 hover:bg-[#101015] hover:shadow-[0_30px_60px_-40px_rgba(0,0,0,0.9)] sm:p-7">
                  <div
                    className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-accent/80 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden="true"
                  />

                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-paper transition-colors duration-500 group-hover:border-accent/40 group-hover:bg-accent/10 group-hover:text-accent">
                      <Icon size={20} strokeWidth={1.55} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] font-medium tracking-[0.2em] text-smoke">
                      {skill.number}
                    </span>
                  </div>

                  <p className="mt-7 font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-smoke">
                    {skill.discipline}
                  </p>
                  <h3 className="mt-2 text-[1.22rem] font-medium leading-[1.18] tracking-[-0.03em] text-paper">
                    {skill.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.65] text-mist">{skill.description}</p>

                  <div className="mt-auto pt-6">
                    <div className="border-t border-white/[0.07] pt-4 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-smoke transition-colors duration-500 group-hover:text-mist">
                      {skill.details}
                    </div>
                  </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
