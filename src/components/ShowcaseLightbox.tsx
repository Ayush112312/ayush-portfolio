import { useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { ShowcaseItem } from '../data/content';
import { useDialog } from '../hooks/useDialog';
import { ShowcaseArt } from './ShowcaseArt';
import { EASE_OUT } from './ui';

interface ShowcaseLightboxProps {
  items: ShowcaseItem[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

const PORTRAIT = new Set([
  'streets-in-motion',
  'orbit-ident',
  'pulse-finance',
  'studio-os',
  'after-hours',
]);
const SQUARE = new Set(['kinetic-type', 'signal-noise']);

function artWidthClass(item: ShowcaseItem) {
  if (PORTRAIT.has(item.art)) return 'w-[min(78vw,46svh,430px)]';
  if (SQUARE.has(item.art)) return 'w-[min(86vw,62svh,560px)]';
  return 'w-[min(92vw,106svh,820px)]';
}

export function ShowcaseLightbox({ items, index, onClose, onIndexChange }: ShowcaseLightboxProps) {
  const open = index !== null;
  const item = index !== null ? items[index] : null;
  const dialogRef = useDialog<HTMLDivElement>(open, onClose);

  const goPrev = useCallback(() => {
    if (index === null) return;
    onIndexChange((index - 1 + items.length) % items.length);
  }, [index, items.length, onIndexChange]);

  const goNext = useCallback(() => {
    if (index === null) return;
    onIndexChange((index + 1) % items.length);
  }, [index, items.length, onIndexChange]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, goPrev, goNext]);

  // Portaled to <body> so the viewer sits above the fixed header and grain layers.
  return createPortal(
    <AnimatePresence>
      {item && index !== null && (
        <motion.div
          key="showcase-lightbox"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${item.title} — ${item.category}`}
          tabIndex={-1}
          className="fixed inset-0 z-[110] flex flex-col overflow-y-auto bg-[#050507]/94 backdrop-blur-xl outline-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          {/* Top bar */}
          <div className="container-x flex h-[72px] shrink-0 items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-accent">
                {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <span className="h-px w-6 shrink-0 bg-white/20" aria-hidden="true" />
              <span className="truncate font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-mist">
                {item.category}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-11 shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 text-sm font-medium text-paper transition-colors hover:border-white/40 hover:bg-white/10"
              aria-label="Close viewer"
            >
              Close
              <X size={16} strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>

          {/* Artwork */}
          <div className="flex flex-1 items-center justify-center px-4 py-2 sm:py-4">
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className={`art-frame shrink-0 shadow-[0_50px_120px_-30px_rgba(0,0,0,0.9)] ${artWidthClass(item)}`}
            >
              <ShowcaseArt art={item.art} />
            </motion.div>
          </div>

          {/* Caption + controls */}
          <div className="container-x flex shrink-0 flex-col items-center gap-5 pb-7 pt-5 sm:flex-row sm:items-end sm:justify-between sm:pb-8">
            <div className="text-center sm:text-left">
              <h2 className="text-[1.6rem] font-semibold leading-tight tracking-[-0.035em] text-paper sm:text-[2rem]">
                {item.title}
              </h2>
              <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-mist sm:mx-0">
                {item.caption}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <button
                type="button"
                onClick={goPrev}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-paper transition-colors hover:border-accent hover:bg-accent hover:text-[#05070f]"
                aria-label="Previous artwork"
              >
                <ArrowLeft size={18} strokeWidth={1.7} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-paper transition-colors hover:border-accent hover:bg-accent hover:text-[#05070f]"
                aria-label="Next artwork"
              >
                <ArrowRight size={18} strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
