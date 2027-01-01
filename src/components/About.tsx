import { interests } from '../data/content';
import { Reveal, SectionTag } from './ui';

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-pad relative overflow-hidden">
      <div className="container-x">
        <Reveal>
          <SectionTag index="01" label="About" />
        </Reveal>

        <div className="mt-8 grid gap-x-10 gap-y-14 sm:mt-10 lg:grid-cols-12 lg:gap-y-0">
          {/* Story */}
          <div className="lg:col-span-5">
            <Reveal>
              <h2 id="about-heading" className="display-section text-balance">
                Code is my craft.
                <br />
                <span className="serif-accent text-accent-soft">Story</span> is my language.
              </h2>
            </Reveal>

            <div className="mt-8 max-w-[34rem] space-y-5 text-[15px] leading-[1.75] text-mist sm:text-base">
              <Reveal delay={0.08}>
                <p>
                  Hi, I&apos;m <span className="font-medium text-paper">Ayushman Giri</span> — Ayush
                  to most people. I&apos;m a creative developer and visual storyteller who enjoys
                  living in the space between technology and imagination.
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <p>
                  Whether I&apos;m shaping a responsive web experience, cutting a video to the beat,
                  or designing an interface that feels effortless, I care about the details that
                  make people feel something.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p>
                  I learn by building, experiment often, and treat every project as a chance to tell
                  a better story. I&apos;m less interested in labels and more interested in what
                  happens when code, design and motion are made to work as one.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.24} className="mt-10">
              <div className="flex max-w-[34rem] items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 pr-5">
                <span
                  className="serif-accent flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-panel text-[1.45rem] text-accent-soft"
                  aria-hidden="true"
                >
                  AG
                </span>
                <div>
                  <p className="text-[15px] font-medium tracking-[-0.015em] text-paper">
                    Ayushman Giri
                  </p>
                  <p className="mt-0.5 text-[13px] text-smoke">
                    Creative Developer &amp; Visual Storyteller
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Pull quote + interests */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1}>
              <figure className="relative overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-panel p-7 sm:p-9">
                <div
                  className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(91,140,255,0.16),transparent_65%)]"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-grid opacity-[0.12] [background-size:44px_44px] [mask-image:linear-gradient(to_bottom_left,black,transparent_70%)]"
                  aria-hidden="true"
                />

                <span
                  className="serif-accent relative block h-8 text-[3.4rem] leading-none text-accent"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <blockquote className="relative mt-2">
                  <p className="text-balance text-[1.55rem] font-medium leading-[1.22] tracking-[-0.035em] text-paper sm:text-[2rem]">
                    The best digital work feels effortless —{' '}
                    <span className="serif-accent font-normal text-accent-soft">
                      but it rarely is.
                    </span>
                  </p>
                </blockquote>
                <figcaption className="relative mt-5 flex items-center gap-3 text-sm text-smoke">
                  <span className="h-px w-6 bg-white/25" aria-hidden="true" />
                  That&apos;s the part I love figuring out.
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.16} className="mt-11">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="eyebrow">Things I&apos;m drawn to</h3>
                <span className="font-mono text-[10px] tracking-[0.18em] text-smoke">05</span>
              </div>
              <ul role="list" className="border-t border-white/[0.08]">
                {interests.map((interest, index) => (
                  <li
                    key={interest.title}
                    className="group border-b border-white/[0.08] py-[1.1rem] transition-colors duration-300 sm:py-5"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-7">
                      <span className="w-5 shrink-0 font-mono text-[11px] font-medium text-smoke transition-colors duration-300 group-hover:text-accent">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-4">
                          <h4 className="text-[1.12rem] font-medium tracking-[-0.025em] text-paper transition-transform duration-300 group-hover:translate-x-1 sm:text-[1.3rem]">
                            {interest.title}
                          </h4>
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/15 transition-all duration-300 group-hover:scale-125 group-hover:bg-accent"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-1 text-[13.5px] leading-relaxed text-smoke sm:text-sm">
                          {interest.note}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
