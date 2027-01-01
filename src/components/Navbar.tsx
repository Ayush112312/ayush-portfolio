import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { navLinks, site } from '../data/content';
import { socialIcon } from './BrandIcons';
import { EASE_OUT } from './ui';

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="#top"
      onClick={onClick}
      className="group inline-flex items-baseline text-[1.35rem] font-semibold leading-none tracking-[-0.045em] text-paper"
      aria-label="Ayushman Giri — back to top"
    >
      ayush
      <span className="text-accent transition-transform duration-300 group-hover:translate-x-0.5">.</span>
    </a>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => setOpen(false), []);
  const dismissMenu = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const marker = window.scrollY + window.innerHeight * 0.34;
      let current = '';
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = link.id;
      }
      // Clear the indicator once we enter the footer.
      const footer = document.getElementById('site-footer');
      if (footer) {
        const footerTop = footer.getBoundingClientRect().top + window.scrollY;
        if (window.scrollY + window.innerHeight * 0.55 >= footerTop) current = '';
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismissMenu();
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onBreakpoint);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onBreakpoint);
    };
  }, [open, dismissMenu]);

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[120] -translate-y-24 rounded-full bg-accent px-5 py-3 text-sm font-medium text-[#05070f] transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <motion.div
        className="fixed inset-x-0 top-0 z-[100] h-[2px] origin-left bg-accent"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />

      <header className="fixed inset-x-0 top-0 z-[90]">
        <div className="nav-shell" data-scrolled={scrolled}>
          <nav
            className="container-x flex h-[72px] items-center justify-between md:h-[84px]"
            aria-label="Primary"
          >
            <Wordmark />

            <ul className="hidden items-center gap-9 lg:flex" role="list">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="nav-link text-[0.875rem] font-medium tracking-[-0.005em]"
                    data-active={active === link.id}
                    aria-current={active === link.id ? 'location' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              <a
                href="#contact"
                className="group hidden items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-paper transition-colors duration-300 hover:border-accent/60 hover:bg-accent hover:text-[#05070f] sm:inline-flex"
              >
                Let&apos;s talk
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                ref={triggerRef}
                type="button"
                onClick={() => setOpen(true)}
                className="inline-flex h-11 items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-5 text-sm font-medium text-paper transition-colors hover:border-white/35 lg:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label="Open navigation menu"
              >
                <span className="flex flex-col gap-[5px]" aria-hidden="true">
                  <span className="block h-px w-4 bg-current" />
                  <span className="block h-px w-4 translate-x-1 bg-current" />
                </span>
                Menu
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-[95] flex flex-col bg-ink lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.14] [background-size:56px_56px]" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-32 top-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(91,140,255,0.16),transparent_65%)]" aria-hidden="true" />

            <div className="container-x relative flex h-[72px] shrink-0 items-center justify-between">
              <Wordmark onClick={closeMenu} />
              <button
                type="button"
                onClick={dismissMenu}
                autoFocus
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 text-sm font-medium text-paper transition-colors hover:border-white/35"
                aria-label="Close navigation menu"
              >
                Close
                <X size={16} strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>

            <div className="container-x relative flex flex-1 flex-col justify-between overflow-y-auto pb-8 pt-8 sm:pt-12">
              <ul role="list" className="flex flex-col">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.06 + i * 0.055, ease: EASE_OUT }}
                    className="border-b border-white/[0.08]"
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={closeMenu}
                      className="group flex items-baseline justify-between py-4 sm:py-5"
                    >
                      <span className="flex items-baseline gap-4 sm:gap-6">
                        <span className="font-mono text-[11px] tracking-[0.16em] text-accent">
                          {link.index}
                        </span>
                        <span className="text-[2.35rem] font-medium leading-none tracking-[-0.045em] text-paper transition-transform duration-500 group-hover:translate-x-2 sm:text-[3.2rem]">
                          {link.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={24}
                        strokeWidth={1.4}
                        className="text-smoke transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.38 }}
                className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
              >
                <div>
                  <p className="eyebrow mb-2 text-smoke">Say hello</p>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-lg font-medium text-paper transition-colors hover:text-accent"
                  >
                    {site.email}
                  </a>
                </div>
                <ul role="list" className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  {site.socials.map((social) => {
                    const Icon = socialIcon(social.key);
                    return (
                      <li key={social.key}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-paper"
                        >
                          <Icon className="h-4 w-4" />
                          {social.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
