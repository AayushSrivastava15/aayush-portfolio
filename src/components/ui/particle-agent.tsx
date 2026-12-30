import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { detectPerformanceProfile, isSoftwareWebGL } from '@/lib/devicePerformance';

export type ParticleAgentState =
  | 'idle'
  | 'listening'
  | 'thinking'
  | 'research'
  | 'review'
  | 'analyse'
  | 'voice'
  | 'reading'
  | 'halo'
  | 'speaking'
  | 'error'
  | 'asleep'
  | 'streaming';

export interface ParticleAgentProps {
  state?: ParticleAgentState;
  className?: string;
  interactive?: boolean;
  particleCount?: number;
  lightningStrikeKey?: number;
}

interface StateConfig {
  trackCursor: number;
  headTiltX: number;
  scanIntensity: number;
  scanSpeed: number;
  cranialGlow: number;
  rippleAmp: number;
  voiceAmp: number;
  haloLift: number;
  streamSpeed: number;
  dimFactor: number;
  colorShift: number; // 0 = crisp white/violet, 1 = deep violet, 2 = muted sleep, 3 = subtle amber/rose pulse on error
  jitter: number;
}

const STATE_CONFIGS: Record<ParticleAgentState, StateConfig> = {
  idle: {
    trackCursor: 1.0,
    headTiltX: 0.0,
    scanIntensity: 0.08,
    scanSpeed: 0.65,
    cranialGlow: 0.18,
    rippleAmp: 0.012,
    voiceAmp: 0.0,
    haloLift: 0.15,
    streamSpeed: 0.0,
    dimFactor: 1.0,
    colorShift: 0.0,
    jitter: 0.008,
  },
  listening: {
    trackCursor: 0.72,
    headTiltX: -0.04,
    scanIntensity: 0.18,
    scanSpeed: 1.1,
    cranialGlow: 0.35,
    rippleAmp: 0.045,
    voiceAmp: 0.08,
    haloLift: 0.32,
    streamSpeed: 0.05,
    dimFactor: 1.06,
    colorShift: 0.32,
    jitter: 0.01,
  },
  thinking: {
    trackCursor: 0.14,
    headTiltX: 0.05,
    scanIntensity: 0.25,
    scanSpeed: 1.4,
    cranialGlow: 0.72,
    rippleAmp: 0.025,
    voiceAmp: 0.0,
    haloLift: 0.55,
    streamSpeed: 0.18,
    dimFactor: 1.08,
    colorShift: 0.65,
    jitter: 0.014,
  },
  research: {
    trackCursor: 0.22,
    headTiltX: 0.02,
    scanIntensity: 0.92,
    scanSpeed: 1.85,
    cranialGlow: 0.54,
    rippleAmp: 0.02,
    voiceAmp: 0.0,
    haloLift: 0.78,
    streamSpeed: 0.12,
    dimFactor: 1.12,
    colorShift: 0.58,
    jitter: 0.01,
  },
  review: {
    trackCursor: 0.28,
    headTiltX: 0.07,
    scanIntensity: 0.65,
    scanSpeed: 1.25,
    cranialGlow: 0.42,
    rippleAmp: 0.016,
    voiceAmp: 0.0,
    haloLift: 0.42,
    streamSpeed: 0.05,
    dimFactor: 1.05,
    colorShift: 0.45,
    jitter: 0.009,
  },
  analyse: {
    trackCursor: 0.12,
    headTiltX: 0.04,
    scanIntensity: 0.85,
    scanSpeed: 2.1,
    cranialGlow: 0.62,
    rippleAmp: 0.032,
    voiceAmp: 0.0,
    haloLift: 0.64,
    streamSpeed: 0.24,
    dimFactor: 1.1,
    colorShift: 0.78,
    jitter: 0.016,
  },
  voice: {
    trackCursor: 0.55,
    headTiltX: -0.02,
    scanIntensity: 0.16,
    scanSpeed: 1.2,
    cranialGlow: 0.34,
    rippleAmp: 0.038,
    voiceAmp: 0.85,
    haloLift: 0.4,
    streamSpeed: 0.08,
    dimFactor: 1.08,
    colorShift: 0.35,
    jitter: 0.012,
  },
  reading: {
    trackCursor: 0.15,
    headTiltX: 0.14,
    scanIntensity: 0.74,
    scanSpeed: 0.95,
    cranialGlow: 0.38,
    rippleAmp: 0.012,
    voiceAmp: 0.0,
    haloLift: 0.35,
    streamSpeed: 0.02,
    dimFactor: 1.02,
    colorShift: 0.28,
    jitter: 0.007,
  },
  halo: {
    trackCursor: 0.35,
    headTiltX: -0.03,
    scanIntensity: 0.15,
    scanSpeed: 0.9,
    cranialGlow: 0.58,
    rippleAmp: 0.02,
    voiceAmp: 0.0,
    haloLift: 1.0,
    streamSpeed: 0.1,
    dimFactor: 1.14,
    colorShift: 0.7,
    jitter: 0.008,
  },
  speaking: {
    trackCursor: 0.65,
    headTiltX: -0.01,
    scanIntensity: 0.18,
    scanSpeed: 1.35,
    cranialGlow: 0.32,
    rippleAmp: 0.035,
    voiceAmp: 1.0,
    haloLift: 0.42,
    streamSpeed: 0.14,
    dimFactor: 1.1,
    colorShift: 0.26,
    jitter: 0.014,
  },
  error: {
    trackCursor: 0.05,
    headTiltX: 0.06,
    scanIntensity: 0.45,
    scanSpeed: 3.4,
    cranialGlow: 0.75,
    rippleAmp: 0.06,
    voiceAmp: 0.0,
    haloLift: 0.1,
    streamSpeed: 0.0,
    dimFactor: 0.95,
    colorShift: 1.0,
    jitter: 0.042,
  },
  asleep: {
    trackCursor: 0.0,
    headTiltX: 0.22,
    scanIntensity: 0.0,
    scanSpeed: 0.2,
    cranialGlow: 0.06,
    rippleAmp: 0.006,
    voiceAmp: 0.0,
    haloLift: 0.0,
    streamSpeed: 0.0,
    dimFactor: 0.42,
    colorShift: 0.18,
    jitter: 0.003,
  },
  streaming: {
    trackCursor: 0.32,
    headTiltX: -0.02,
    scanIntensity: 0.42,
    scanSpeed: 1.9,
    cranialGlow: 0.48,
    rippleAmp: 0.028,
    voiceAmp: 0.15,
    haloLift: 0.62,
    streamSpeed: 1.0,
    dimFactor: 1.1,
    colorShift: 0.62,
    jitter: 0.016,
  },
};

const VERTEX_SHADER = `
  precision highp float;

  attribute vec3 aPosition;
  attribute float aSeed;
  attribute float aRole; // 0.0 = bust, 1.0 = halo, 2.0 = aura/stream
  attribute float aSize;

  uniform float uTime;
  uniform float uDpr;
  uniform float uAspect;
  uniform vec2 uRot;
  uniform float uScanIntensity;
  uniform float uScanSpeed;
  uniform float uCranialGlow;
  uniform float uRippleAmp;
  uniform float uVoiceAmp;
  uniform float uHaloLift;
  uniform float uStreamSpeed;
  uniform float uJitter;
  uniform float uGlitch;
  uniform float uGlitchSeed;
  uniform float uGlitchPattern;
  uniform vec2 uCursorNdc;
  uniform float uScatter;

  varying float vDepth;
  varying float vRole;
  varying float vHighlight;
  varying float vSeed;
  varying float vGlitchSlice;
  varying float vScatter;

  float hash11(float n) {
    return fract(sin(n) * 43758.5453123);
  }

  mat2 rot2(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  void main() {
    vec3 p = aPosition;

    // Gentle organic breathing
    float breath = sin(uTime * 1.15 + aSeed * 6.2831) * 0.008;
    p.y += breath * (aRole < 0.5 ? 1.0 : 0.4);

    float highlight = 0.0;

    // Cranial wave for thinking / analyse / halo
    float cranialMask = smoothstep(0.18, 0.56, p.y);
    float cranialWave = sin(p.x * 8.0 + uTime * 2.8 + aSeed * 4.0) * 0.5 + 0.5;
    highlight += cranialMask * cranialWave * uCranialGlow;

    // Subtle concentric listening / breathing ripple
    float dist = length(p.xy - vec2(0.0, 0.16));
    float ripple = sin(dist * 15.0 - uTime * 3.4) * uRippleAmp;
    p += normalize(p + vec3(0.0001)) * ripple * (aRole < 1.5 ? 1.0 : 0.5);

    // Speaking / voice lower-face harmonic vibration
    if (uVoiceAmp > 0.001 && aRole < 0.5) {
      float mouthMask = exp(-pow((p.y - 0.12) * 8.5, 2.0)) * smoothstep(-0.08, 0.24, p.z);
      float speechWave = sin(uTime * 18.0 + p.x * 16.0 + aSeed * 12.0);
      p.z += mouthMask * speechWave * 0.022 * uVoiceAmp;
      p.x += mouthMask * speechWave * 0.008 * uVoiceAmp;
      highlight += mouthMask * abs(speechWave) * 0.9 * uVoiceAmp;
    }

    // Horizontal scanner plane for research / review / analyse / reading
    float scanY = sin(uTime * uScanSpeed) * 0.68 + 0.04;
    float scanBand = exp(-pow((p.y - scanY) * 10.5, 2.0));
    highlight += scanBand * uScanIntensity * 1.15;

    // Overhead halo ring elevation & orbit
    if (aRole > 0.5 && aRole < 1.5) {
      float angle = uTime * (0.42 + uHaloLift * 0.55) + aSeed * 6.28318;
      float r = length(p.xz) * (0.86 + 0.14 * sin(uTime * 1.4 + aSeed * 5.0));
      p.x = cos(angle) * r;
      p.z = sin(angle) * r;
      p.y += uHaloLift * 0.16;
      highlight += 0.35 + uHaloLift * 0.55;
    }

    // Ambient / streaming vertical flow particles
    if (aRole > 1.5) {
      float flow = fract(aSeed + uTime * (0.04 + uStreamSpeed * 0.28));
      p.y = -0.82 + flow * 1.72;
      float swirl = uTime * (0.28 + uStreamSpeed * 0.6) + aSeed * 12.566;
      float radius = 0.68 + sin(flow * 3.14159) * 0.24 + (aSeed - 0.5) * 0.18;
      p.x = cos(swirl) * radius;
      p.z = sin(swirl) * radius;
      highlight += uStreamSpeed * 0.65 * sin(flow * 3.14159);
    }

    // Micro jitter (heightened subtly in error/thinking states)
    p.x += sin(uTime * 9.0 + aSeed * 54.1) * uJitter;
    p.y += cos(uTime * 8.3 + aSeed * 41.7) * uJitter;

    // Multi-pattern GPU-native CRT glitch engine
    float glitchSlice = 0.0;
    if (uGlitch > 0.001) {
      if (uGlitchPattern < 0.5) {
        // Pattern 0: Horizontal Tracking Band Tear (15 sharp CRT slices)
        float band = floor((p.y + 1.0) * 15.0);
        float bandRnd = hash11(band * 17.31 + uGlitchSeed * 91.7);
        if (bandRnd > 0.44) {
          float tearDir = bandRnd > 0.72 ? 1.0 : -1.0;
          float tearMag = (0.055 + (bandRnd - 0.44) * 0.34) * uGlitch;
          p.x += tearDir * tearMag;
          p.z += tearDir * tearMag * 0.28;
          glitchSlice = (bandRnd - 0.40) * 2.1 * uGlitch;
        }
        p.x += sin(p.y * 110.0 + uGlitchSeed * 45.0) * 0.012 * uGlitch;
      } else if (uGlitchPattern < 1.5) {
        // Pattern 1: Vertical Sync Roll + Double-Image Ghost Split
        float splitSign = mod(floor(aSeed * 20.0), 2.0) < 0.5 ? -1.0 : 1.0;
        p.x += splitSign * 0.068 * uGlitch;
        p.y += sin(uGlitchSeed * 31.4) * 0.06 * uGlitch;
        float rollBand = step(0.55, fract(p.y * 2.4 + uGlitchSeed * 5.0));
        p.x += rollBand * 0.095 * splitSign * uGlitch;
        glitchSlice = (0.55 + 0.45 * rollBand) * uGlitch;
      } else if (uGlitchPattern < 2.5) {
        // Pattern 2: Sweeping Diagonal Static Interference Bar
        float front = (uGlitchSeed * 2.2 - 1.1);
        float diag = (p.y * 0.85 + p.x * 0.45) - front;
        float barMask = exp(-pow(diag * 7.5, 2.0));
        float noise = hash11(aSeed * 213.7 + uGlitchSeed * 43.9) - 0.5;
        p.x += barMask * noise * 0.38 * uGlitch;
        p.y += barMask * noise * 0.12 * uGlitch;
        p.z += barMask * abs(noise) * 0.2 * uGlitch;
        glitchSlice = clamp(barMask * 1.35 * uGlitch, 0.0, 1.0);
      } else {
        // Pattern 3: Rectangular Block Shift & VGA Signal Dropout
        vec2 cell = floor((p.xy + 1.0) * vec2(4.0, 6.5));
        float cellRnd = hash11(cell.x * 13.7 + cell.y * 37.3 + uGlitchSeed * 71.9);
        if (cellRnd > 0.56) {
          float dir = cellRnd > 0.78 ? 1.0 : -1.0;
          p.x += dir * (0.08 + (cellRnd - 0.56) * 0.32) * uGlitch;
          p.y += (hash11(cellRnd * 19.3) - 0.5) * 0.05 * uGlitch;
          glitchSlice = (0.65 + (cellRnd - 0.56)) * uGlitch;
        }
        // Brief horizontal compression jitter
        p.x *= 1.0 + sin(uGlitchSeed * 53.0) * 0.06 * uGlitch;
      }
    }

    // Apply cursor/state yaw & pitch rotation to bust & halo
    if (aRole < 1.5) {
      p.yz = rot2(uRot.x) * p.yz;
      p.xz = rot2(uRot.y) * p.xz;
    }

    // Perspective projection tuned so the monumental bust fills the hero frame cleanly
    float camDist = 2.08;
    float zView = camDist - p.z;
    float fovScale = 2.95 / max(zView, 0.3);

    float aspectSafe = max(uAspect, 0.72);
    vec2 projected = vec2(p.x / aspectSafe, p.y + 0.05) * fovScale;

    // Interactive atomic cursor scatter & tangential swirl (smoothly returns when cursor leaves)
    float scatterAmt = 0.0;
    if (uScatter > 0.001) {
      vec2 diff = projected - uCursorNdc;
      diff.x *= aspectSafe;
      float dCursor = length(diff);
      float scatterRadius = 0.42;
      if (dCursor < scatterRadius) {
        vec2 dir = dCursor > 0.0005 ? diff / dCursor : vec2(cos(aSeed * 6.28318), sin(aSeed * 6.28318));
        float falloff = pow(1.0 - dCursor / scatterRadius, 1.8) * uScatter;
        float push = falloff * (0.26 + aSeed * 0.24);
        vec2 swirl = vec2(-dir.y, dir.x) * (aSeed - 0.5) * 0.22 * falloff;
        vec2 disp = dir * push + swirl;
        disp.x /= aspectSafe;
        projected += disp;
        scatterAmt = clamp(falloff * 1.35, 0.0, 1.0);
      }
    }

    gl_Position = vec4(projected, clamp(-p.z * 0.25, -1.0, 1.0), 1.0);

    float pointBase = aSize * fovScale * uDpr * 1.4;
    gl_PointSize = clamp(
      pointBase * (1.0 + highlight * 0.38 + glitchSlice * 0.25 + scatterAmt * 0.35),
      1.5,
      13.5
    );

    vDepth = clamp((p.z + 0.55) / 1.15, 0.0, 1.0);
    vRole = aRole;
    vHighlight = clamp(highlight, 0.0, 1.4);
    vSeed = aSeed;
    vGlitchSlice = clamp(glitchSlice, 0.0, 1.0);
    vScatter = scatterAmt;
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform float uDimFactor;
  uniform float uColorShift;

  varying float vDepth;
  varying float vRole;
  varying float vHighlight;
  varying float vSeed;
  varying float vGlitchSlice;
  varying float vScatter;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Soft glowing circular sprite falloff
    float core = smoothstep(0.5, 0.04, d);
    float alpha = pow(core, 1.85);

    vec3 whiteCol = vec3(0.96, 0.96, 0.97);
    vec3 violetCol = vec3(0.545, 0.361, 0.965);   // #8B5CF6
    vec3 lavenderCol = vec3(0.655, 0.545, 0.980); // #A78BFA
    vec3 cyanCol = vec3(0.220, 0.741, 0.973);     // #38BDF8 CRT aberration accent
    vec3 magentaCol = vec3(0.941, 0.671, 0.988);  // #F0ABFC high-voltage phosphor streak
    vec3 errorCol = vec3(0.96, 0.38, 0.52);

    float purpleMix = clamp(
      (1.0 - vDepth) * 0.65 +
      vSeed * 0.25 +
      uColorShift * 0.55 +
      (vRole > 0.5 ? 0.55 : 0.0),
      0.0,
      1.0
    );

    vec3 baseCol = mix(whiteCol, lavenderCol, purpleMix * 0.72);
    baseCol = mix(baseCol, violetCol, clamp(purpleMix * 0.8 - 0.15, 0.0, 0.85));

    if (vHighlight > 0.05) {
      baseCol = mix(baseCol, lavenderCol, clamp(vHighlight * 0.55, 0.0, 0.85));
      baseCol = mix(baseCol, whiteCol, clamp((vHighlight - 0.55) * 0.5, 0.0, 0.55));
    }

    if (uColorShift > 0.92) {
      baseCol = mix(baseCol, errorCol, (uColorShift - 0.92) * 8.0);
    }

    // Authentic CRT chromatic flash during torn glitch slices (cyan / violet / magenta)
    if (vGlitchSlice > 0.05) {
      vec3 glitchTint = vSeed < 0.36 ? cyanCol : (vSeed < 0.74 ? lavenderCol : magentaCol);
      baseCol = mix(baseCol, glitchTint, clamp(vGlitchSlice * 0.92, 0.0, 0.95));
      baseCol = mix(baseCol, whiteCol, clamp((vGlitchSlice - 0.48) * 0.65, 0.0, 0.6));
    }

    // Crisp violet-white energy spark on cursor-scattered atoms
    if (vScatter > 0.02) {
      vec3 sparkCol = vSeed > 0.45 ? whiteCol : lavenderCol;
      baseCol = mix(baseCol, sparkCol, clamp(vScatter * 0.78, 0.0, 0.9));
    }

    float depthFade = 0.34 + 0.66 * vDepth;
    float roleAlpha = vRole > 1.5 ? 0.42 : (vRole > 0.5 ? 0.68 : 0.94);
    float finalAlpha =
      alpha * depthFade * roleAlpha * uDimFactor * (0.72 + vHighlight * 0.42 + vGlitchSlice * 0.35 + vScatter * 0.45);

    gl_FragColor = vec4(
      baseCol * (0.98 + vHighlight * 0.35 + vGlitchSlice * 0.4 + vScatter * 0.42),
      clamp(finalAlpha, 0.0, 0.98)
    );
  }
`;

// Deterministic pseudo-random generator for stable bust sculpture across renders
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildBustGeometry(totalCount: number) {
  const rand = mulberry32(20261228);
  const positions = new Float32Array(totalCount * 3);
  const seeds = new Float32Array(totalCount);
  const roles = new Float32Array(totalCount);
  const sizes = new Float32Array(totalCount);

  const headCount = Math.floor(totalCount * 0.44);
  const neckCount = Math.floor(totalCount * 0.1);
  const torsoCount = Math.floor(totalCount * 0.32);
  const haloCount = Math.floor(totalCount * 0.08);

  let idx = 0;

  // 1. Sculpted faceless human head (cranium + sleek tapered jawline + gentle face plane)
  for (let i = 0; i < headCount; i++) {
    const u = rand() * Math.PI * 2;
    const v = Math.acos(2 * rand() - 1);

    const sx = Math.sin(v) * Math.cos(u);
    const sy = Math.cos(v);
    const sz = Math.sin(v) * Math.sin(u);

    // Taper width near jaw (negative sy), broaden slightly at cranium temples
    const jawTaper = sy < 0 ? 1.0 + sy * 0.36 : 1.0 + Math.sin(sy * Math.PI) * 0.05;
    let x = sx * 0.235 * jawTaper;
    let y = sy * 0.305 + 0.255;
    let z = sz * 0.27;

    // Slight nose-bridge / brow ridge sculptural contour for unmistakable human bust silhouette
    if (sz > 0.2) {
      const faceCenter = Math.exp(-Math.pow(sx * 2.8, 2));
      const brow = Math.exp(-Math.pow((sy - 0.18) * 5.2, 2)) * faceCenter;
      const chin = Math.exp(-Math.pow((sy + 0.78) * 5.0, 2)) * faceCenter;
      z += brow * 0.032 + chin * 0.018;
      // Sleek faceless flattening across mid-face
      if (sy > -0.65 && sy < 0.35 && Math.abs(sx) < 0.75) {
        z *= 0.94;
      }
    }

    // Slight micro shell jitter so particles feel volumetric, not rigid
    const jitter = (rand() - 0.5) * 0.012;
    positions[idx * 3] = x + jitter;
    positions[idx * 3 + 1] = y + jitter * 0.6;
    positions[idx * 3 + 2] = z + jitter;
    seeds[idx] = rand();
    roles[idx] = 0.0;
    sizes[idx] = 1.45 + rand() * 1.45;
    idx++;
  }

  // 2. Neck cylinder connecting head smoothly to collarbones
  for (let i = 0; i < neckCount; i++) {
    const theta = rand() * Math.PI * 2;
    const h = rand(); // 0 = base, 1 = under jaw
    const radiusX = 0.118 + Math.pow(1 - h, 1.8) * 0.03;
    const radiusZ = 0.112 + Math.pow(1 - h, 1.8) * 0.025;

    positions[idx * 3] = Math.cos(theta) * radiusX + (rand() - 0.5) * 0.009;
    positions[idx * 3 + 1] = -0.185 + h * 0.22;
    positions[idx * 3 + 2] = Math.sin(theta) * radiusZ - 0.022 + (rand() - 0.5) * 0.009;
    seeds[idx] = rand();
    roles[idx] = 0.0;
    sizes[idx] = 1.3 + rand() * 1.25;
    idx++;
  }

  // 3. Broad sculptural shoulders, collarbones & tapering bust chest
  for (let i = 0; i < torsoCount; i++) {
    const theta = rand() * Math.PI * 2;
    const h = rand(); // 0 = bottom bust fade, 1 = shoulder top
    const shoulderCurve = Math.sin(Math.pow(h, 0.72) * Math.PI * 0.76);
    const widthX = 0.22 + shoulderCurve * 0.38;
    const depthZ = 0.12 + shoulderCurve * 0.15;

    const x = Math.cos(theta) * widthX;
    let y = -0.74 + h * 0.58;
    const z = Math.sin(theta) * depthZ - 0.03;

    // Gentle collarbone dip near center top
    if (h > 0.78 && z > 0) {
      y -= Math.exp(-Math.pow(x * 3.6, 2)) * 0.04;
    }

    // Drop shoulders gracefully outward
    const shoulderSlope = Math.pow(Math.abs(x) / 0.58, 2.0) * 0.095;
    y -= shoulderSlope;

    positions[idx * 3] = x + (rand() - 0.5) * 0.014;
    positions[idx * 3 + 1] = y + (rand() - 0.5) * 0.014;
    positions[idx * 3 + 2] = z + (rand() - 0.5) * 0.014;
    seeds[idx] = rand();
    roles[idx] = 0.0;
    sizes[idx] = 1.25 + rand() * 1.5;
    idx++;
  }

  // 4. Orbital halo ring hovering around crown
  for (let i = 0; i < haloCount; i++) {
    const theta = rand() * Math.PI * 2;
    const radius = 0.30 + (rand() - 0.5) * 0.038;
    positions[idx * 3] = Math.cos(theta) * radius;
    positions[idx * 3 + 1] = 0.56 + (rand() - 0.5) * 0.022;
    positions[idx * 3 + 2] = Math.sin(theta) * radius;
    seeds[idx] = rand();
    roles[idx] = 1.0;
    sizes[idx] = 1.2 + rand() * 1.25;
    idx++;
  }

  // 5. Sparse ambient aura / vertical streaming particles
  while (idx < totalCount) {
    const theta = rand() * Math.PI * 2;
    const radius = 0.62 + rand() * 0.32;
    positions[idx * 3] = Math.cos(theta) * radius;
    positions[idx * 3 + 1] = (rand() - 0.5) * 1.5;
    positions[idx * 3 + 2] = Math.sin(theta) * radius;
    seeds[idx] = rand();
    roles[idx] = 2.0;
    sizes[idx] = 0.95 + rand() * 1.1;
    idx++;
  }

  return { positions, seeds, roles, sizes };
}

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export const ParticleAgent: React.FC<ParticleAgentProps> = ({
  state = 'idle',
  className,
  interactive = true,
  particleCount,
  lightningStrikeKey = 0,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<ParticleAgentState>(state);
  const glitchBurstUntilRef = useRef(0);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const cursorNdcTargetRef = useRef({ x: 0, y: 0 });
  const cursorPxTargetRef = useRef({ x: 0, y: 0 });
  const isHoveringRef = useRef(false);
  const isPointerDownRef = useRef(false);
  const coreCursorRef = useRef<HTMLDivElement>(null);
  const ringCursorRef = useRef<HTMLDivElement>(null);
  const orbitArcRef = useRef<SVGSVGElement>(null);
  const coordRef = useRef<HTMLSpanElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [isSoftRenderer, setIsSoftRenderer] = useState(false);
  const [useCustomCursor, setUseCustomCursor] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const fineMq = window.matchMedia('(pointer: fine)');
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      const profile = detectPerformanceProfile();
      setUseCustomCursor(
        interactive && fineMq.matches && !reducedMq.matches && !profile.isLowSpec && !isSoftRenderer
      );
    };
    update();
    fineMq.addEventListener('change', update);
    reducedMq.addEventListener('change', update);
    return () => {
      fineMq.removeEventListener('change', update);
      reducedMq.removeEventListener('change', update);
    };
  }, [interactive, isSoftRenderer]);

  useEffect(() => {
    stateRef.current = state;
    // Fire a brief subtle CRT glitch burst on state change
    glitchBurstUntilRef.current = performance.now() + 150;
  }, [state]);

  useEffect(() => {
    if (lightningStrikeKey > 0) {
      // Subtle electromagnetic glitch pulse synced to lightning strikes
      glitchBurstUntilRef.current = performance.now() + 150;
    }
  }, [lightningStrikeKey]);

  useEffect(() => {
    if (!interactive || typeof window === 'undefined') return;
    const container = containerRef.current;

    const handleWindowPointerMove = (e: PointerEvent) => {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.45;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.45)));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.45)));
      pointerTargetRef.current = { x: nx, y: ny };
    };

    const handleWindowPointerLeave = () => {
      pointerTargetRef.current = { x: 0, y: 0 };
      isHoveringRef.current = false;
      isPointerDownRef.current = false;
    };

    const handleWindowPointerUp = () => {
      isPointerDownRef.current = false;
    };

    const updateCursor = (e: PointerEvent) => {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;
      cursorPxTargetRef.current = { x: localX, y: localY };
      cursorNdcTargetRef.current = {
        x: (localX / rect.width) * 2 - 1,
        y: 1 - (localY / rect.height) * 2,
      };
      isHoveringRef.current = true;
    };

    const handleContainerDown = (e: PointerEvent) => {
      updateCursor(e);
      isPointerDownRef.current = true;
      glitchBurstUntilRef.current = Math.max(
        glitchBurstUntilRef.current,
        performance.now() + 140
      );
    };

    const handleContainerLeave = () => {
      isHoveringRef.current = false;
      isPointerDownRef.current = false;
    };

    window.addEventListener('pointermove', handleWindowPointerMove, { passive: true });
    window.addEventListener('pointerup', handleWindowPointerUp, { passive: true });
    document.addEventListener('mouseleave', handleWindowPointerLeave);
    container?.addEventListener('pointerenter', updateCursor, { passive: true });
    container?.addEventListener('pointermove', updateCursor, { passive: true });
    container?.addEventListener('pointerdown', handleContainerDown, { passive: true });
    container?.addEventListener('pointerleave', handleContainerLeave, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('pointerup', handleWindowPointerUp);
      document.removeEventListener('mouseleave', handleWindowPointerLeave);
      container?.removeEventListener('pointerenter', updateCursor);
      container?.removeEventListener('pointermove', updateCursor);
      container?.removeEventListener('pointerdown', handleContainerDown);
      container?.removeEventListener('pointerleave', handleContainerLeave);
    };
  }, [interactive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || typeof window === 'undefined') return;

    const profile = detectPerformanceProfile();
    const prefersReduced = profile.isReducedMotion;
    const isMobile = window.innerWidth < 768;

    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext('webgl', {
        alpha: true,
        antialias: !profile.isLowSpec,
        premultipliedAlpha: true,
        powerPreference: profile.isLowSpec ? 'default' : 'high-performance',
      });
    } catch {
      gl = null;
    }

    if (!gl) {
      setWebglFailed(true);
      return;
    }

    const softGl = isSoftwareWebGL(gl);
    if (softGl) {
      setIsSoftRenderer(true);
    }

    const effectiveLowSpec = profile.isLowSpec || softGl;
    const lowSpecCount = isMobile ? 1800 : 2600;
    const count = effectiveLowSpec
      ? Math.min(particleCount ?? lowSpecCount, lowSpecCount)
      : (particleCount ?? profile.particleCount);
    const dprCap = effectiveLowSpec ? 1 : profile.maxDpr;
    const frameIntervalMs = effectiveLowSpec ? 1000 / 30 : 0;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      setWebglFailed(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      setWebglFailed(true);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      setWebglFailed(true);
      return;
    }

    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.disable(gl.DEPTH_TEST);

    const { positions, seeds, roles, sizes } = buildBustGeometry(count);

    const posBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);
    const aPosition = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 3, gl.FLOAT, false, 0, 0);

    const seedBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf);
    gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
    const aSeed = gl.getAttribLocation(program, 'aSeed');
    gl.enableVertexAttribArray(aSeed);
    gl.vertexAttribPointer(aSeed, 1, gl.FLOAT, false, 0, 0);

    const roleBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, roleBuf);
    gl.bufferData(gl.ARRAY_BUFFER, roles, gl.STATIC_DRAW);
    const aRole = gl.getAttribLocation(program, 'aRole');
    gl.enableVertexAttribArray(aRole);
    gl.vertexAttribPointer(aRole, 1, gl.FLOAT, false, 0, 0);

    const sizeBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, sizeBuf);
    gl.bufferData(gl.ARRAY_BUFFER, sizes, gl.STATIC_DRAW);
    const aSize = gl.getAttribLocation(program, 'aSize');
    gl.enableVertexAttribArray(aSize);
    gl.vertexAttribPointer(aSize, 1, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'uTime');
    const uDpr = gl.getUniformLocation(program, 'uDpr');
    const uAspect = gl.getUniformLocation(program, 'uAspect');
    const uRot = gl.getUniformLocation(program, 'uRot');
    const uScanIntensity = gl.getUniformLocation(program, 'uScanIntensity');
    const uScanSpeed = gl.getUniformLocation(program, 'uScanSpeed');
    const uCranialGlow = gl.getUniformLocation(program, 'uCranialGlow');
    const uRippleAmp = gl.getUniformLocation(program, 'uRippleAmp');
    const uVoiceAmp = gl.getUniformLocation(program, 'uVoiceAmp');
    const uHaloLift = gl.getUniformLocation(program, 'uHaloLift');
    const uStreamSpeed = gl.getUniformLocation(program, 'uStreamSpeed');
    const uJitter = gl.getUniformLocation(program, 'uJitter');
    const uGlitch = gl.getUniformLocation(program, 'uGlitch');
    const uGlitchSeed = gl.getUniformLocation(program, 'uGlitchSeed');
    const uGlitchPattern = gl.getUniformLocation(program, 'uGlitchPattern');
    const uCursorNdc = gl.getUniformLocation(program, 'uCursorNdc');
    const uScatter = gl.getUniformLocation(program, 'uScatter');
    const uDimFactor = gl.getUniformLocation(program, 'uDimFactor');
    const uColorShift = gl.getUniformLocation(program, 'uColorShift');

    let dpr = Math.min(window.devicePixelRatio || 1, dprCap);
    let aspect = 1.0;
    const resize = () => {
      if (!canvas || !container || !gl) return;
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      dpr = Math.min(window.devicePixelRatio || 1, dprCap);
      const w = Math.floor(rect.width * dpr);
      const h = Math.floor(rect.height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      aspect = canvas.width / Math.max(canvas.height, 1);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(container);

    // Smoothly interpolated live parameters
    const current: StateConfig = { ...STATE_CONFIGS[stateRef.current] };
    const rot = { x: 0.04, y: -0.18 };
    let simTime = 0;
    let lastTs = performance.now();
    let nextAutoGlitchAt = lastTs + 3200;
    let glitchLevel = 0;
    let glitchSeed = 0.1;
    let glitchPattern = 0;
    const cursorNdc = { x: 0, y: 0 };
    const ringPx = { x: 0, y: 0 };
    let ringInitialized = false;
    let cursorOpacity = 0;
    let ringScale = 0.65;
    let ringAngle = 0;
    let lastCoordText = '';
    let scatterStrength = 0;
    let rafId = 0;
    let isVisible = true;
    let contextLost = false;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const fract = (x: number) => x - Math.floor(x);

    const drawFrame = (ts: number, singleFrame = false) => {
      if (!gl || contextLost) return;

      const dt = singleFrame ? 0 : Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;
      simTime += dt;

      const targetCfg = STATE_CONFIGS[stateRef.current];
      const blend = singleFrame ? 1 : 1 - Math.exp(-dt * 4.5);

      current.trackCursor = lerp(current.trackCursor, targetCfg.trackCursor, blend);
      current.headTiltX = lerp(current.headTiltX, targetCfg.headTiltX, blend);
      current.scanIntensity = lerp(current.scanIntensity, targetCfg.scanIntensity, blend);
      current.scanSpeed = lerp(current.scanSpeed, targetCfg.scanSpeed, blend);
      current.cranialGlow = lerp(current.cranialGlow, targetCfg.cranialGlow, blend);
      current.rippleAmp = lerp(current.rippleAmp, targetCfg.rippleAmp, blend);
      current.voiceAmp = lerp(current.voiceAmp, targetCfg.voiceAmp, blend);
      current.haloLift = lerp(current.haloLift, targetCfg.haloLift, blend);
      current.streamSpeed = lerp(current.streamSpeed, targetCfg.streamSpeed, blend);
      current.dimFactor = lerp(current.dimFactor, targetCfg.dimFactor, blend);
      current.colorShift = lerp(current.colorShift, targetCfg.colorShift, blend);
      current.jitter = lerp(current.jitter, targetCfg.jitter, blend);

      const idleDriftY = Math.sin(simTime * 0.45) * 0.11;
      const targetRotY = -0.1 + idleDriftY + pointerTargetRef.current.x * 0.36 * current.trackCursor;
      const targetRotX =
        current.headTiltX + 0.03 + pointerTargetRef.current.y * 0.18 * current.trackCursor;

      rot.y = lerp(rot.y, targetRotY, singleFrame ? 1 : 1 - Math.exp(-dt * 5.0));
      rot.x = lerp(rot.x, targetRotX, singleFrame ? 1 : 1 - Math.exp(-dt * 5.0));

      // Restrained multi-pattern CRT glitch bursts (disabled for reduced motion)
      if (!singleFrame) {
        if (ts >= nextAutoGlitchAt) {
          const burstDur = 110 + Math.random() * 80;
          glitchBurstUntilRef.current = ts + burstDur;
          glitchPattern = Math.floor(Math.random() * 4);
          const doubleTap = Math.random() < 0.12;
          nextAutoGlitchAt = doubleTap
            ? ts + burstDur + 120 + Math.random() * 60
            : ts + 3200 + Math.random() * 2800;
        }
        const isGlitching = ts < glitchBurstUntilRef.current;
        if (isGlitching) {
          glitchLevel = 0.34 + Math.random() * 0.24;
          // For sweeping diagonal bar (pattern 2), smoothly advance seed across bust
          if (glitchPattern === 2) {
            glitchSeed = fract(glitchSeed + dt * 3.8);
          } else if (Math.random() > 0.38) {
            glitchSeed = Math.random();
          }
        } else {
          glitchLevel = lerp(glitchLevel, 0, 1 - Math.exp(-dt * 22.0));
          if (glitchLevel < 0.01) glitchLevel = 0;
        }
      } else {
        glitchLevel = 0;
      }

      // Smooth exponential damping for cursor atom-scatter, press shockwave & custom quantum reticle
      if (!singleFrame) {
        const cursorBlend = 1 - Math.exp(-dt * 15.0);
        cursorNdc.x = lerp(cursorNdc.x, cursorNdcTargetRef.current.x, cursorBlend);
        cursorNdc.y = lerp(cursorNdc.y, cursorNdcTargetRef.current.y, cursorBlend);
        const scatterTarget = isHoveringRef.current
          ? isPointerDownRef.current
            ? 1.55
            : 1.0
          : 0.0;
        const scatterRate = isHoveringRef.current
          ? isPointerDownRef.current
            ? 16.0
            : 10.0
          : 4.2;
        scatterStrength = lerp(scatterStrength, scatterTarget, 1 - Math.exp(-dt * scatterRate));
        if (scatterStrength < 0.004 && !isHoveringRef.current) scatterStrength = 0;

        // Zero-rerender dual-layer quantum reticle animation (skipped on low-spec / software WebGL)
        const coreEl = effectiveLowSpec ? null : coreCursorRef.current;
        const ringEl = effectiveLowSpec ? null : ringCursorRef.current;
        const arcEl = effectiveLowSpec ? null : orbitArcRef.current;
        const coordEl = effectiveLowSpec ? null : coordRef.current;

        const targetPx = cursorPxTargetRef.current;
        if (isHoveringRef.current && !ringInitialized) {
          ringPx.x = targetPx.x;
          ringPx.y = targetPx.y;
          ringInitialized = true;
        }
        const prevRingX = ringPx.x;
        const prevRingY = ringPx.y;
        const ringFollow = 1 - Math.exp(-dt * 14.0);
        ringPx.x = lerp(ringPx.x, targetPx.x, ringFollow);
        ringPx.y = lerp(ringPx.y, targetPx.y, ringFollow);

        const speed = Math.hypot(ringPx.x - prevRingX, ringPx.y - prevRingY) / Math.max(dt, 0.001);
        const velBoost = Math.min(speed / 1200, 0.28);
        const targetOpacity = isHoveringRef.current ? 1 : 0;
        const targetScale = isHoveringRef.current
          ? isPointerDownRef.current
            ? 1.38
            : 1.0 + velBoost
          : 0.65;

        cursorOpacity = lerp(cursorOpacity, targetOpacity, 1 - Math.exp(-dt * 14.0));
        ringScale = lerp(ringScale, targetScale, 1 - Math.exp(-dt * 12.0));
        ringAngle += dt * (isPointerDownRef.current ? 165 : 36 + velBoost * 160);

        if (coreEl) {
          coreEl.style.opacity = cursorOpacity.toFixed(3);
          coreEl.style.transform = `translate3d(${targetPx.x}px, ${targetPx.y}px, 0) translate(-50%, -50%) scale(${
            isPointerDownRef.current ? 0.65 : 1
          })`;
        }
        if (ringEl) {
          ringEl.style.opacity = cursorOpacity.toFixed(3);
          ringEl.style.transform = `translate3d(${ringPx.x}px, ${ringPx.y}px, 0) translate(-50%, -50%) scale(${ringScale.toFixed(
            3
          )})`;
        }
        if (arcEl) {
          arcEl.style.transform = `rotate(${ringAngle.toFixed(1)}deg)`;
        }
        if (coordEl && isHoveringRef.current) {
          const cx = Math.round(((cursorNdcTargetRef.current.x + 1) * 0.5) * 99);
          const cy = Math.round(((cursorNdcTargetRef.current.y + 1) * 0.5) * 99);
          const nextText = isPointerDownRef.current
            ? 'PULSE'
            : `${String(cx).padStart(2, '0')}.${String(cy).padStart(2, '0')}`;
          if (nextText !== lastCoordText) {
            coordEl.textContent = nextText;
            lastCoordText = nextText;
          }
        }
      } else {
        scatterStrength = 0;
      }

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform1f(uTime, simTime);
      gl.uniform1f(uDpr, dpr);
      gl.uniform1f(uAspect, aspect);
      gl.uniform2f(uRot, rot.x, rot.y);
      gl.uniform1f(uScanIntensity, current.scanIntensity);
      gl.uniform1f(uScanSpeed, current.scanSpeed);
      gl.uniform1f(uCranialGlow, current.cranialGlow);
      gl.uniform1f(uRippleAmp, current.rippleAmp);
      gl.uniform1f(uVoiceAmp, current.voiceAmp);
      gl.uniform1f(uHaloLift, current.haloLift);
      gl.uniform1f(uStreamSpeed, current.streamSpeed);
      gl.uniform1f(uJitter, current.jitter);
      gl.uniform1f(uGlitch, glitchLevel);
      gl.uniform1f(uGlitchSeed, glitchSeed);
      gl.uniform1f(uGlitchPattern, glitchPattern);
      gl.uniform2f(uCursorNdc, cursorNdc.x, cursorNdc.y);
      gl.uniform1f(uScatter, scatterStrength);
      gl.uniform1f(uDimFactor, current.dimFactor);
      gl.uniform1f(uColorShift, current.colorShift);

      gl.drawArrays(gl.POINTS, 0, count);
    };

    const loop = (ts: number) => {
      if (!isVisible || contextLost) {
        rafId = 0;
        return;
      }
      if (frameIntervalMs > 0 && ts - lastTs < frameIntervalMs) {
        rafId = requestAnimationFrame(loop);
        return;
      }
      drawFrame(ts);
      rafId = requestAnimationFrame(loop);
    };

    if (prefersReduced) {
      drawFrame(performance.now(), true);
    } else {
      rafId = requestAnimationFrame(loop);
    }

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const visible = entries.some((entry) => entry.isIntersecting);
              isVisible = visible;
              if (visible && !prefersReduced && !rafId && !contextLost) {
                lastTs = performance.now();
                rafId = requestAnimationFrame(loop);
              }
            },
            { threshold: 0.01 }
          )
        : null;
    io?.observe(container);

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };
    const handleContextRestored = () => {
      contextLost = false;
      setWebglFailed(true);
    };

    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro?.disconnect();
      io?.disconnect();
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);
      if (gl) {
        gl.deleteBuffer(posBuf);
        gl.deleteBuffer(seedBuf);
        gl.deleteBuffer(roleBuf);
        gl.deleteBuffer(sizeBuf);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      }
    };
  }, [particleCount]);

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative flex items-center justify-center w-full h-full select-none',
        interactive ? 'pointer-events-auto' : 'pointer-events-none',
        useCustomCursor && 'cursor-none',
        className
      )}
      aria-label={`Interactive particle agent visualization in ${state} state`}
      role="img"
    >
      {/* Ambient radial lighting strictly matching obsidian/purple palette */}
      <div
        className="absolute inset-0 rounded-full blur-3xl opacity-45 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(139,92,246,0.22) 0%, rgba(139,92,246,0.06) 38%, rgba(5,5,5,0) 70%)',
        }}
      />

      {webglFailed ? (
        <svg
          viewBox="0 0 320 380"
          className="relative z-10 w-full h-full max-w-[360px] opacity-85"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="paFallback" cx="50%" cy="38%" r="45%">
              <stop offset="0%" stopColor="#F5F5F5" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#8B5CF6" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="160" cy="74" rx="82" ry="14" stroke="#A78BFA" strokeOpacity="0.5" strokeDasharray="3 6" />
          <path
            d="M160 72c38 0 64 28 64 70 0 38-20 72-42 84v32c48 8 88 28 96 76H42c8-48 48-68 96-76v-32c-22-12-42-46-42-84 0-42 26-70 64-70Z"
            fill="url(#paFallback)"
            stroke="#A78BFA"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
        </svg>
      ) : (
        <canvas ref={canvasRef} className="relative z-10 w-full h-full block" />
      )}

      {/* Subtle retro CRT scanlines */}
      <div
        aria-hidden="true"
        className="crt-scanlines absolute inset-0 z-20 opacity-55 pointer-events-none"
        style={{
          maskImage: 'radial-gradient(ellipse 68% 68% at 50% 50%, black 42%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 68% 68% at 50% 50%, black 42%, transparent 100%)',
        }}
      />

      {/* Custom Magnetic Quantum Field Reticle (desktop fine pointer only, zero React rerenders) */}
      {useCustomCursor && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
        >
          {/* Outer smoothly-lagged orbital ring + ticks + micro coordinate readout */}
          <div
            ref={ringCursorRef}
            className="absolute left-0 top-0 h-[66px] w-[66px] opacity-0 will-change-transform"
          >
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(139,92,246,0.22) 0%, rgba(139,92,246,0.06) 52%, rgba(5,5,5,0) 74%)',
              }}
            />
            <div className="absolute inset-1 rounded-full border border-[#A78BFA]/45 shadow-[0_0_16px_rgba(139,92,246,0.35)]" />
            <svg
              ref={orbitArcRef}
              viewBox="0 0 66 66"
              className="absolute inset-0 h-full w-full will-change-transform"
              fill="none"
            >
              <circle
                cx="33"
                cy="33"
                r="31"
                stroke="#F5F5F5"
                strokeOpacity="0.45"
                strokeWidth="1"
                strokeDasharray="10 14 4 14"
              />
              {/* Precision cardinal ticks */}
              <line x1="33" y1="0" x2="33" y2="5" stroke="#A78BFA" strokeWidth="1.2" />
              <line x1="33" y1="61" x2="33" y2="66" stroke="#A78BFA" strokeWidth="1.2" />
              <line x1="0" y1="33" x2="5" y2="33" stroke="#A78BFA" strokeWidth="1.2" />
              <line x1="61" y1="33" x2="66" y2="33" stroke="#A78BFA" strokeWidth="1.2" />
            </svg>
            <span
              ref={coordRef}
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[8px] tracking-[0.18em] text-[#A78BFA]/90"
            >
              50.50
            </span>
          </div>

          {/* Inner instant-tracking photon core */}
          <div
            ref={coreCursorRef}
            className="absolute left-0 top-0 h-2 w-2 rounded-full bg-[#F5F5F5] opacity-0 shadow-[0_0_12px_rgba(139,92,246,0.95),0_0_4px_rgba(245,245,255,0.95)] will-change-transform"
          />
        </div>
      )}
    </div>
  );
};

export default ParticleAgent;
