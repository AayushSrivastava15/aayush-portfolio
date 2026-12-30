import React from 'react';
import { ArrowUp, ArrowUpRight, FileText, Mail } from 'lucide-react';
import { CRTGlitchText, MaskedWordReveal } from '@/components/ui/AnimatedText';
import { NAV_ITEMS, PROFILE } from '@/data/portfolio';

interface FooterProps {
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#050505] border-t border-white/10 overflow-hidden">
      {/* Subtle Violet Top Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-56 w-[min(920px,95vw)] rounded-full blur-3xl opacity-45"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(139,92,246,0.28) 0%, rgba(139,92,246,0.05) 55%, rgba(5,5,5,0) 80%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 md:px-10 pt-16 sm:pt-20 pb-10">
        {/* Top Row: Quick Index + Back to Top */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 pb-12 border-b border-white/10">
          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#A78BFA]">
              {PROFILE.roleLine}
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="text-xs font-mono uppercase tracking-[0.16em] text-[#929292] transition hover:text-[#F5F5F5]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="group self-start sm:self-end inline-flex items-center gap-3 rounded-full border border-white/15 bg-[#0A0A0A] pl-4 pr-2 py-2 text-xs font-mono uppercase tracking-[0.18em] text-[#F5F5F5] transition hover:border-[#8B5CF6]"
          >
            <span>Top</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111111] text-[#A78BFA] transition group-hover:bg-[#8B5CF6] group-hover:text-[#050505]">
              <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
            </span>
          </button>
        </div>

        {/* Oversized Editorial Display Wordmark */}
        <div className="py-10 sm:py-14 select-none">
          <h2 className="font-display font-extrabold uppercase text-[#F5F5F5] leading-[0.84] tracking-[-0.03em] text-[clamp(2.6rem,11vw,10.5rem)] text-center sm:text-left">
            <MaskedWordReveal text="Aayush" stagger={0.09} duration={0.85} />{' '}
            <span className="block sm:inline">
              <CRTGlitchText
                text="Srivastava"
                pattern="scan"
                className="editorial-sheen"
              />
            </span>
          </h2>
        </div>

        {/* Bottom Utility Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6 border-t border-white/10 text-xs font-mono text-[#929292]">
          <p>© {year} {PROFILE.name}. Crafted with restraint in obsidian &amp; violet.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 text-[#F5F5F5]/80 transition hover:text-[#A78BFA]"
            >
              <Mail className="h-3.5 w-3.5" />
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 text-[#F5F5F5]/80 transition hover:text-[#A78BFA]"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
            </button>
            <a
              href="#certificates"
              className="inline-flex items-center gap-1 text-[#F5F5F5]/80 transition hover:text-[#A78BFA]"
            >
              Certificates
            </a>
            {PROFILE.links.github && (
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#F5F5F5]/80 transition hover:text-[#A78BFA]"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {PROFILE.links.linkedin && (
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#F5F5F5]/80 transition hover:text-[#A78BFA]"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
