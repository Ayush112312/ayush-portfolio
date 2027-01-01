import { useEffect } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Site-wide atmosphere: film grain and a very soft blue light that follows the
 * pointer on fine-pointer devices. Purely decorative.
 */
export function Ambient() {
  const reduce = useReducedMotion();
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const sx = useSpring(x, { stiffness: 55, damping: 22, mass: 0.7, restDelta: 0.5 });
  const sy = useSpring(y, { stiffness: 55, damping: 22, mass: 0.7, restDelta: 0.5 });

  useEffect(() => {
    if (reduce) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return;

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduce, x, y]);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      {!reduce && (
        <motion.div
          className="cursor-aura"
          style={{ x: sx, y: sy }}
          aria-hidden="true"
        />
      )}
    </>
  );
}
