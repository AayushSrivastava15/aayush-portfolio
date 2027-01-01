import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '@/data/portfolio';
import { detectPerformanceProfile } from '@/lib/devicePerformance';

interface BootStep {
  at: number;
  label: string;
  doneTag: string;
}

const BOOT_STEPS: BootStep[] = [
  { at: 0, label: 'Mounting runtime environment', doneTag: 'OK' },
  { at: 26, label: 'Compiling WebGL particle shaders', doneTag: 'OK' },
  { at: 54, label: 'Loading verified GitHub builds (10)', doneTag: 'OK' },
  { at: 82, label: 'Hydrating kinetic typography & motion', doneTag: 'OK' },
  { at: 100, label: 'Session ready', doneTag: '100%' },
];

export const DeveloperPreloader: React.FC = () => {
  const [shouldRender, setShouldRender] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !detectPerformanceProfile().skipPreloader;
  });
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  const dismissedRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    setProgress(100);
    setIsExiting(true);
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
  }, []);

  useEffect(() => {
    if (!shouldRender) return;

    const profile = detectPerformanceProfile();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let fontsReady = false;
    let rafId = 0;
    const startedAt = performance.now();
    const minDurationMs = profile.isLowSpec ? 900 : 1350;
    const maxHoldMs = profile.isLowSpec ? 1350 : 1900;

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          fontsReady = true;
        })
        .catch(() => {
          fontsReady = true;
        });
    } else {
      fontsReady = true;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const tick = (ts: number) => {
      if (dismissedRef.current) return;

      const elapsed = ts - startedAt;
      const raw = Math.min(elapsed / minDurationMs, 1);
      // Smooth non-linear eased progression that pauses gently around 94% if fonts are still resolving
      const eased = 1 - Math.pow(1 - raw, 2.35);
      let next = eased * 100;

      if (raw >= 1 && !fontsReady && elapsed < maxHoldMs) {
        next = 94 + Math.min((elapsed - minDurationMs) / 550, 1) * 5;
      }

      const rounded = Math.min(100, Math.round(next));
      setProgress((prev) => (rounded > prev ? rounded : prev));

      if (rounded >= 100 || elapsed >= maxHoldMs) {
        setProgress(100);
        exitTimerRef.current = window.setTimeout(() => {
          dismiss();
        }, 140);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow || '';
    };
  }, [shouldRender, dismiss]);

  if (typeof document === 'undefined' || !shouldRender) {
    return null;
  }

  const activeStepIndex = BOOT_STEPS.reduce(
    (acc, step, idx) => (progress >= step.at ? idx : acc),
    0
  );

  const preloaderNode = (
    <AnimatePresence onExitComplete={() => setShouldRender(false)}>
      {!isExiting && (
        <motion.div
          key="developer-boot-preloader"
          role="status"
          aria-live="polite"
          aria-label={`Loading portfolio, ${progress} percent complete`}
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.58, ease: [0.76, 0, 0.24, 1] }}
          className={`fixed inset-0 z-[120] isolate flex flex-col justify-between bg-[#09090D] text-[#E8EAF0] px-5 sm:px-8 md:px-12 py-6 sm:py-8 overflow-hidden ${
            isExiting ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
        >
          {/* Obsidian atmosphere layers */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 obsidian-grain opacity-25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 crt-scanlines opacity-25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[380px] w-[min(920px,95vw)] rounded-full blur-3xl opacity-45"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(139,92,246,0.22) 0%, rgba(139,92,246,0.05) 55%, rgba(9,9,13,0) 78%)',
            }}
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/[0.12] pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#101118] font-display text-sm font-bold tracking-wider text-[#E8EAF0]">
                {PROFILE.initials}
              </span>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#989DAE]">
                <span className="text-[#E8EAF0]">{PROFILE.name}</span>{' '}
                <span className="hidden sm:inline text-[#C4B5FD]">// System Init</span>
              </p>
            </div>

            <button
              type="button"
              onClick={dismiss}
              className="cursor-pointer rounded-full border border-white/15 bg-[#101118] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#B8BCC8] transition hover:border-[#8B5CF6]/70 hover:text-[#E8EAF0]"
            >
              Skip [Esc]
            </button>
          </div>

          {/* Center Developer Terminal Boot Log */}
          <div className="relative z-10 mx-auto w-full max-w-2xl rounded-2xl border border-white/15 bg-[#101118]/90 backdrop-blur-md p-5 sm:p-7 shadow-[0_28px_80px_rgba(0,0,0,0.75)]">
            <div className="flex items-center justify-between border-b border-white/[0.12] pb-3 mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#989DAE]">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" />
                <span className="ml-2">portfolio-boot.sh</span>
              </div>
              <span className="text-[#C4B5FD]">{progress >= 100 ? 'READY' : 'EXECUTING'}</span>
            </div>

            <ul className="space-y-2.5 font-mono text-xs sm:text-[13px]">
              {BOOT_STEPS.map((step, idx) => {
                const isUnlocked = progress >= step.at;
                const isDone = progress >= step.at && (idx < activeStepIndex || progress >= 100);
                const isCurrent = idx === activeStepIndex && progress < 100;

                return (
                  <motion.li
                    key={step.label}
                    initial={{ opacity: 0.35, x: -6 }}
                    animate={{
                      opacity: isUnlocked ? 1 : 0.42,
                      x: isUnlocked ? 0 : -6,
                    }}
                    transition={{ duration: 0.25 }}
                    className="flex items-center justify-between gap-4"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span className={isDone ? 'text-[#C4B5FD]' : 'text-[#989DAE]'}>
                        {isDone ? '✓' : '›'}
                      </span>
                      <span className="truncate text-[#E8EAF0]">
                        {step.label}
                        {isCurrent && <span className="terminal-cursor" aria-hidden="true" />}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 text-[11px] uppercase tracking-[0.14em] ${
                        isDone
                          ? 'text-[#C4B5FD]'
                          : isCurrent
                            ? 'text-[#E8EAF0]'
                            : 'text-[#989DAE]'
                      }`}
                    >
                      {isDone ? step.doneTag : isCurrent ? '...' : 'WAIT'}
                    </span>
                  </motion.li>
                );
              })}
            </ul>
          </div>

          {/* Bottom Oversized Progress Readout & Hairline Beam */}
          <div className="relative z-10 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C4B5FD]">
                  {progress >= 100 ? 'Launch sequence complete' : 'Booting modules...'}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#989DAE]">
                  React 18 · TypeScript · WebGL · Framer Motion
                </p>
              </div>

              <div className="font-display font-bold leading-[0.82] tracking-[-0.03em] text-[clamp(4.2rem,13vw,9.5rem)] tabular-nums text-[#E8EAF0] self-end">
                {String(progress).padStart(2, '0')}
                <span className="editorial-sheen text-[0.5em] align-top ml-1">%</span>
              </div>
            </div>

            {/* Razor-thin violet-white progress bar (GPU-composited transform) */}
            <div className="relative h-[2px] w-full overflow-hidden bg-white/[0.12]">
              <motion.div
                style={{ transform: `scaleX(${progress / 100})` }}
                className="absolute inset-0 w-full origin-left bg-gradient-to-r from-[#8B5CF6] via-[#C4B5FD] to-[#E8EAF0] shadow-[0_0_14px_rgba(139,92,246,0.75)] will-change-transform"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(preloaderNode, document.body);
};

export default DeveloperPreloader;
