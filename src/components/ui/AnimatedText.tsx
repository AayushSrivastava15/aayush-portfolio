import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface WordSegment {
  text: string;
  className?: string;
}

export interface MaskedWordRevealProps {
  text?: string;
  segments?: WordSegment[];
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  trigger?: 'mount' | 'inView';
  lineBreakAfter?: number[];
}

export const MaskedWordReveal: React.FC<MaskedWordRevealProps> = ({
  text,
  segments,
  className,
  delay = 0,
  stagger = 0.055,
  duration = 0.72,
  trigger = 'inView',
  lineBreakAfter,
}) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  const words = useMemo(() => {
    const out: Array<{ word: string; className?: string }> = [];
    if (segments && segments.length > 0) {
      segments.forEach((seg) => {
        seg.text
          .split(/\s+/)
          .filter(Boolean)
          .forEach((word) => out.push({ word, className: seg.className }));
      });
    } else if (text) {
      text
        .split(/\s+/)
        .filter(Boolean)
        .forEach((word) => out.push({ word }));
    }
    return out;
  }, [text, segments]);

  const shouldAnimate = trigger === 'mount' ? true : isInView;
  const breakSet = useMemo(() => new Set(lineBreakAfter ?? []), [lineBreakAfter]);

  if (prefersReduced) {
    return (
      <span className={className}>
        {words.map((item, i) => (
          <React.Fragment key={`${item.word}-${i}`}>
            <span className={item.className}>{item.word}</span>
            {breakSet.has(i) ? <br /> : i < words.length - 1 ? ' ' : null}
          </React.Fragment>
        ))}
      </span>
    );
  }

  return (
    <span ref={ref} className={cn('inline', className)}>
      {words.map((item, i) => (
        <React.Fragment key={`${item.word}-${i}`}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
            <motion.span
              initial={{ y: '115%', opacity: 0 }}
              animate={shouldAnimate ? { y: '0%', opacity: 1 } : { y: '115%', opacity: 0 }}
              transition={{
                duration,
                delay: delay + i * stagger,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={cn('inline-block will-change-transform', item.className)}
            >
              {item.word}
            </motion.span>
          </span>
          {breakSet.has(i) ? <br /> : i < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </span>
  );
};

export interface BlurWordRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  trigger?: 'mount' | 'inView';
}

export const BlurWordReveal: React.FC<BlurWordRevealProps> = ({
  text,
  className,
  delay = 0,
  stagger = 0.025,
  duration = 0.56,
  trigger = 'inView',
}) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text]);
  const shouldAnimate = trigger === 'mount' ? true : isInView;

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span ref={ref} className={cn('inline', className)}>
      {words.map((word, i) => (
        <React.Fragment key={`${word}-${i}`}>
          <motion.span
            initial={{ opacity: 0, y: 8, filter: 'blur(7px)' }}
            animate={
              shouldAnimate
                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                : { opacity: 0, y: 8, filter: 'blur(7px)' }
            }
            transition={{
              duration,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block will-change-[transform,opacity,filter]"
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </span>
  );
};

const SCRAMBLE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·_';

export interface ScrambleLabelProps {
  text: string;
  className?: string;
  delay?: number;
  durationMs?: number;
  trigger?: 'mount' | 'inView';
}

export const ScrambleLabel: React.FC<ScrambleLabelProps> = ({
  text,
  className,
  delay = 0,
  durationMs = 520,
  trigger = 'inView',
}) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(text);
  const hasRunRef = useRef(false);

  const shouldStart = trigger === 'mount' ? true : isInView;

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(text);
      return;
    }
    if (!shouldStart || hasRunRef.current) return;
    hasRunRef.current = true;

    let rafId = 0;
    let startTs = 0;
    const delayMs = delay * 1000;

    const timer = window.setTimeout(() => {
      const tick = (ts: number) => {
        if (!startTs) startTs = ts;
        const progress = Math.min((ts - startTs) / durationMs, 1);
        const resolvedCount = Math.floor(progress * text.length);

        let next = '';
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          if (ch === ' ' || ch === '·' || ch === '/' || ch === '&' || ch === '-') {
            next += ch;
          } else if (i < resolvedCount) {
            next += ch;
          } else {
            const glyphIdx = Math.floor((ts * 0.05 + i * 7.13) % SCRAMBLE_GLYPHS.length);
            next += SCRAMBLE_GLYPHS[glyphIdx];
          }
        }
        setDisplay(next);

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplay(text);
        }
      };
      rafId = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [shouldStart, text, delay, durationMs, prefersReduced]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      {display}
    </span>
  );
};

export interface CRTGlitchTextProps {
  text: string;
  className?: string;
  strong?: boolean;
  pattern?: 'tear' | 'scan';
}

/**
 * Old-computer-screen multi-pattern horizontal slice + violet/cyan/magenta chromatic glitch text.
 * Fires frequent varied CRT bursts and intensifies cleanly on hover.
 */
export const CRTGlitchText: React.FC<CRTGlitchTextProps> = ({
  text,
  className,
  strong = false,
  pattern = 'tear',
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span
      data-text={text}
      className={cn(
        'crt-glitch',
        pattern === 'scan' && 'crt-glitch-scan',
        strong && 'crt-glitch-strong',
        className
      )}
    >
      {text}
    </span>
  );
};

export interface RoleTickerProps {
  roles: string[];
  className?: string;
  intervalMs?: number;
}

/**
 * Smooth editorial role cycler with monospace prefix.
 */
export const RoleTicker: React.FC<RoleTickerProps> = ({
  roles,
  className,
  intervalMs = 3200,
}) => {
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced || roles.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [roles.length, intervalMs, prefersReduced]);

  if (prefersReduced) {
    return (
      <span className={cn('font-mono text-xs sm:text-[13px] text-[#A78BFA]', className)}>
        {roles.join(' · ')}
      </span>
    );
  }

  return (
    <span className={cn('inline-flex flex-wrap items-center gap-2 font-mono text-xs sm:text-[13px]', className)}>
      <span className="text-[#929292] select-none">&gt; ROLE //</span>
      <span className="relative inline-block overflow-hidden align-bottom h-[1.35em] min-w-[185px] sm:min-w-[240px]">
        <AnimatePresence mode="wait">
          <motion.span
            key={roles[index]}
            initial={{ y: '100%', opacity: 0, filter: 'blur(4px)' }}
            animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
            exit={{ y: '-100%', opacity: 0, filter: 'blur(4px)' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-0 whitespace-nowrap text-[#A78BFA]"
          >
            {roles[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
};
