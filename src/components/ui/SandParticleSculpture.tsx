import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { ParticleAgentState } from '@/components/ui/particle-agent';
import { detectPerformanceProfile, isSoftwareWebGL } from '@/lib/devicePerformance';
import { cn } from '@/lib/utils';

export interface SandParticleSculptureProps {
  state?: ParticleAgentState;
  lightningStrikeKey?: number;
  stageRef?: React.RefObject<HTMLDivElement>;
  containerRef?: React.RefObject<HTMLElement>;
  className?: string;
}

interface StageMetrics {
  ndcX: number;
  ndcY: number;
  heightFraction: number;
}

interface SandBoundaryState {
  hasError: boolean;
}

class SandCanvasBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  SandBoundaryState
> {
  state: SandBoundaryState = { hasError: false };

  static getDerivedStateFromError(): SandBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully fall back to the static ambient silhouette SVG
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// Deterministic PRNG for stable organic sculpture across mounts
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

function getStateEnergy(state: ParticleAgentState): { flow: number; glow: number; swirl: number } {
  switch (state) {
    case 'research':
    case 'analyse':
      return { flow: 1.32, glow: 1.18, swirl: 1.28 };
    case 'thinking':
      return { flow: 1.22, glow: 1.22, swirl: 1.38 };
    case 'reading':
    case 'review':
      return { flow: 0.92, glow: 1.08, swirl: 0.92 };
    case 'listening':
    case 'voice':
    case 'speaking':
      return { flow: 1.18, glow: 1.14, swirl: 1.15 };
    case 'streaming':
    case 'halo':
      return { flow: 1.42, glow: 1.2, swirl: 1.35 };
    case 'asleep':
      return { flow: 0.42, glow: 0.65, swirl: 0.45 };
    case 'error':
      return { flow: 1.55, glow: 1.25, swirl: 1.55 };
    case 'idle':
    default:
      return { flow: 1.0, glow: 1.0, swirl: 1.0 };
  }
}

function sampleBustPoint(rand: () => number): [number, number, number, number] {
  const part = rand();
  let x = 0;
  let y = 0;
  let z = 0;
  let ridgeWeight = 0;

  if (part < 0.48) {
    // Sculpted cranium, brow, cheekbones, tapered jawline & subtle face plane
    const u = rand() * Math.PI * 2;
    const v = Math.acos(2 * rand() - 1);

    const sx = Math.sin(v) * Math.cos(u);
    const sy = Math.cos(v);
    const sz = Math.sin(v) * Math.sin(u);

    const jawTaper = sy < 0 ? 1.0 + sy * 0.38 : 1.0 + Math.sin(sy * Math.PI) * 0.06;
    const depthScale = 0.285 + (sz > 0 ? 0.015 : 0.0);

    // Slight shell thickness for volumetric sand density instead of a paper shell
    const shell = 0.94 + Math.pow(rand(), 0.7) * 0.09;
    x = sx * 0.265 * jawTaper * shell;
    y = sy * 0.345 * shell + 0.31;
    z = sz * depthScale * shell;

    if (sz > 0.15) {
      const centerMask = Math.exp(-Math.pow(sx * 2.9, 2));
      const brow = Math.exp(-Math.pow((sy - 0.18) * 5.6, 2)) * centerMask;
      const nose =
        Math.exp(-Math.pow((sy + 0.08) * 4.4, 2)) * Math.exp(-Math.pow(sx * 7.2, 2));
      const cheek =
        Math.exp(-Math.pow((sy + 0.14) * 5.0, 2)) *
        Math.exp(-Math.pow((Math.abs(sx) - 0.44) * 5.2, 2));
      const chin = Math.exp(-Math.pow((sy + 0.8) * 5.4, 2)) * centerMask;

      z += brow * 0.036 + nose * 0.042 + cheek * 0.02 + chin * 0.022;
      ridgeWeight = Math.min(1.0, (brow + nose + cheek + chin) * 0.95);
    }

    // Subtle density emphasis near silhouette rim
    const rim = Math.pow(1.0 - Math.abs(sz), 1.4);
    ridgeWeight = Math.max(ridgeWeight, rim * 0.55);
  } else if (part < 0.6) {
    // Graceful sculptural neck cylinder flowing into traps
    const theta = rand() * Math.PI * 2;
    const h = rand();
    const flare = Math.pow(1.0 - h, 1.9);
    const rx = 0.125 + flare * 0.052;
    const rz = 0.118 + flare * 0.04;
    const shell = 0.92 + rand() * 0.12;

    x = Math.cos(theta) * rx * shell;
    y = -0.22 + h * 0.27;
    z = Math.sin(theta) * rz * shell - 0.026;
    ridgeWeight = Math.abs(Math.cos(theta)) * 0.45;
  } else {
    // Organic sculpted shoulders, trapezius curve, collarbones & tapering bust torso
    const theta = rand() * Math.PI * 2;
    const h = rand();
    // Smooth rounded shoulder arch from chest base up into neck traps
    const shoulderCurve = Math.pow(Math.sin(Math.pow(h, 0.68) * Math.PI * 0.88), 0.75);
    const widthX = 0.2 + shoulderCurve * 0.48;
    const depthZ = 0.12 + shoulderCurve * 0.18;
    const shell = 0.92 + Math.pow(rand(), 0.75) * 0.12;

    x = Math.cos(theta) * widthX * shell;
    y = -0.82 + h * 0.68;
    z = Math.sin(theta) * depthZ * shell - 0.03;

    // Gentle collarbone contour dip
    if (h > 0.72 && z > 0) {
      const collar = Math.exp(-Math.pow((h - 0.82) * 12.0, 2));
      y -= Math.exp(-Math.pow(x * 3.1, 2)) * 0.04;
      z += collar * Math.exp(-Math.pow((Math.abs(x) - 0.21) * 5.0, 2)) * 0.025;
      ridgeWeight = collar * 0.7;
    }

    // Smooth sloping shoulders outward from the neck instead of a flat top edge
    const normX = Math.abs(x) / 0.64;
    const slope = Math.pow(normX, 1.65) * 0.2;
    y -= slope;

    // Lift subtle trapezius line near neck for graceful human silhouette
    if (h > 0.65) {
      y += Math.exp(-Math.pow(normX * 2.4, 2)) * 0.095 * ((h - 0.65) / 0.35);
    }

    // Soften bottom chest cut so sand dissolves naturally downward
    const bottomFade = h < 0.28 ? (0.28 - h) / 0.28 : 0.0;
    y -= bottomFade * rand() * 0.16;
  }

  return [x, y, z, ridgeWeight];
}

function buildSandGeometry(totalCount: number): THREE.BufferGeometry {
  const rand = mulberry32(20270101);
  const positions = new Float32Array(totalCount * 3);
  const seeds = new Float32Array(totalCount);
  const layers = new Float32Array(totalCount);
  const sizes = new Float32Array(totalCount);
  const phases = new Float32Array(totalCount);

  const coreEnd = Math.floor(totalCount * 0.56);
  const mantleEnd = Math.floor(totalCount * 0.76);
  const ribbonEnd = Math.floor(totalCount * 0.9);

  for (let i = 0; i < totalCount; i++) {
    let x = 0;
    let y = 0;
    let z = 0;
    let layer = 0.0;
    let size = 1.1;

    if (i < coreEnd) {
      // Layer 0: Dense sculpted core human bust silhouette
      const [bx, by, bz, ridge] = sampleBustPoint(rand);
      const jitter = (rand() - 0.5) * 0.01;
      x = bx + jitter;
      y = by + jitter * 0.7;
      z = bz + jitter;
      layer = 0.0;
      size = 0.88 + rand() * 0.95 + ridge * 0.28;
    } else if (i < mantleEnd) {
      // Layer 1: Surface wind-shear disintegration mantle (peels off & reforms smoothly)
      const [bx, by, bz] = sampleBustPoint(rand);
      const spread = 1.02 + rand() * 0.08;
      x = bx * spread + (rand() - 0.5) * 0.03;
      y = by + (rand() - 0.5) * 0.03;
      z = bz * spread + (rand() - 0.5) * 0.03;
      layer = 1.0;
      size = 0.82 + rand() * 1.15;
    } else if (i < ribbonEnd) {
      // Layer 2: Flowing sand ribbons orbiting crown & shoulders
      const band = i % 3;
      const t = rand() * Math.PI * 2;
      if (band === 0) {
        // Crown halo sand ribbon
        const r = 0.36 + (rand() - 0.5) * 0.12;
        x = Math.cos(t) * r;
        y = 0.64 + Math.sin(t * 2.0) * 0.05 + (rand() - 0.5) * 0.05;
        z = Math.sin(t) * r * 0.82;
      } else if (band === 1) {
        // Sweeping diagonal shoulder stream
        const s = (rand() - 0.5) * 2.0;
        x = s * 0.92;
        y = -0.18 + Math.sin(s * 2.1) * 0.36 + (rand() - 0.5) * 0.14;
        z = Math.cos(s * 1.8) * 0.34 + (rand() - 0.5) * 0.14;
      } else {
        // Wide swirling mid-body vortex
        const r = 0.54 + rand() * 0.42;
        x = Math.cos(t) * r;
        y = -0.45 + Math.sin(t) * 0.48 + (rand() - 0.5) * 0.12;
        z = Math.sin(t) * r * 0.65;
      }
      layer = 2.0;
      size = 0.85 + rand() * 1.25;
    } else {
      // Layer 3: Deep-space ambient luminous sand dust
      const r = 0.78 + rand() * 1.35;
      const theta = rand() * Math.PI * 2;
      x = Math.cos(theta) * r * 1.15;
      y = (rand() - 0.5) * 2.15;
      z = (rand() - 0.5) * 1.4;
      layer = 3.0;
      size = 0.78 + rand() * 1.05;
    }

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
    seeds[i] = rand();
    layers[i] = layer;
    sizes[i] = size;
    phases[i] = rand() * Math.PI * 2;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
  geometry.setAttribute('aLayer', new THREE.BufferAttribute(layers, 1));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
  return geometry;
}

const VERTEX_SHADER = `
  precision highp float;

  attribute float aSeed;
  attribute float aLayer;
  attribute float aSize;
  attribute float aPhase;

  uniform float uTime;
  uniform float uDpr;
  uniform float uFlowSpeed;
  uniform float uSwirlAmp;
  uniform float uGlowBoost;
  uniform float uStrikePulse;
  uniform vec2 uMouseLocal;
  uniform vec2 uMouseVel;
  uniform float uMouseActive;
  uniform float uScaleFactor;

  varying float vLayer;
  varying float vSeed;
  varying float vEnergy;
  varying float vDepth;
  varying float vDisturb;
  varying float vAlphaFade;

  // Ashima 3D Simplex Noise (public domain / MIT)
  vec4 permute(vec4 x) {
    return mod(((x * 34.0) + 1.0) * x, 289.0);
  }

  vec4 taylorInvSqrt(vec4 r) {
    return 1.79284291400159 - 0.85373472095314 * r;
  }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + 2.0 * C.xxx;
    vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;

    i = mod(i, 289.0);
    vec4 p = permute(
      permute(
        permute(i.z + vec4(0.0, i1.z, i2.z, 1.0))
        + i.y + vec4(0.0, i1.y, i2.y, 1.0)
      )
      + i.x + vec4(0.0, i1.x, i2.x, 1.0)
    );

    float n_ = 1.0 / 7.0;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  vec3 snoiseVec3(vec3 x) {
    float s  = snoise(vec3(x));
    float s1 = snoise(vec3(x.y - 19.1, x.z + 33.4, x.x + 47.2));
    float s2 = snoise(vec3(x.z + 74.2, x.x - 124.5, x.y + 99.4));
    return vec3(s, s1, s2);
  }

  // Divergence-free 3D curl noise for organic wind-driven sand flow
  vec3 curlNoise(vec3 p) {
    const float e = 0.12;
    vec3 dx = vec3(e, 0.0, 0.0);
    vec3 dy = vec3(0.0, e, 0.0);
    vec3 dz = vec3(0.0, 0.0, e);

    vec3 p_x0 = snoiseVec3(p - dx);
    vec3 p_x1 = snoiseVec3(p + dx);
    vec3 p_y0 = snoiseVec3(p - dy);
    vec3 p_y1 = snoiseVec3(p + dy);
    vec3 p_z0 = snoiseVec3(p - dz);
    vec3 p_z1 = snoiseVec3(p + dz);

    float x = p_y1.z - p_y0.z - p_z1.y + p_z0.y;
    float y = p_z1.x - p_z0.x - p_x1.z + p_x0.z;
    float z = p_x1.y - p_x0.y - p_y1.x + p_y0.x;

    return normalize(vec3(x, y, z) + vec3(0.0001));
  }

  mat2 rot2(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  void main() {
    vec3 p = position;
    float t = uTime * 0.24 * uFlowSpeed;

    // Gentle organic poise & subtle yaw sway
    float swayYaw = sin(uTime * 0.22) * 0.14 - 0.16;
    float swayPitch = 0.04 + cos(uTime * 0.19) * 0.035;

    vec3 curl = curlNoise(p * 1.45 + vec3(t * 0.85, -t * 0.35, t * 0.55));
    float energy = 0.0;
    float alphaFade = 1.0;

    if (aLayer < 0.5) {
      // Layer 0: Core human bust — subtle breathing + micro sand shimmer + traveling wave
      float breath = sin(uTime * 0.95 + p.y * 1.6) * 0.009;
      float wave = snoise(vec3(p.xy * 2.2, t * 1.4));
      float microShear = 0.012 + max(0.0, wave) * 0.022;
      p += curl * microShear * uSwirlAmp;
      p.y += breath;
      // Soft edge fade at the very bottom of the bust so grains dissolve gracefully
      alphaFade = smoothstep(-0.98, -0.58, p.y);
      energy = clamp(wave * 0.4 + 0.2, 0.0, 1.0);
    } else if (aLayer < 1.5) {
      // Layer 1: Continuous disintegration / reformation mantle (no abrupt resets)
      float peelCycle = 0.5 + 0.5 * sin(uTime * 0.42 + aPhase + p.y * 1.85 - p.x * 1.2);
      float peel = smoothstep(0.28, 0.96, peelCycle);
      float driftDist = (0.04 + peel * (0.30 + aSeed * 0.38)) * uSwirlAmp;
      // Subtle rightward wind stream reminiscent of sand blowing off stone
      vec3 windDir = normalize(vec3(0.78 + curl.x * 0.52, 0.20 + curl.y * 0.52, curl.z * 0.62));
      p += windDir * driftDist;
      p += curl * (0.045 + peel * 0.095);
      energy = 0.22 + peel * 0.85;
      alphaFade = mix(0.9, 0.36, peel * peel);
    } else if (aLayer < 2.5) {
      // Layer 2: Flowing sand ribbons orbiting smoothly around the silhouette
      float orbitSpeed = (0.14 + aSeed * 0.14) * uFlowSpeed;
      p.xz = rot2(uTime * orbitSpeed + aPhase * 0.2) * p.xz;
      p.xy = rot2(sin(uTime * 0.2 + aPhase) * 0.12) * p.xy;
      p += curl * (0.08 + 0.05 * sin(uTime * 0.8 + aPhase)) * uSwirlAmp;
      energy = 0.55 + 0.35 * sin(uTime * 0.9 + aPhase);
      alphaFade = 0.64 + 0.28 * sin(uTime * 0.65 + aPhase);
    } else {
      // Layer 3: Ambient deep-space luminous sand dust
      p.x += sin(uTime * 0.16 + aPhase) * 0.24;
      p.y += cos(uTime * 0.14 + aPhase * 1.3) * 0.18;
      p += curl * 0.12;
      energy = 0.32 + 0.28 * sin(uTime * 1.2 + aPhase * 2.0);
      alphaFade = 0.38 + 0.22 * sin(uTime * 0.5 + aPhase);
    }

    // Subtle lightning-strike electromagnetic shimmer
    if (uStrikePulse > 0.005) {
      p += curl * uStrikePulse * 0.045;
      energy += uStrikePulse * 0.55;
    }

    // Rotate silhouette subtly for living 3D depth
    if (aLayer < 2.5) {
      p.yz = rot2(swayPitch) * p.yz;
      p.xz = rot2(swayYaw) * p.xz;
    }

    // Localized interactive mouse distortion (gentle fluid ripple without hollowing the bust)
    float disturb = 0.0;
    if (uMouseActive > 0.001) {
      vec2 toParticle = p.xy - uMouseLocal;
      float d = length(toParticle);
      float repelRadius = 0.34;
      float attractRadius = 0.62;

      if (d < repelRadius) {
        vec2 dir = d > 0.001 ? toParticle / d : vec2(cos(aPhase), sin(aPhase));
        float falloff = pow(1.0 - d / repelRadius, 1.9) * uMouseActive;
        // Gentle local push away from cursor
        float push = falloff * (0.13 + aSeed * 0.13);
        // Subtle tangential swirl so grains flow AROUND the cursor like wind-blown sand
        vec2 tangent = vec2(-dir.y, dir.x);
        float swirlSign = aSeed > 0.5 ? 1.0 : -1.0;
        vec2 wake = uMouseVel * falloff * 0.14;

        p.xy += dir * push + tangent * swirlSign * falloff * 0.12 + wake;
        p.z += (aSeed - 0.5) * falloff * 0.18;
        p += curl * falloff * 0.065;
        disturb = clamp(falloff * 1.35, 0.0, 1.0);
      } else if (d < attractRadius) {
        // Gentle outer attraction ring pulls adjacent dust slightly inward for fluid feel
        vec2 dir = toParticle / max(d, 0.001);
        float band = 1.0 - abs((d - 0.48) / 0.14);
        float pull = max(0.0, band) * 0.036 * uMouseActive;
        p.xy -= dir * pull;
        disturb = max(0.0, band) * 0.36 * uMouseActive;
      }
    }

    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = clamp((p.z + 0.72) / 1.44, 0.0, 1.0);
    float distToCam = max(-mvPosition.z, 0.6);

    // Fine luminous sand grain sizing (clearly readable pinpoints, never large bubbles)
    float pointSize = aSize * uDpr * (4.2 / distToCam) * clamp(uScaleFactor, 0.82, 1.28);
    pointSize *= (1.0 + disturb * 0.38 + uStrikePulse * 0.16);
    gl_PointSize = clamp(pointSize, 1.35, 5.2);

    vLayer = aLayer;
    vSeed = aSeed;
    vEnergy = clamp(energy * uGlowBoost, 0.0, 1.4);
    vDepth = depth;
    vDisturb = disturb;
    vAlphaFade = clamp(alphaFade, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform float uGlowBoost;

  varying float vLayer;
  varying float vSeed;
  varying float vEnergy;
  varying float vDepth;
  varying float vDisturb;
  varying float vAlphaFade;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d2 = dot(uv, uv);
    if (d2 > 0.25) discard;

    // Fine sand-grain core + subtle atmospheric bloom halo
    float core = exp(-d2 * 14.5);
    float halo = exp(-d2 * 4.8) * 0.42;
    float intensity = core + halo;

    vec3 violet   = vec3(0.506, 0.290, 0.945); // rich #814AF1
    vec3 lavender = vec3(0.718, 0.624, 0.988); // glowing #B79FFC
    vec3 softWhite = vec3(0.910, 0.918, 0.941); // #E8EAF0

    // Balanced violet, lavender & selective soft-white luminous sand grains
    float colorMix = clamp(
      (1.0 - vDepth) * 0.52 + vSeed * 0.42 + (vLayer > 0.5 ? 0.26 : 0.0),
      0.0,
      1.0
    );

    vec3 col = mix(violet, lavender, smoothstep(0.05, 0.72, colorMix));
    // Selective white sparkle crests rather than washing the entire silhouette pure white
    float whiteSpark = smoothstep(0.68, 0.98, vSeed) * (0.45 + 0.55 * vDepth);
    col = mix(col, softWhite, clamp(whiteSpark + vEnergy * 0.18, 0.0, 0.78));

    // Luminous lavender-white response right around the cursor ripple
    if (vDisturb > 0.02) {
      vec3 spark = vSeed > 0.42 ? softWhite : lavender;
      col = mix(col, spark, clamp(vDisturb * 0.72, 0.0, 0.88));
    }

    float depthAlpha = 0.42 + 0.58 * vDepth;
    float layerAlpha = vLayer < 0.5 ? 0.92 : (vLayer < 1.5 ? 0.82 : (vLayer < 2.5 ? 0.68 : 0.52));
    float finalAlpha =
      intensity * depthAlpha * layerAlpha * vAlphaFade * (0.9 + vEnergy * 0.3 + vDisturb * 0.4);

    gl_FragColor = vec4(col * (1.12 + vEnergy * 0.24 + vDisturb * 0.32) * uGlowBoost, clamp(finalAlpha, 0.0, 0.95));
  }
`;

interface SandSceneProps {
  particleCount: number;
  state: ParticleAgentState;
  lightningStrikeKey: number;
  isLowSpec: boolean;
  isReducedMotion: boolean;
  metricsRef: React.MutableRefObject<StageMetrics>;
  pointerRef: React.MutableRefObject<{ ndcX: number; ndcY: number; active: boolean }>;
  onFrameTick?: () => void;
}

const SandScene: React.FC<SandSceneProps> = ({
  particleCount,
  state,
  lightningStrikeKey,
  isLowSpec,
  isReducedMotion,
  metricsRef,
  pointerRef,
}) => {
  const { camera, gl, size } = useThree();
  const pointsRef = useRef<THREE.Points>(null);
  const strikePulseRef = useRef(0);
  const prevStrikeKeyRef = useRef(lightningStrikeKey);
  const smoothStateRef = useRef({ flow: 1, glow: 1, swirl: 1 });
  const smoothMouseRef = useRef({ x: 0, y: 0, active: 0, vx: 0, vy: 0 });
  const lastDrawRef = useRef(0);
  const simTimeRef = useRef(0);

  const geometry = useMemo(() => buildSandGeometry(particleCount), [particleCount]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uDpr: { value: Math.min(gl.getPixelRatio(), isLowSpec ? 1 : 2) },
          uFlowSpeed: { value: 1.0 },
          uSwirlAmp: { value: 1.0 },
          uGlowBoost: { value: 1.0 },
          uStrikePulse: { value: 0.0 },
          uMouseLocal: { value: new THREE.Vector2(0, 0) },
          uMouseVel: { value: new THREE.Vector2(0, 0) },
          uMouseActive: { value: 0.0 },
          uScaleFactor: { value: 1.0 },
        },
      }),
    [gl, isLowSpec]
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  useEffect(() => {
    if (lightningStrikeKey !== prevStrikeKeyRef.current) {
      prevStrikeKeyRef.current = lightningStrikeKey;
      strikePulseRef.current = 0.85;
    }
  }, [lightningStrikeKey]);

  useFrame(({ clock }, rawDelta) => {
    const pts = pointsRef.current;
    if (!pts) return;

    const nowMs = clock.elapsedTime * 1000;
    if (isLowSpec && !isReducedMotion && nowMs - lastDrawRef.current < 33) {
      return;
    }
    lastDrawRef.current = nowMs;

    const dt = isReducedMotion ? 0 : Math.min(rawDelta, 0.05);
    simTimeRef.current += dt;

    // Align sculpture precisely inside the Hero's existing right/top visual stage
    const persp = camera as THREE.PerspectiveCamera;
    const fovRad = THREE.MathUtils.degToRad(persp.fov || 42);
    const camZ = persp.position.z || 4.2;
    const visibleH = 2 * Math.tan(fovRad * 0.5) * camZ;
    const aspect = size.width / Math.max(size.height, 1);
    const visibleW = visibleH * aspect;

    const metrics = metricsRef.current;
    const anchorX = metrics.ndcX * (visibleW * 0.5);
    const anchorY = metrics.ndcY * (visibleH * 0.5);
    // Sculpture vertical height in local coords is ~1.64 units (-0.82 to +0.82)
    const desiredWorldH = visibleH * metrics.heightFraction * 0.88;
    const scale = Math.max(0.55, Math.min(2.1, desiredWorldH / 1.62));

    pts.position.set(anchorX, anchorY, 0);
    pts.scale.setScalar(scale);

    // Smoothly interpolate energy parameters for Hero hover state changes
    const targetEnergy = getStateEnergy(state);
    const blend = isReducedMotion ? 1 : 1 - Math.exp(-dt * 3.8);
    smoothStateRef.current.flow += (targetEnergy.flow - smoothStateRef.current.flow) * blend;
    smoothStateRef.current.glow += (targetEnergy.glow - smoothStateRef.current.glow) * blend;
    smoothStateRef.current.swirl += (targetEnergy.swirl - smoothStateRef.current.swirl) * blend;

    strikePulseRef.current *= Math.exp(-dt * 4.6);
    if (strikePulseRef.current < 0.005) strikePulseRef.current = 0;

    // Transform window pointer NDC into sculpture-local space for precise distortion
    const ptr = pointerRef.current;
    const worldMouseX = ptr.ndcX * (visibleW * 0.5);
    const worldMouseY = ptr.ndcY * (visibleH * 0.5);
    const localTargetX = (worldMouseX - anchorX) / scale;
    const localTargetY = (worldMouseY - anchorY) / scale;

    const sm = smoothMouseRef.current;
    if (isReducedMotion) {
      sm.active = 0;
      sm.vx = 0;
      sm.vy = 0;
    } else {
      const mBlend = 1 - Math.exp(-dt * 10.5);
      const prevX = sm.x;
      const prevY = sm.y;
      if (ptr.active && sm.active < 0.02) {
        sm.x = localTargetX;
        sm.y = localTargetY;
      } else {
        sm.x += (localTargetX - sm.x) * mBlend;
        sm.y += (localTargetY - sm.y) * mBlend;
      }

      const instVx = dt > 0.001 ? (sm.x - prevX) / dt : 0;
      const instVy = dt > 0.001 ? (sm.y - prevY) / dt : 0;
      sm.vx += (Math.max(-2.6, Math.min(2.6, instVx)) - sm.vx) * (1 - Math.exp(-dt * 9.0));
      sm.vy += (Math.max(-2.6, Math.min(2.6, instVy)) - sm.vy) * (1 - Math.exp(-dt * 9.0));

      const targetActive = ptr.active ? 1.0 : 0.0;
      const activeRate = ptr.active ? 8.5 : 3.2;
      sm.active += (targetActive - sm.active) * (1 - Math.exp(-dt * activeRate));
      if (sm.active < 0.003 && !ptr.active) sm.active = 0;
    }

    const u = material.uniforms;
    u.uTime.value = simTimeRef.current;
    u.uDpr.value = Math.min(gl.getPixelRatio(), isLowSpec ? 1 : 2);
    u.uFlowSpeed.value = smoothStateRef.current.flow;
    u.uSwirlAmp.value = smoothStateRef.current.swirl;
    u.uGlowBoost.value = smoothStateRef.current.glow;
    u.uStrikePulse.value = strikePulseRef.current;
    u.uMouseLocal.value.set(sm.x, sm.y);
    u.uMouseVel.value.set(sm.vx, sm.vy);
    u.uMouseActive.value = sm.active;
    u.uScaleFactor.value = scale;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} frustumCulled={false} />;
};

export const SandParticleSculpture: React.FC<SandParticleSculptureProps> = ({
  state = 'idle',
  lightningStrikeKey = 0,
  stageRef,
  containerRef,
  className,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<StageMetrics>({ ndcX: 0.44, ndcY: -0.02, heightFraction: 0.78 });
  const pointerRef = useRef({ ndcX: 0, ndcY: 0, active: false });

  const initialProfile = useMemo(() => detectPerformanceProfile(), []);
  const [isSoftRenderer, setIsSoftRenderer] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  const effectiveLowSpec = initialProfile.isLowSpec || isSoftRenderer;
  const particleCount = effectiveLowSpec
    ? isMobile
      ? 5500
      : 8500
    : isMobile
      ? 11000
      : 26000;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Measure the existing Hero visual stage relative to the full Hero section (zero layout changes)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let rafId = 0;
    const measureNow = () => {
      rafId = 0;
      const host = containerRef?.current ?? wrapperRef.current;
      const stage = stageRef?.current;
      if (!host) return;

      const hostRect = host.getBoundingClientRect();
      if (hostRect.width === 0 || hostRect.height === 0) return;

      if (!stage) {
        const mobileLayout = window.innerWidth < 1024;
        metricsRef.current = {
          ndcX: mobileLayout ? 0 : 0.44,
          ndcY: mobileLayout ? 0.34 : -0.02,
          heightFraction: mobileLayout ? 0.46 : 0.78,
        };
        return;
      }

      const stageRect = stage.getBoundingClientRect();
      const centerX = stageRect.left + stageRect.width * 0.5 - hostRect.left;
      const centerY = stageRect.top + stageRect.height * 0.5 - hostRect.top;

      metricsRef.current = {
        ndcX: (centerX / hostRect.width) * 2 - 1,
        ndcY: 1 - (centerY / hostRect.height) * 2,
        heightFraction: Math.max(0.32, Math.min(0.94, stageRect.height / hostRect.height)),
      };
    };

    const scheduleMeasure = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(measureNow);
      }
    };

    scheduleMeasure();

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleMeasure) : null;
    if (containerRef?.current) ro?.observe(containerRef.current);
    if (stageRef?.current) ro?.observe(stageRef.current);
    if (!containerRef?.current && wrapperRef.current) ro?.observe(wrapperRef.current);

    window.addEventListener('resize', scheduleMeasure, { passive: true });
    const settleTimer = window.setTimeout(scheduleMeasure, 180);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      ro?.disconnect();
      window.removeEventListener('resize', scheduleMeasure);
    };
  }, [containerRef, stageRef]);

  // Passive window pointer tracking so the canvas stays strictly pointer-events-none
  useEffect(() => {
    if (typeof window === 'undefined' || initialProfile.isReducedMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      const host = containerRef?.current ?? wrapperRef.current;
      if (!host) return;
      const rect = host.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const insideY = e.clientY >= rect.top - 80 && e.clientY <= rect.bottom + 80;
      const insideX = e.clientX >= rect.left && e.clientX <= rect.right;
      if (!insideX || !insideY) {
        pointerRef.current.active = false;
        return;
      }

      pointerRef.current.ndcX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerRef.current.ndcY = 1 - ((e.clientY - rect.top) / rect.height) * 2;
      pointerRef.current.active = true;
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [containerRef, initialProfile.isReducedMotion]);

  // Pause WebGL render loop automatically when Hero scrolls out of view
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const io = new IntersectionObserver(
      (entries) => {
        setIsInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const fallbackSilhouette = (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center lg:justify-end lg:pr-[10%]"
    >
      <svg viewBox="0 0 320 380" className="h-[68%] max-h-[520px] opacity-75" fill="none">
        <defs>
          <radialGradient id="sandFallbackGlow" cx="50%" cy="38%" r="48%">
            <stop offset="0%" stopColor="#E8EAF0" stopOpacity="0.85" />
            <stop offset="52%" stopColor="#C4B5FD" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse
          cx="160"
          cy="74"
          rx="86"
          ry="15"
          stroke="#C4B5FD"
          strokeOpacity="0.42"
          strokeDasharray="2 7"
        />
        <path
          d="M160 72c38 0 64 28 64 70 0 38-20 72-42 84v32c48 8 88 28 96 76H42c8-48 48-68 96-76v-32c-22-12-42-46-42-84 0-42 26-70 64-70Z"
          fill="url(#sandFallbackGlow)"
          stroke="#C4B5FD"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
      </svg>
    </div>
  );

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden select-none',
        className
      )}
    >
      {/* Subtle atmospheric bloom anchored behind sculpture stage */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 38% 50% at 72% 48%, rgba(139,92,246,0.24) 0%, rgba(139,92,246,0.06) 50%, rgba(9,9,13,0) 76%)',
        }}
      />

      <SandCanvasBoundary fallback={fallbackSilhouette}>
        <Canvas
          className="h-full w-full pointer-events-none"
          style={{ pointerEvents: 'none' }}
          frameloop={initialProfile.isReducedMotion || !isInView ? 'demand' : 'always'}
          dpr={effectiveLowSpec ? 1 : [1, initialProfile.maxDpr]}
          camera={{ position: [0, 0, 4.2], fov: 42, near: 0.1, far: 30 }}
          gl={{
            alpha: true,
            antialias: false,
            depth: false,
            stencil: false,
            premultipliedAlpha: false,
            powerPreference: effectiveLowSpec ? 'default' : 'high-performance',
          }}
          onCreated={({ gl }) => {
            const ctx = gl.getContext() as WebGLRenderingContext;
            if (isSoftwareWebGL(ctx)) {
              setIsSoftRenderer(true);
            }
          }}
        >
          <SandScene
            particleCount={particleCount}
            state={state}
            lightningStrikeKey={lightningStrikeKey}
            isLowSpec={effectiveLowSpec}
            isReducedMotion={initialProfile.isReducedMotion}
            metricsRef={metricsRef}
            pointerRef={pointerRef}
          />
        </Canvas>
      </SandCanvasBoundary>
    </div>
  );
};

export default SandParticleSculpture;
