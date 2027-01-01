import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { navLinks, site } from '../data/content';
import { socialIcon } from './BrandIcons';
import { Reveal } from './ui';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="site-footer" className="relative overflow-hidden border-t border-white/[0.08] bg-[#060607]">
      <div
        className="pointer-events-none absolute -bottom-24 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(91,140,255,0.1),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container-x relative pt-16 sm:pt-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow mb-5 text-[10px] text-smoke">One last thought</p>
            <p className="serif-accent max-w-[16ch] text-balance text-[clamp(2.7rem,5.8vw,5.5rem)] leading-[1.02] tracking-[-0.035em] text-paper">
              A little creativity <span className="text-accent-soft">goes a long way.</span>
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-4 lg:justify-self-end lg:pb-1.5">
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-3 rounded-full border border-white/[0.14] bg-white/[0.03] px-5 py-3 text-sm font-medium text-paper transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-[#05070f]"
            >
              Start a project
              <ArrowUpRight
                size={17}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <p className="mt-4 text-[13px] leading-relaxed text-smoke lg:text-right">
              Open to freelance projects, collaborations and good conversations.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-white/[0.08] py-7 lg:flex-row lg:items-center lg:justify-between">
          <p className="order-2 text-[13px] text-smoke lg:order-1">
            © {year} Ayushman Giri. All rights reserved.
          </p>

          <nav aria-label="Footer" className="order-1 lg:order-2">
            <ul role="list" className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-[13px] text-mist transition-colors duration-300 hover:text-paper"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="order-3 flex items-center gap-5">
            <ul role="list" className="flex items-center gap-2">
              {site.socials.map((social) => {
                const Icon = socialIcon(social.key);
                return (
                  <li key={social.key}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.02] text-mist transition-colors duration-300 hover:border-accent/50 hover:bg-accent/10 hover:text-accent"
                      aria-label={`${social.label} (opens in a new tab)`}
                    >
                      <Icon className="h-[17px] w-[17px]" />
                    </a>
                  </li>
                );
              })}
            </ul>
            <span className="h-5 w-px bg-white/10" aria-hidden="true" />
            <a
              href="#top"
              className="group inline-flex items-center gap-2 text-[13px] font-medium text-mist transition-colors duration-300 hover:text-paper"
            >
              Back to top
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.1] transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-[#05070f]">
                <ArrowUp size={14} strokeWidth={1.8} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div className="relative mt-2 overflow-hidden" aria-hidden="true">
        <p className="translate-y-[0.16em] select-none whitespace-nowrap text-center text-[18.6vw] font-semibold leading-[0.78] tracking-[-0.075em] text-white/[0.04]">
          AYUSHMAN
        </p>
      </div>
    </footer>
  );
}
