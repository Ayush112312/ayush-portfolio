import { useRef, type PointerEvent } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { EASE_OUT } from './ui';

function OrbitalStage() {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 70, damping: 18, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 70, damping: 18, mass: 0.6 });

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== 'mouse') return;
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    x.set(nx * -18);
    y.set(ny * -18);
  };

  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative mx-auto w-full max-w-[350px] sm:max-w-[410px] lg:max-w-[440px]"
    >
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.94, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.4, ease: EASE_OUT }}
      >
        <motion.div style={{ x: sx, y: sy }}>
          {/* Main canvas */}
          <div className="relative aspect-[4/4.55] overflow-hidden rounded-[2rem] border border-white/[0.1] bg-[#0b0b0e] shadow-[0_60px_120px_-50px_rgba(0,0,0,0.95)]">
            <div
              className="absolute inset-0 bg-grid opacity-25 [background-size:38px_38px]"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-white/[0.05] to-transparent"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-24 left-1/2 h-56 w-[130%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(91,140,255,0.15),transparent_65%)]"
              aria-hidden="true"
            />

            <div className="absolute inset-x-6 top-6 flex items-center justify-between">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-mist">
                Creative OS
              </span>
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-smoke">
                Vol. 01
              </span>
            </div>

            {/* Orbital graphic */}
            <div className="absolute left-1/2 top-[48%] aspect-square w-[86%] -translate-x-1/2 -translate-y-1/2">
              <svg
                viewBox="0 0 400 400"
                className="absolute inset-0 h-full w-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="hero-orbit-path"
                    d="M 200,200 m -156,0 a 156,156 0 1,1 312,0 a 156,156 0 1,1 -312,0"
                  />
                  <radialGradient id="hero-stage-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#5b8cff" stopOpacity="0.14" />
                    <stop offset="55%" stopColor="#5b8cff" stopOpacity="0.04" />
                    <stop offset="100%" stopColor="#5b8cff" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <circle cx="200" cy="200" r="186" fill="url(#hero-stage-glow)" />
                <circle cx="200" cy="200" r="188" fill="none" stroke="rgba(255,255,255,0.1)" />
                <circle
                  cx="200"
                  cy="200"
                  r="128"
                  fill="none"
                  stroke="rgba(255,255,255,0.09)"
                  strokeDasharray="1 7"
                  strokeLinecap="round"
                />

                {/* Tick marks around the outer ring */}
                <g className={reduce ? undefined : 'animate-spin-reverse'} style={{ transformOrigin: '200px 200px' }}>
                  {Array.from({ length: 24 }).map((_, i) => {
                    const angle = (i * 360) / 24;
                    const isMajor = i % 6 === 0;
                    return (
                      <line
                        key={i}
                        x1="200"
                        y1={isMajor ? '3' : '6'}
                        x2="200"
                        y2="12"
                        stroke={isMajor ? '#5b8cff' : 'rgba(255,255,255,0.28)'}
                        strokeWidth={isMajor ? 1.6 : 1}
                        transform={`rotate(${angle} 200 200)`}
                      />
                    );
                  })}
                </g>

                {/* Typographic orbit */}
                <g
                  className={reduce ? undefined : 'animate-spin-slow'}
                  style={{ transformOrigin: '200px 200px' }}
                >
                  <text
                    fill="#c4c4cd"
                    fontSize="10.4"
                    fontWeight="500"
                    letterSpacing="3.3"
                    style={{ fontFamily: '"Geist Mono Variable", ui-monospace, monospace' }}
                  >
                    <textPath href="#hero-orbit-path" startOffset="0">
                      CREATIVE DEVELOPER • VISUAL STORYTELLER • CREATIVE DEVELOPER • VISUAL STORYTELLER •
                    </textPath>
                  </text>
                </g>

                {/* Orbiting points */}
                <g
                  className={reduce ? undefined : 'animate-spin-slow'}
                  style={{ transformOrigin: '200px 200px', animationDuration: '18s' }}
                >
                  <circle cx="200" cy="12" r="5.5" fill="#5b8cff" />
                  <circle cx="200" cy="12" r="10" fill="none" stroke="rgba(91,140,255,0.3)" />
                  <circle cx="388" cy="200" r="2.5" fill="rgba(255,255,255,0.75)" />
                  <circle cx="200" cy="388" r="2" fill="rgba(255,255,255,0.4)" />
                </g>
              </svg>

              {/* Core orb */}
              <div className="hero-orb absolute left-1/2 top-1/2 h-[45%] w-[45%] -translate-x-1/2 -translate-y-1/2 rounded-full">
                <svg
                  viewBox="0 0 200 200"
                  className="absolute inset-0 h-full w-full rounded-full opacity-30"
                  aria-hidden="true"
                >
                  <ellipse cx="100" cy="100" rx="100" ry="36" fill="none" stroke="#c8d7ff" strokeWidth="0.6" />
                  <ellipse cx="100" cy="100" rx="100" ry="68" fill="none" stroke="#c8d7ff" strokeWidth="0.5" />
                  <ellipse cx="100" cy="100" rx="36" ry="100" fill="none" stroke="#c8d7ff" strokeWidth="0.6" />
                  <ellipse cx="100" cy="100" rx="68" ry="100" fill="none" stroke="#c8d7ff" strokeWidth="0.5" />
                  <line x1="0" y1="100" x2="200" y2="100" stroke="#c8d7ff" strokeWidth="0.5" />
                </svg>
              </div>
            </div>

            <div className="absolute inset-x-6 bottom-6 flex items-center justify-between">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-mist">
                Code / Motion / Design
              </span>
              <span className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
              </span>
            </div>
          </div>

          {/* Floating status card */}
          <div className="animate-float absolute -right-1 top-10 rounded-2xl border border-white/[0.12] bg-[#111115]/95 px-4 py-3.5 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md sm:-right-6 sm:top-14 sm:px-5">
            <p className="font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-smoke">
              Currently
            </p>
            <p className="mt-1.5 flex items-center gap-2 text-[13px] font-medium tracking-[-0.01em] text-paper">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              Building &amp; learning
            </p>
          </div>

          {/* Floating collaboration card */}
          <div
            className="animate-float absolute -left-1 bottom-9 flex items-center gap-3.5 rounded-2xl border border-white/[0.12] bg-[#111115]/95 px-4 py-3.5 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md sm:-left-7 sm:bottom-14 sm:px-5"
            style={{ animationDelay: '1.4s' }}
          >
            <div>
              <p className="font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-smoke">
                Open to
              </p>
              <p className="mt-1.5 text-[13px] font-medium tracking-[-0.01em] text-paper">
                Creative collaborations
              </p>
            </div>
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-accent"
              aria-hidden="true"
            >
              <ArrowUpRight size={15} strokeWidth={1.7} />
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay, ease: EASE_OUT },
  });

  const lineRise = (delay: number) => ({
    initial: reduce ? false : { y: '112%' },
    animate: { y: '0%' },
    transition: { duration: 1, delay, ease: EASE_OUT },
  });

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* Background details */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-[0.13] [background-size:72px_72px] [mask-image:linear-gradient(to_bottom,black_0%,black_55%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 -top-48 -z-10 h-[760px] w-[760px] rounded-full bg-[radial-gradient(circle,rgba(91,140,255,0.15)_0%,rgba(91,140,255,0.04)_42%,transparent_68%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 hidden w-px bg-gradient-to-b from-transparent via-white/[0.06] to-transparent xl:block"
        aria-hidden="true"
      />

      <div className="container-x relative z-10 flex flex-1 flex-col pb-7 pt-28 sm:pt-32 lg:pb-8 lg:pt-32">
        <div className="grid flex-1 items-center gap-x-10 gap-y-16 lg:grid-cols-12 lg:gap-y-10">
          {/* Copy */}
          <div className="lg:col-span-7 xl:col-span-7">
            <motion.div {...fadeUp(0.08)}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.11] bg-white/[0.03] py-2 pl-3 pr-4 text-[12px] font-medium tracking-[0.01em] text-mist">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Available for creative collaborations
              </span>
            </motion.div>

            <h1 id="hero-heading" className="mt-7 sm:mt-8">
              <span className="sr-only">Hey, I&apos;m Ayush.</span>
              <span aria-hidden="true" className="block">
                <span className="block overflow-hidden pb-1">
                  <motion.span {...lineRise(0.16)} className="display-hero block text-paper">
                    Hey, I&apos;m
                  </motion.span>
                </span>
                <span className="-mt-[0.03em] block overflow-hidden pb-[0.12em]">
                  <motion.span {...lineRise(0.26)} className="display-hero flex items-baseline">
                    <span className="serif-accent block text-[1.16em] leading-[0.74] text-paper">
                      Ayush
                    </span>
                    <span className="ml-[0.015em] text-accent">.</span>
                  </motion.span>
                </span>
              </span>
            </h1>

            <motion.div {...fadeUp(0.46)} className="mt-7 sm:mt-9">
              <p className="text-[1.15rem] font-medium leading-snug tracking-[-0.02em] text-paper sm:text-[1.4rem]">
                Creative Developer <span className="text-accent">&amp;</span> Visual Storyteller.
              </p>
              <p className="mt-3 max-w-[35rem] text-pretty text-[15px] leading-relaxed text-mist sm:text-[1.05rem]">
                I build digital experiences, craft visuals and turn creative ideas into reality.
              </p>
              <p className="mt-3 max-w-[35rem] text-pretty text-[14px] leading-relaxed text-smoke sm:text-[0.95rem]">
                I&apos;m Ayushman Giri — I work where code meets motion, design and story, making
                digital things that feel considered and stay with people.
              </p>
            </motion.div>

            <motion.div {...fadeUp(0.58)} className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10">
              <a href="#work" className="btn btn-primary group">
                Explore My Work
                <ArrowDown
                  size={17}
                  strokeWidth={1.9}
                  className="btn-icon transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a href="#contact" className="btn btn-secondary group">
                Contact Me
                <ArrowUpRight
                  size={17}
                  strokeWidth={1.8}
                  className="btn-icon transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>

          {/* Visual */}
          <div className="lg:col-span-5 xl:col-span-5">
            <OrbitalStage />
          </div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1, ease: 'easeOut' }}
          className="mt-14 flex items-center justify-between gap-6 border-t border-white/[0.08] pt-5 sm:mt-16"
        >
          <a
            href="#about"
            className="group inline-flex items-center gap-3.5 text-mist transition-colors hover:text-paper"
            aria-label="Scroll to explore the about section"
          >
            <span className="relative block h-10 w-px overflow-hidden bg-white/15" aria-hidden="true">
              <span className="scroll-line absolute inset-0 block" />
            </span>
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em]">
              Scroll to explore
            </span>
          </a>
          <p className="hidden font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-smoke sm:block">
            Portfolio <span className="mx-2 text-white/25">/</span> Vol. 01
          </p>
        </motion.div>
      </div>
    </section>
  );
}
