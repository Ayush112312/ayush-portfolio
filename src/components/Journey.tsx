import { journeySteps } from '../data/content';
import { Reveal, SectionTag } from './ui';

const exploring = ['AI-assisted creative workflows', 'Motion systems for the web', 'Interfaces with a point of view'];

function Node() {
  return (
    <span
      className="relative z-10 flex h-[11px] w-[11px] shrink-0 items-center justify-center rounded-full border border-accent bg-ink"
      aria-hidden="true"
    >
      <span className="h-[3px] w-[3px] rounded-full bg-accent" />
    </span>
  );
}

export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-heading" className="section-pad relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-48 top-24 -z-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(91,140,255,0.08),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container-x">
        <Reveal>
          <SectionTag index="05" label="Experience & Journey" />
        </Reveal>

        <div className="mt-8 grid items-end gap-x-10 gap-y-7 sm:mt-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 id="journey-heading" className="display-section text-balance">
              The road
              <br />
              <span className="serif-accent text-accent-soft">so far.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-1.5">
            <p className="max-w-[27rem] text-pretty text-[15px] leading-[1.75] text-mist sm:text-base">
              No big titles or invented milestones — just the projects, skills and late-night ideas
              that shaped how I work today. Every step started with making something.
            </p>
          </Reveal>
        </div>

        {/* Desktop: horizontal timeline */}
        <div className="relative mt-20 hidden lg:block">
          <div
            className="absolute left-0 right-0 top-[5px] h-px bg-gradient-to-r from-white/20 via-white/10 to-white/[0.04]"
            aria-hidden="true"
          />
          <ol className="grid grid-cols-4 gap-x-8 xl:gap-x-10">
            {journeySteps.map((step, index) => (
              <li key={step.number} className="group relative">
                <Reveal delay={index * 0.09}>
                  <div className="flex items-center gap-0">
                    <Node />
                  </div>
                  <div className="mt-7 flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-accent">
                      {step.number}
                    </span>
                    <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-smoke">
                      {step.kicker}
                    </span>
                  </div>
                  <h3 className="mt-5 min-h-[2.2em] max-w-[15rem] text-[1.5rem] font-medium leading-[1.12] tracking-[-0.035em] text-paper xl:text-[1.7rem]">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-pretty text-[14px] leading-[1.78] text-mist xl:text-[14.5px]">
                    {step.body}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        {/* Mobile / tablet: vertical timeline */}
        <ol className="mt-12 space-y-0 lg:hidden">
          {journeySteps.map((step, index) => (
            <li key={step.number} className="relative pl-8">
              {/* Connector line */}
              {index < journeySteps.length - 1 && (
                <span
                  className="absolute left-[5px] top-4 h-[calc(100%-0.25rem)] w-px bg-gradient-to-b from-white/20 to-white/[0.05]"
                  aria-hidden="true"
                />
              )}
              <span className="absolute left-0 top-[7px]">
                <Node />
              </span>

              <Reveal delay={index * 0.05} className="pb-11 last:pb-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-accent">
                    {step.number}
                  </span>
                  <span className="h-px w-5 bg-white/20" aria-hidden="true" />
                  <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-smoke">
                    {step.kicker}
                  </span>
                </div>
                <h3 className="mt-3 text-[1.65rem] font-medium leading-[1.12] tracking-[-0.035em] text-paper sm:text-[2rem]">
                  {step.title}
                </h3>
                <p className="mt-3.5 max-w-[38rem] text-pretty text-[14.5px] leading-[1.78] text-mist sm:text-[15px]">
                  {step.body}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="mt-8 lg:mt-20">
          <div className="flex flex-col gap-5 rounded-[1.5rem] border border-white/[0.08] bg-panel p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <p className="eyebrow text-[10px] text-mist">Currently exploring</p>
            </div>
            <ul role="list" className="flex flex-wrap gap-2">
              {exploring.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/[0.09] bg-white/[0.025] px-3.5 py-2 text-[12.5px] font-medium tracking-[-0.005em] text-mist"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
