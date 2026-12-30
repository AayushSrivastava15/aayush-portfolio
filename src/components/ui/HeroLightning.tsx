import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { detectPerformanceProfile } from '@/lib/devicePerformance';

export interface HeroLightningProps {
  onStrike?: (strength: 'major' | 'minor') => void;
  className?: string;
}

interface Segment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  width: number;
  depth: number;
}

interface BoltInstance {
  segments: Segment[];
  originX: number;
  originY: number;
  startedAt: number;
  duration: number;
  strength: 'major' | 'minor';
}

function buildFractalBolt(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  displace: number,
  width: number,
  depth: number,
  maxDepth: number,
  out: Segment[]
) {
  if (displace < 4.5 || depth > maxDepth) {
    out.push({ x1, y1, x2, y2, width, depth });
    return;
  }

  const midX = (x1 + x2) * 0.5 + (Math.random() - 0.5) * displace;
  const midY = (y1 + y2) * 0.5 + (Math.random() - 0.5) * displace * 0.42;

  buildFractalBolt(x1, y1, midX, midY, displace * 0.54, width, depth + 1, maxDepth, out);
  buildFractalBolt(midX, midY, x2, y2, displace * 0.54, width, depth + 1, maxDepth, out);

  // Organic secondary forks branching downward & outward
  if (depth < Math.min(4, maxDepth) && Math.random() < (depth === 0 ? 0.85 : 0.42)) {
    const angle = Math.atan2(y2 - y1, x2 - x1) + (Math.random() > 0.5 ? 1 : -1) * (0.35 + Math.random() * 0.5);
    const branchLen = Math.hypot(x2 - x1, y2 - y1) * (0.38 + Math.random() * 0.34);
    const bx = midX + Math.cos(angle) * branchLen;
    const by = midY + Math.sin(angle) * branchLen;
    buildFractalBolt(
      midX,
      midY,
      bx,
      by,
      displace * 0.44,
      Math.max(width * 0.52, 0.7),
      depth + 2,
      maxDepth,
      out
    );
  }
}

function createBolt(
  width: number,
  height: number,
  startedAt: number,
  strength: 'major' | 'minor',
  maxDepth: number
): BoltInstance {
  const segments: Segment[] = [];
  // Bias origin naturally behind the right Particle Agent and upper-center storm sky
  const originX =
    strength === 'major'
      ? width * (0.44 + Math.random() * 0.46)
      : width * (0.28 + Math.random() * 0.64);
  const originY = -height * 0.04;
  const endX = originX + (Math.random() - 0.5) * width * 0.28;
  const endY = strength === 'major' ? height * (0.68 + Math.random() * 0.26) : height * (0.4 + Math.random() * 0.24);
  const displace = strength === 'major' ? Math.min(width, 1400) * 0.13 : Math.min(width, 1400) * 0.085;
  const trunkWidth = strength === 'major' ? 2.4 : 1.5;

  buildFractalBolt(originX, originY, endX, endY, displace, trunkWidth, 0, maxDepth, segments);

  return {
    segments,
    originX,
    originY,
    startedAt,
    duration: strength === 'major' ? 490 : 320,
    strength,
  };
}

/**
 * Multi-flicker lightning envelope: sharp primary strike -> dip -> secondary re-strike -> smooth decay.
 */
function strikeEnvelope(t: number): number {
  if (t <= 0 || t >= 1) return 0;
  if (t < 0.08) return t / 0.08;
  if (t < 0.2) return 1.0 - ((t - 0.08) / 0.12) * 0.72;
  if (t < 0.3) return 0.28 + ((t - 0.2) / 0.1) * 0.66;
  return 0.94 * Math.pow(1 - (t - 0.3) / 0.7, 2.35);
}

export const HeroLightning: React.FC<HeroLightningProps> = ({ onStrike, className }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onStrikeRef = useRef(onStrike);

  useEffect(() => {
    onStrikeRef.current = onStrike;
  }, [onStrike]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || typeof window === 'undefined') return;

    const profile = detectPerformanceProfile();
    if (profile.isReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dprCap = profile.isLowSpec ? 1 : 1.5;
    const frameIntervalMs = 1000 / profile.targetFps;
    const maxBoltDepth = profile.isLowSpec ? 4 : 6;
    const enableMinorBolts = !profile.isLowSpec && !profile.isLowNetwork;

    let dpr = Math.min(window.devicePixelRatio || 1, dprCap);
    let cssW = 0;
    let cssH = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      cssW = rect.width;
      cssH = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, dprCap);
      canvas.width = Math.floor(cssW * dpr);
      canvas.height = Math.floor(cssH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(container);

    const bolts: BoltInstance[] = [];
    const now0 = performance.now();
    // Introductory major strike ~650ms after mount so visitors feel the storm immediately
    let nextMajorAt = now0 + 650;
    let nextMinorAt = now0 + 1850;
    let lastDrawAt = 0;
    let canvasDirty = false;
    let rafId = 0;
    let isVisible = true;

    const renderBolt = (bolt: BoltInstance, alpha: number) => {
      if (alpha <= 0.01) return;

      // 1. Sheet-lightning ambient radial bloom illuminating dark storm sky from origin
      const bloomRadius = Math.max(cssW, cssH) * (bolt.strength === 'major' ? 0.62 : 0.42);
      const skyGrad = ctx.createRadialGradient(
        bolt.originX,
        Math.max(0, cssH * 0.08),
        10,
        bolt.originX,
        cssH * 0.28,
        bloomRadius
      );
      const skyStrength = (bolt.strength === 'major' ? 0.24 : 0.13) * alpha;
      skyGrad.addColorStop(0, `rgba(196, 181, 253, ${skyStrength})`);
      skyGrad.addColorStop(0.35, `rgba(139, 92, 246, ${skyStrength * 0.72})`);
      skyGrad.addColorStop(0.7, `rgba(76, 29, 149, ${skyStrength * 0.25})`);
      skyGrad.addColorStop(1, 'rgba(5, 5, 5, 0)');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, cssW, cssH);

      // Subtle atmospheric global sheen during major peak
      if (bolt.strength === 'major' && alpha > 0.35) {
        ctx.fillStyle = `rgba(139, 92, 246, ${(alpha - 0.35) * 0.07})`;
        ctx.fillRect(0, 0, cssW, cssH);
      }

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // 2. Broad outer electric-violet bloom pass
      for (let i = 0; i < bolt.segments.length; i++) {
        const s = bolt.segments[i];
        ctx.beginPath();
        ctx.moveTo(s.x1, s.y1);
        ctx.lineTo(s.x2, s.y2);
        ctx.strokeStyle = `rgba(139, 92, 246, ${alpha * (s.depth < 3 ? 0.34 : 0.2)})`;
        ctx.lineWidth = s.width * 7.5;
        ctx.stroke();
      }

      // 3. Tight lavender plasma glow pass
      for (let i = 0; i < bolt.segments.length; i++) {
        const s = bolt.segments[i];
        ctx.beginPath();
        ctx.moveTo(s.x1, s.y1);
        ctx.lineTo(s.x2, s.y2);
        ctx.strokeStyle = `rgba(196, 181, 253, ${alpha * (s.depth < 3 ? 0.72 : 0.48)})`;
        ctx.lineWidth = s.width * 2.6;
        ctx.stroke();
      }

      // 4. Incandescent white lightning core pass
      for (let i = 0; i < bolt.segments.length; i++) {
        const s = bolt.segments[i];
        ctx.beginPath();
        ctx.moveTo(s.x1, s.y1);
        ctx.lineTo(s.x2, s.y2);
        ctx.strokeStyle = `rgba(245, 245, 255, ${alpha * (s.depth < 3 ? 0.96 : 0.68)})`;
        ctx.lineWidth = Math.max(s.width * 0.88, 0.55);
        ctx.stroke();
      }
    };

    const loop = (ts: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      // Trigger major strikes organically every 2.0–4.4s
      if (cssW > 0 && cssH > 0 && ts >= nextMajorAt) {
        bolts.push(createBolt(cssW, cssH, ts, 'major', maxBoltDepth));
        onStrikeRef.current?.('major');
        nextMajorAt = ts + 2000 + Math.random() * 2400;
      }

      // Trigger minor distant sheet forks between major strikes (skipped on low-spec/low-network)
      if (enableMinorBolts && cssW > 0 && cssH > 0 && ts >= nextMinorAt) {
        bolts.push(createBolt(cssW, cssH, ts, 'minor', maxBoltDepth));
        onStrikeRef.current?.('minor');
        nextMinorAt = ts + 1600 + Math.random() * 2200;
      }

      // Skip canvas redraws completely while idle (ambient glow runs on GPU via CSS)
      if (bolts.length === 0) {
        if (canvasDirty) {
          ctx.clearRect(0, 0, cssW, cssH);
          canvasDirty = false;
        }
        rafId = requestAnimationFrame(loop);
        return;
      }

      if (ts - lastDrawAt < frameIntervalMs) {
        rafId = requestAnimationFrame(loop);
        return;
      }
      lastDrawAt = ts;

      ctx.clearRect(0, 0, cssW, cssH);

      for (let i = bolts.length - 1; i >= 0; i--) {
        const bolt = bolts[i];
        const t = (ts - bolt.startedAt) / bolt.duration;
        if (t >= 1) {
          bolts.splice(i, 1);
          continue;
        }
        renderBolt(bolt, strikeEnvelope(t));
      }

      canvasDirty = true;
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const visible = entries.some((entry) => entry.isIntersecting);
              isVisible = visible;
              if (visible && !rafId) {
                rafId = requestAnimationFrame(loop);
              }
            },
            { threshold: 0.01 }
          )
        : null;
    io?.observe(container);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro?.disconnect();
      io?.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
    >
      {/* Static storm canopy ambient wash (also serves as reduced-motion backdrop) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 48% at 72% 14%, rgba(139,92,246,0.16) 0%, rgba(76,29,149,0.06) 44%, rgba(5,5,5,0) 76%)',
        }}
      />
      {/* Compositor-only breathing intra-cloud glow moved off the 2D canvas loop */}
      <div
        className="storm-ambient-glow absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 46% at 70% 18%, rgba(139,92,246,0.12) 0%, rgba(76,29,149,0.045) 52%, rgba(5,5,5,0) 80%)',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
      {/* Soft obsidian edge fade into next section */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent" />
    </div>
  );
};

export default HeroLightning;
