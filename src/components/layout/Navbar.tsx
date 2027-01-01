import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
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
  const [navVisible, setNavVisible] = useState(true);
  const [scrollPct, setScrollPct] = useState(0);
  const lastScrollYRef = useRef(0);
  const maxScrollRef = useRef(1);
  const navRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    let measureRafId = 0;

    const updateMaxScroll = () => {
      measureRafId = 0;
      maxScrollRef.current = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
    };

    const scheduleMaxScroll = () => {
      if (!measureRafId) {
        measureRafId = requestAnimationFrame(updateMaxScroll);
      }
    };

    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      setScrollPct(Math.round(Math.min(100, Math.max(0, (y / maxScrollRef.current) * 100))));

      if (menuOpen || y < 40) {
        setNavVisible(true);
        lastScrollYRef.current = y;
        return;
      }

      const delta = y - lastScrollYRef.current;
      if (Math.abs(delta) < 4) return;

      // Hide smoothly on scroll DOWN, reveal smoothly on scroll UP
      if (delta > 0 && y > 80) {
        setNavVisible(false);
      } else if (delta < 0) {
        setNavVisible(true);
      }
      lastScrollYRef.current = y;
    };

    lastScrollYRef.current = Math.max(0, window.scrollY);
    scheduleMaxScroll();
    const ro =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleMaxScroll) : null;
    ro?.observe(document.body);
    window.addEventListener('resize', scheduleMaxScroll, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (measureRafId) cancelAnimationFrame(measureRafId);
      ro?.disconnect();
      window.removeEventListener('resize', scheduleMaxScroll);
      window.removeEventListener('scroll', onScroll);
    };
  }, [menuOpen]);

  const activeNavItem = NAV_ITEMS.find((n) => n.id === activeSection) ?? NAV_ITEMS[0];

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
    // Immediately unlock scroll so smooth jump executes cleanly on all browsers
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';

    window.setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 24;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
    }, 80);
  };

  const drawerNode = (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          key="nav-drawer-root"
          id="cinematic-nav-drawer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-0 z-[100] isolate"
        >
          {/* Scrim Backdrop */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-0 bg-black/75 backdrop-blur-sm cursor-pointer"
          />

          {/* Right-Anchored Architectural Panel */}
          <motion.nav
            role="dialog"
            aria-modal="true"
            aria-label="Primary site navigation"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-10 flex w-full sm:w-[78vw] md:w-[62vw] lg:w-[54vw] max-w-[760px] flex-col justify-between overflow-y-auto border-l border-white/15 bg-[#101118] px-6 sm:px-10 md:px-12 py-6 sm:py-8 shadow-[-40px_0_120px_rgba(0,0,0,0.9)]"
          >
            {/* Subtle Architectural Geometric Shapes */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
              <div className="absolute inset-0 nav-diagonal-grid opacity-70" />
              <div
                className="absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full border border-[#8B5CF6]/20"
                style={{
                  background:
                    'radial-gradient(circle, rgba(139,92,246,0.12) 0%, rgba(16,17,24,0) 70%)',
                }}
              />
              <div className="absolute top-14 right-10 h-[280px] w-[280px] rounded-full border border-[#C4B5FD]/15" />
              <div className="absolute -bottom-32 -left-24 h-[360px] w-[360px] rounded-full border border-[#8B5CF6]/15" />
              <div className="absolute top-1/2 right-0 h-px w-full -rotate-12 bg-gradient-to-r from-transparent via-[#8B5CF6]/25 to-transparent" />
            </div>

            {/* Panel Top Bar */}
            <div className="relative z-10 flex items-center justify-between border-b border-white/[0.12] pb-5">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-[#989DAE]">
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
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/15 bg-[#171923] px-4 py-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#E8EAF0] transition hover:border-[#8B5CF6] hover:bg-[#E8EAF0] hover:text-[#09090D]"
              >
                <span>Close</span>
                <X className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-90" />
              </button>
            </div>

            {/* Oversized Condensed Navigation Rows */}
            <ul
              className="relative z-10 my-auto py-8 flex flex-col divide-y divide-white/[0.12] border-b border-white/[0.12]"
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
                      delay: 0.06 + idx * 0.04,
                      duration: 0.4,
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
                        'relative flex w-full cursor-pointer items-center justify-between overflow-hidden px-3 sm:px-5 py-3.5 sm:py-4 text-left transition-colors duration-200 focus-visible:outline-none',
                        isHighlighted ? 'text-[#09090D]' : 'text-[#E8EAF0]'
                      )}
                    >
                      {/* Animated Soft-White Horizontal Highlight Bar */}
                      {isHighlighted && (
                        <motion.span
                          layoutId="navActiveHighlight"
                          transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                          className="absolute inset-0 z-0 bg-[#E8EAF0]"
                        />
                      )}

                      <span className="relative z-10 flex items-baseline gap-4 sm:gap-6">
                        <span
                          className={cn(
                            'font-mono text-[11px] sm:text-xs tracking-[0.18em] transition-colors',
                            isHighlighted
                              ? 'text-[#09090D]/75'
                              : isCurrentSection
                                ? 'text-[#C4B5FD]'
                                : 'text-[#989DAE]'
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
                                'mt-0.5 font-mono text-[11px] tracking-[0.18em] uppercase',
                                isHighlighted ? 'text-[#09090D]/75' : 'text-[#B8BCC8]'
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
                          'relative z-10 flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-200',
                          isHighlighted
                            ? 'border-[#09090D] bg-[#09090D] text-[#E8EAF0] scale-100 opacity-100'
                            : 'border-white/15 bg-transparent text-[#989DAE] scale-90 opacity-75'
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
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-5 text-xs font-mono text-[#989DAE]">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 text-[#D1D5E2] transition hover:text-[#C4B5FD]"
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
                  className="inline-flex cursor-pointer items-center gap-2 text-[#D1D5E2] transition hover:text-[#C4B5FD]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Resume</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigate('#certificates')}
                  className="inline-flex cursor-pointer items-center gap-2 text-[#D1D5E2] transition hover:text-[#C4B5FD]"
                >
                  <span>Certificates</span>
                </button>
              </div>
              <span className="hidden sm:inline text-[11px] uppercase tracking-[0.18em] text-[#989DAE]">
                Arrows · Enter · Esc
              </span>
            </div>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );

  const isShown = navVisible || menuOpen;

  return (
    <>
      {/* Fixed Top Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[95] h-[2px] origin-left bg-gradient-to-r from-[#8B5CF6] via-[#C4B5FD] to-[#E8EAF0] pointer-events-none"
      />

      {/* Floating Obsidian HUD Command Navbar (hides on scroll down, reveals smoothly on scroll up) */}
      <motion.header
        initial={false}
        animate={{
          y: isShown ? 0 : '-125%',
          opacity: isShown ? 1 : 0,
        }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-[90] isolate px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none"
      >
        <div
          className={cn(
            'relative mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border border-white/15 bg-[#101118]/92 backdrop-blur-xl px-3.5 sm:px-5 h-14 sm:h-[58px] shadow-[0_14px_44px_rgba(0,0,0,0.75),0_0_0_1px_rgba(139,92,246,0.12)] overflow-hidden',
            isShown ? 'pointer-events-auto' : 'pointer-events-none'
          )}
        >
          {/* Subtle violet top rim highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-[#C4B5FD]/50 to-transparent"
          />

          {/* Left: Monogram & Wordmark (steady, no peripheral flicker) */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group relative z-20 flex cursor-pointer items-center gap-2.5 sm:gap-3 text-[#E8EAF0] shrink-0"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#09090D] font-display text-sm font-bold tracking-wider text-[#E8EAF0] transition group-hover:border-[#8B5CF6]/80 group-hover:text-[#C4B5FD]">
              {PROFILE.initials}
              <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#8B5CF6] shadow-[0_0_8px_rgba(139,92,246,0.85)]" />
            </span>
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.2em] text-[#E8EAF0] group-hover:text-[#C4B5FD] transition-colors">
              {PROFILE.name.toUpperCase()}
            </span>
          </a>

          {/* Center: Clickable Section Telemetry Pill & Easy-Click Section Dots */}
          <div className="relative z-20 hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={`Current section ${activeNavItem.label}. Click to open navigation menu.`}
              className="flex cursor-pointer items-center gap-2.5 rounded-full border border-white/[0.12] bg-[#09090D]/85 px-3.5 py-1 transition hover:border-[#8B5CF6]/60"
            >
              <div className="relative h-4 w-[124px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeNavItem.id}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 flex items-center justify-center font-mono text-[11px] uppercase tracking-[0.14em] text-[#C4B5FD] whitespace-nowrap"
                  >
                    {activeNavItem.index} // {activeNavItem.label}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="h-3 w-px bg-white/15" />
              <span className="font-mono text-[11px] tabular-nums text-[#989DAE] w-8 text-right">
                {String(scrollPct).padStart(2, '0')}%
              </span>
            </button>

            <div className="hidden lg:flex items-center" aria-label="Quick section jump">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.href)}
                    aria-label={`Jump to ${item.label}`}
                    title={item.label}
                    className="group/dot cursor-pointer p-1.5 flex items-center justify-center"
                  >
                    <span
                      className={cn(
                        'block h-1.5 rounded-full transition-all duration-300',
                        isActive
                          ? 'w-5 bg-[#8B5CF6] shadow-[0_0_8px_rgba(139,92,246,0.85)]'
                          : 'w-1.5 bg-white/30 group-hover/dot:bg-white/75'
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Status Pulse + Menu Trigger */}
          <div className="relative z-20 flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#B8BCC8]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8B5CF6] opacity-55" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#8B5CF6]" />
              </span>
              <span className="hidden lg:inline">LRS · CSE &apos;27</span>
            </div>

            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="cinematic-nav-drawer"
              aria-label="Open navigation menu"
              className="group relative z-20 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#171923] px-3.5 sm:px-4 py-1.5 sm:py-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#E8EAF0] transition hover:border-[#8B5CF6] hover:bg-[#E8EAF0] hover:text-[#09090D]"
            >
              <span>Menu</span>
              <Menu className="h-3.5 w-3.5 text-[#C4B5FD] transition-all duration-300 group-hover:rotate-90 group-hover:text-[#09090D]" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Portal Drawer to document.body so no canvas or 3D perspective layer can overlap it */}
      {typeof document !== 'undefined' ? createPortal(drawerNode, document.body) : null}
    </>
  );
};

export default Navbar;
