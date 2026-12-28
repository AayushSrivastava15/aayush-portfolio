import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, FileText, Mail, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '@/data/portfolio';
import { cn } from '@/lib/utils';

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onOpenResume }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock background scroll cleanly without layout jump while drawer is open
  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    const prevPadding = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        requestAnimationFrame(() => menuTriggerRef.current?.focus());
        return;
      }

      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const currentIndex = navRefs.current.findIndex((el) => el === document.activeElement);
        e.preventDefault();
        const nextIndex =
          e.key === 'ArrowDown'
            ? (currentIndex + 1) % NAV_ITEMS.length
            : (currentIndex - 1 + NAV_ITEMS.length) % NAV_ITEMS.length;
        navRefs.current[nextIndex]?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    const focusTimer = window.setTimeout(() => {
      navRefs.current[0]?.focus();
    }, 180);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPadding;
    };
  }, [menuOpen]);

  const highlightedId = hoveredId ?? activeSection;

  const handleNavigate = (href: string) => {
    setMenuOpen(false);
    setHoveredId(null);
    const target = document.querySelector(href);
    if (target) {
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  };

  return (
    <>
      {/* Fixed Top Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#8B5CF6] via-[#A78BFA] to-[#F5F5F5] pointer-events-none"
      />

      {/* Minimal Fixed Navigation Header */}
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-colors duration-300',
          scrolled
            ? 'bg-[#050505]/86 backdrop-blur-md border-b border-white/10'
            : 'bg-gradient-to-b from-[#050505]/92 via-[#050505]/50 to-transparent border-b border-transparent'
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 md:px-10 h-16 sm:h-[74px]">
          {/* Wordmark / Initials */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex items-center gap-3 text-[#F5F5F5]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-[#0A0A0A] font-display text-sm font-bold tracking-wider text-[#F5F5F5] transition group-hover:border-[#8B5CF6]/70 group-hover:text-[#A78BFA]">
              {PROFILE.initials}
            </span>
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.22em] text-[#F5F5F5]/90 group-hover:text-[#F5F5F5]">
              {PROFILE.name}
            </span>
          </a>

          {/* Status Indicator + Menu Trigger */}
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="hidden md:flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.16em] text-[#929292]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8B5CF6] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#8B5CF6]" />
              </span>
              <span>LRS Service</span>
              <span className="text-white/20">/</span>
              <span>B.Tech CSE &apos;27</span>
            </div>

            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="cinematic-nav-drawer"
              aria-label="Open navigation menu"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0A0A0A]/90 px-4 py-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#F5F5F5] transition hover:border-[#8B5CF6]/70 hover:bg-[#111111]"
            >
              <span>Menu</span>
              <Menu className="h-3.5 w-3.5 text-[#A78BFA] transition-transform duration-300 group-hover:rotate-90" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Over Architectural Navigation Panel */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-[70]" id="cinematic-nav-drawer">
            {/* Scrim Backdrop */}
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm cursor-default"
            />

            {/* Right-Anchored Panel */}
            <motion.nav
              role="dialog"
              aria-modal="true"
              aria-label="Primary site navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 flex w-full sm:w-[78vw] md:w-[62vw] lg:w-[54vw] max-w-[760px] flex-col justify-between overflow-y-auto border-l border-white/10 bg-[#0A0A0A] px-6 sm:px-10 md:px-12 py-6 sm:py-8 shadow-[-40px_0_120px_rgba(0,0,0,0.95)]"
            >
              {/* Subtle Architectural Geometric Shapes */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                <div className="absolute inset-0 nav-diagonal-grid opacity-70" />
                <div
                  className="absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full border border-[#8B5CF6]/20"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(139,92,246,0.12) 0%, rgba(10,10,10,0) 70%)',
                  }}
                />
                <div className="absolute top-14 right-10 h-[280px] w-[280px] rounded-full border border-[#A78BFA]/15" />
                <div className="absolute -bottom-32 -left-24 h-[360px] w-[360px] rounded-full border border-[#8B5CF6]/15" />
                <div className="absolute top-1/2 right-0 h-px w-full -rotate-12 bg-gradient-to-r from-transparent via-[#8B5CF6]/25 to-transparent" />
              </div>

              {/* Panel Top Bar */}
              <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-[#929292]">
                  <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" />
                  <span>Index // 01–06</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    requestAnimationFrame(() => menuTriggerRef.current?.focus());
                  }}
                  aria-label="Close menu"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#111111] px-4 py-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#F5F5F5] transition hover:border-[#8B5CF6] hover:bg-[#F5F5F5] hover:text-[#050505]"
                >
                  <span>Close</span>
                  <X className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-90" />
                </button>
              </div>

              {/* Oversized Condensed Navigation Rows */}
              <ul
                className="relative z-10 my-auto py-8 flex flex-col divide-y divide-white/10 border-b border-white/10"
                onMouseLeave={() => setHoveredId(null)}
              >
                {NAV_ITEMS.map((item, idx) => {
                  const isHighlighted = highlightedId === item.id;
                  const isCurrentSection = activeSection === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: 36 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 24 }}
                      transition={{
                        delay: 0.08 + idx * 0.045,
                        duration: 0.42,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="relative"
                    >
                      <button
                        ref={(el) => {
                          navRefs.current[idx] = el;
                        }}
                        type="button"
                        onMouseEnter={() => setHoveredId(item.id)}
                        onFocus={() => setHoveredId(item.id)}
                        onClick={() => handleNavigate(item.href)}
                        className={cn(
                          'relative flex w-full items-center justify-between px-3 sm:px-5 py-3.5 sm:py-4 text-left transition-colors duration-200 focus-visible:outline-none',
                          isHighlighted ? 'text-[#050505]' : 'text-[#F5F5F5]'
                        )}
                      >
                        {/* Animated White Horizontal Highlight Bar */}
                        {isHighlighted && (
                          <motion.span
                            layoutId="navActiveHighlight"
                            transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                            className="absolute inset-0 -z-10 bg-[#F5F5F5]"
                          />
                        )}

                        <span className="flex items-baseline gap-4 sm:gap-6">
                          <span
                            className={cn(
                              'font-mono text-[11px] sm:text-xs tracking-[0.18em] transition-colors',
                              isHighlighted
                                ? 'text-[#050505]/65'
                                : isCurrentSection
                                  ? 'text-[#A78BFA]'
                                  : 'text-[#929292]'
                            )}
                          >
                            {item.index}
                          </span>
                          <span className="flex flex-col">
                            <span className="font-display text-4xl sm:text-5xl md:text-[3.7rem] font-bold uppercase leading-[0.9] tracking-[-0.01em]">
                              {item.label}
                            </span>
                            {item.subtitle && (
                              <span
                                className={cn(
                                  'mt-0.5 font-mono text-[10px] tracking-[0.2em] uppercase',
                                  isHighlighted ? 'text-[#050505]/65' : 'text-[#929292]'
                                )}
                              >
                                {item.subtitle}
                              </span>
                            )}
                          </span>
                        </span>

                        {/* Active Row Circular Arrow Badge */}
                        <span
                          className={cn(
                            'flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-200',
                            isHighlighted
                              ? 'border-[#050505] bg-[#050505] text-[#F5F5F5] scale-100 opacity-100'
                              : 'border-white/15 bg-transparent text-[#929292] scale-90 opacity-60'
                          )}
                        >
                          <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" />
                        </span>
                      </button>
                    </motion.li>
                  );
                })}
              </ul>

              {/* Panel Footer Utility Bar */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-5 text-xs font-mono text-[#929292]">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 text-[#F5F5F5]/85 transition hover:text-[#A78BFA]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{PROFILE.email}</span>
                    <span className="sm:hidden">Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenResume();
                    }}
                    className="inline-flex items-center gap-2 text-[#F5F5F5]/85 transition hover:text-[#A78BFA]"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>Resume</span>
                  </button>
                </div>
                <span className="hidden sm:inline text-[11px] uppercase tracking-[0.18em] text-[#929292]/80">
                  Arrows · Enter · Esc
                </span>
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
