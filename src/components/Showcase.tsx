import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  showcaseCategories,
  showcaseItems,
  type ShowcaseCategory,
  type ShowcaseItem,
} from '../data/content';
import { ShowcaseArt } from './ShowcaseArt';
import { ShowcaseLightbox } from './ShowcaseLightbox';
import { EASE_OUT, Reveal, SectionTag } from './ui';

type Filter = 'All' | ShowcaseCategory;

export function Showcase() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<Filter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo<ShowcaseItem[]>(
    () => (active === 'All' ? showcaseItems : showcaseItems.filter((item) => item.category === active)),
    [active],
  );

  const countFor = (category: Filter) =>
    category === 'All'
      ? showcaseItems.length
      : showcaseItems.filter((item) => item.category === category).length;

  return (
    <section id="showcase" aria-labelledby="showcase-heading" className="section-pad relative overflow-hidden">
      <div
        className="pointer-events-none absolute right-0 top-1/3 -z-10 h-[620px] w-[620px] translate-x-1/3 rounded-full bg-[radial-gradient(circle,rgba(91,140,255,0.08),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container-x">
        <Reveal>
          <SectionTag index="04" label="Creative Showcase" />
        </Reveal>

        <div className="mt-8 grid items-end gap-x-10 gap-y-7 sm:mt-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 id="showcase-heading" className="display-section text-balance">
              Beyond code.
              <br />
              <span className="serif-accent text-accent-soft">Pure visual play.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-1.5">
            <p className="max-w-[27rem] text-pretty text-[15px] leading-[1.75] text-mist sm:text-base">
              A growing collection of edits, motion studies, thumbnails, interface concepts and
              late-night experiments — the work that keeps my eye sharp and my curiosity loud.
            </p>
          </Reveal>
        </div>

        {/* Filters */}
        <Reveal delay={0.08} className="mt-10 sm:mt-12">
          <div className="flex flex-col gap-5 border-t border-white/[0.08] pt-6 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
              role="group"
              aria-label="Filter creative showcase by category"
            >
              {showcaseCategories.map((category) => {
                const isActive = active === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActive(category)}
                    aria-pressed={isActive}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-colors duration-300 ${
                      isActive
                        ? 'border-paper bg-paper text-ink'
                        : 'border-white/[0.1] bg-white/[0.02] text-mist hover:border-white/25 hover:text-paper'
                    }`}
                  >
                    {category}
                    <span
                      className={`font-mono text-[9px] tracking-[0.08em] ${
                        isActive ? 'text-ink/55' : 'text-smoke'
                      }`}
                      aria-hidden="true"
                    >
                      {String(countFor(category)).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            <p
              className="shrink-0 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-smoke"
              aria-live="polite"
            >
              Showing {String(filtered.length).padStart(2, '0')} of{' '}
              {String(showcaseItems.length).padStart(2, '0')} pieces
            </p>
          </div>
        </Reveal>

        {/* Masonry gallery */}
        <motion.div
          key={active}
          className="masonry mt-9 sm:mt-10"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          {filtered.map((item, index) => (
            <motion.article
              key={item.id}
              className="masonry-item"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: Math.min(index * 0.045, 0.32), ease: EASE_OUT }}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="art-frame group block w-full cursor-pointer text-left"
                aria-label={`Open ${item.title} — ${item.category} in viewer`}
              >
                <ShowcaseArt art={item.art} />

                {/* Persistent labels */}
                <span className="pointer-events-none absolute left-4 top-4 z-[4] rounded-full border border-white/15 bg-black/45 px-3 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.15em] text-white/90 backdrop-blur-md">
                  {item.category}
                </span>
                <span
                  className="art-arrow pointer-events-none absolute right-4 top-4 z-[4] flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur-md"
                  aria-hidden="true"
                >
                  <ArrowUpRight size={17} strokeWidth={1.7} />
                </span>

                {/* Hover veil */}
                <span
                  className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-black/75 via-black/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <span className="pointer-events-none absolute bottom-4 left-4 z-[4] hidden translate-y-2 items-center gap-2 font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  View piece
                </span>
              </button>

              <div className="mt-4 flex items-start justify-between gap-4 px-1">
                <div>
                  <h3 className="text-[1.05rem] font-medium tracking-[-0.02em] text-paper">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-pretty text-[13px] leading-relaxed text-smoke">
                    {item.caption}
                  </p>
                </div>
                <span className="mt-0.5 shrink-0 font-mono text-[10px] font-medium tracking-[0.16em] text-smoke">
                  {item.index}
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <ShowcaseLightbox
        items={filtered}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />
    </section>
  );
}
