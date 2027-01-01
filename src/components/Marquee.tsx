import { marqueeItems } from '../data/content';

export function Marquee() {
  return (
    <section
      aria-label="Areas of focus"
      className="relative overflow-hidden border-y border-white/[0.08] bg-white/[0.015] py-4 sm:py-5"
    >
      <div className="marquee mask-fade-x overflow-hidden">
        <div className="marquee-track">
          {[0, 1].map((group) => (
            <div
              key={group}
              className="flex shrink-0 items-center"
              aria-hidden={group === 1 ? 'true' : undefined}
            >
              {marqueeItems.map((item) => (
                <span key={`${group}-${item}`} className="flex shrink-0 items-center">
                  <span className="whitespace-nowrap px-6 font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-mist sm:px-8 sm:text-[11px]">
                    {item}
                  </span>
                  <span className="select-none text-[11px] text-accent" aria-hidden="true">
                    ✦
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
