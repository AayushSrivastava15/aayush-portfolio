import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { detectPerformanceProfile } from '@/lib/devicePerformance';

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface HoverRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], label, summary, [tabindex]:not([tabindex="-1"])';

const TEXT_INPUT_SELECTOR = 'input, textarea, select, [contenteditable="true"]';

const SAND_PALETTE = [
  'rgba(196, 181, 253,', // #C4B5FD lavender
  'rgba(139, 92, 246,',  // #8B5CF6 violet
  'rgba(232, 234, 240,', // #E8EAF0 soft white
];

export const ParticleCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const fineMq = window.matchMedia('(pointer: fine)');
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setEnabled(fineMq.matches && !reducedMq.matches);
    };
    update();

    fineMq.addEventListener('change', update);
    reducedMq.addEventListener('change', update);
    return () => {
      fineMq.removeEventListener('change', update);
      reducedMq.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined' || typeof document === 'undefined') return;

    const profile = detectPerformanceProfile();
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d') ?? null;

    document.documentElement.classList.add('has-custom-cursor');

    const dpr = profile.isLowSpec ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      if (!canvas || !ctx) return;
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const target = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let visible = false;
    let ringReady = false;
    let isHoveringInteractive = false;
    let isOverTextInput = false;
    let isPressed = false;
    let lastInteractiveEl: Element | null = null;
    let lastSpawnAt = 0;

    const particles: TrailParticle[] = [];
    const ripples: HoverRipple[] = [];
    const maxParticles = profile.isLowSpec ? 28 : 56;

    let rafId = 0;
    let lastTs = 0;

    const spawnParticle = (
      x: number,
      y: number,
      vx: number,
      vy: number,
      size: number,
      maxLife: number
    ) => {
      if (particles.length >= maxParticles) {
        particles.shift();
      }
      particles.push({
        x,
        y,
        vx,
        vy,
        life: 0,
        maxLife,
        size,
        color: SAND_PALETTE[Math.floor(Math.random() * SAND_PALETTE.length)],
      });
    };

    const spawnRipple = (x: number, y: number, maxRadius = 26, alpha = 0.55) => {
      ripples.push({ x, y, radius: 6, maxRadius, alpha });
      if (ripples.length > 6) ripples.shift();
    };

    const ensureLoop = () => {
      if (!rafId) {
        lastTs = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    };

    const loop = (ts: number) => {
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;

      const follow = 1 - Math.exp(-dt * 16.5);
      ring.x += (target.x - ring.x) * follow;
      ring.y += (target.y - ring.y) * follow;

      const dotEl = dotRef.current;
      const ringEl = ringRef.current;
      const showCursor = visible && !isOverTextInput;

      if (dotEl) {
        dotEl.style.opacity = showCursor ? '1' : '0';
        dotEl.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%) scale(${
          isPressed ? 0.72 : isHoveringInteractive ? 1.15 : 1
        })`;
      }

      if (ringEl) {
        const ringSize = isHoveringInteractive ? 36 : 26;
        const scale = isPressed ? 0.84 : 1;
        ringEl.style.opacity = showCursor ? (isHoveringInteractive ? '0.95' : '0.68') : '0';
        ringEl.style.width = `${ringSize}px`;
        ringEl.style.height = `${ringSize}px`;
        ringEl.style.borderColor = isHoveringInteractive
          ? 'rgba(196, 181, 253, 0.72)'
          : 'rgba(196, 181, 253, 0.38)';
        ringEl.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      // Render fine sand trail, hover ripples & click bursts
      if (ctx && canvas) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        for (let i = ripples.length - 1; i >= 0; i--) {
          const r = ripples[i];
          r.radius += (r.maxRadius - r.radius) * (1 - Math.exp(-dt * 9.5)) + dt * 12;
          r.alpha *= Math.exp(-dt * 5.2);
          if (r.alpha < 0.02 || r.radius >= r.maxRadius + 2) {
            ripples.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(196, 181, 253, ${r.alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.life += dt;
          if (p.life >= p.maxLife) {
            particles.splice(i, 1);
            continue;
          }
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vx *= Math.exp(-dt * 3.8);
          p.vy *= Math.exp(-dt * 3.8);

          const progress = p.life / p.maxLife;
          const alpha = (1 - progress) * (1 - progress) * 0.78;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (1 - progress * 0.35), 0, Math.PI * 2);
          ctx.fillStyle = `${p.color} ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      const settled = Math.hypot(target.x - ring.x, target.y - ring.y) < 0.15;
      if (particles.length === 0 && ripples.length === 0 && settled) {
        rafId = 0;
        return;
      }

      rafId = requestAnimationFrame(loop);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const prevX = target.x;
      const prevY = target.y;
      target.x = e.clientX;
      target.y = e.clientY;
      visible = true;

      if (!ringReady) {
        ring.x = target.x;
        ring.y = target.y;
        ringReady = true;
      }

      const el = e.target as Element | null;
      isOverTextInput = Boolean(el?.closest(TEXT_INPUT_SELECTOR));
      const interactiveEl = el?.closest(INTERACTIVE_SELECTOR) ?? null;
      isHoveringInteractive = Boolean(interactiveEl) && !isOverTextInput;

      // Subtle ripple when entering a new interactive element
      if (interactiveEl && interactiveEl !== lastInteractiveEl && !isOverTextInput) {
        spawnRipple(e.clientX, e.clientY, 26, 0.48);
      }
      lastInteractiveEl = interactiveEl;

      // Fine luminous sand trail speckles
      const now = performance.now();
      const speed = Math.hypot(target.x - prevX, target.y - prevY);
      if (!isOverTextInput && speed > 2.2 && now - lastSpawnAt > (profile.isLowSpec ? 34 : 20)) {
        lastSpawnAt = now;
        const count = speed > 18 && !profile.isLowSpec ? 2 : 1;
        for (let i = 0; i < count; i++) {
          spawnParticle(
            target.x + (Math.random() - 0.5) * 4,
            target.y + (Math.random() - 0.5) * 4,
            (Math.random() - 0.5) * 28 - (target.x - prevX) * 0.45,
            (Math.random() - 0.5) * 28 - (target.y - prevY) * 0.45,
            0.9 + Math.random() * 1.15,
            0.34 + Math.random() * 0.28
          );
        }
      }

      ensureLoop();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      isPressed = true;
      target.x = e.clientX;
      target.y = e.clientY;
      visible = true;

      if (!isOverTextInput) {
        spawnRipple(e.clientX, e.clientY, 30, 0.52);
        const burstCount = profile.isLowSpec ? 8 : 12;
        for (let i = 0; i < burstCount; i++) {
          const angle = (Math.PI * 2 * i) / burstCount + (Math.random() - 0.5) * 0.4;
          const speed = 38 + Math.random() * 68;
          spawnParticle(
            e.clientX,
            e.clientY,
            Math.cos(angle) * speed,
            Math.sin(angle) * speed,
            1.0 + Math.random() * 1.15,
            0.42 + Math.random() * 0.28
          );
        }
      }
      ensureLoop();
    };

    const handlePointerUp = () => {
      isPressed = false;
      ensureLoop();
    };

    const handleMouseLeave = () => {
      visible = false;
      lastInteractiveEl = null;
      isHoveringInteractive = false;
      ensureLoop();
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[129] h-full w-full"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[130] h-[26px] w-[26px] rounded-full border border-[#C4B5FD]/40 opacity-0 transition-[width,height,border-color] duration-200 ease-out will-change-transform"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[130] h-[5px] w-[5px] rounded-full bg-[#E8EAF0] opacity-0 shadow-[0_0_10px_rgba(139,92,246,0.9),0_0_4px_rgba(196,181,253,0.95)] will-change-transform"
      />
    </>,
    document.body
  );
};

export default ParticleCursor;
