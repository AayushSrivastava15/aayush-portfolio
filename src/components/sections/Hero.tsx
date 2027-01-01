import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { type ParticleAgentState } from '@/components/ui/particle-agent';
import { HeroLightning } from '@/components/ui/HeroLightning';

const SandParticleSculpture = React.lazy(() => import('@/components/ui/SandParticleSculpture'));
import { MagneticButton } from '@/components/ui/MagneticButton';
import {
  BlurWordReveal,
  CRTGlitchText,
  MaskedWordReveal,
  RoleTicker,
} from '@/components/ui/AnimatedText';
import { PROFILE } from '@/data/portfolio';
import { cn } from '@/lib/utils';

interface HeroProps {
  onOpenResume: () => void;
  agentStateOverride?: ParticleAgentState | null;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, agentStateOverride }) => {
  const [localState, setLocalState] = useState<ParticleAgentState>('idle');
  const [stormFlash, setStormFlash] = useState<'major' | 'minor' | null>(null);
  const [strikeKey, setStrikeKey] = useState(0);
  const flashTimerRef = useRef<number | null>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const activeAgentState = agentStateOverride ?? localState;

  const handleLightningStrike = useCallback((strength: 'major' | 'minor') => {
    setStormFlash(strength);
    if (strength === 'major') {
      setStrikeKey((prev) => prev + 1);
    }
    if (flashTimerRef.current) {
      window.clearTimeout(flashTimerRef.current);
    }
    flashTimerRef.current = window.setTimeout(
      () => setStormFlash(null),
      strength === 'major' ? 340 : 190
    );
  }, []);

  useEffect(() => {
    return () => {
      if (flashTimerRef.current) {
        window.clearTimeout(flashTimerRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={heroSectionRef}
      id="top"
      aria-label="Introduction"
      className="relative min-h-[100svh] flex items-center bg-[#09090D] pt-24 pb-10 sm:pt-28 sm:pb-16 overflow-x-clip"
    >
      {/* Procedural Weather Lightning Storm Background */}
      <HeroLightning onStrike={handleLightningStrike} className="z-0" />

      {/* Subtle architectural dots + dark readability veil behind left typography */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] obsidian-grain opacity-20" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            'radial-gradient(ellipse 52% 68% at 22% 52%, rgba(9,9,13,0.72) 0%, rgba(9,9,13,0.24) 56%, rgba(9,9,13,0) 100%)',
        }}
      />

      {/* Full-bleed 3D Sand Particle Sculpture anchored behind Hero content (lazy-loaded, non-blocking) */}
      <Suspense fallback={null}>
        <SandParticleSculpture
          state={activeAgentState}
          lightningStrikeKey={strikeKey}
          stageRef={stageRef}
          containerRef={heroSectionRef}
          className="z-[3]"
        />
      </Suspense>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center">
          {/* Left Editorial Introduction */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 order-2 lg:order-1">
            {/* Genuine Current Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                'inline-flex items-center gap-2.5 rounded-full border bg-[#101118]/90 backdrop-blur-sm px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-[#B8BCC8] transition-all duration-200',
                stormFlash === 'major'
                  ? 'border-[#C4B5FD]/60 text-[#E8EAF0] shadow-[0_0_16px_rgba(139,92,246,0.25)]'
                  : 'border-white/15'
              )}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
              <span>{PROFILE.statusLabel}</span>
            </motion.div>

            {/* Name & Live Role Ticker */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-2.5"
            >
              <p className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.14em] text-[#E8EAF0]">
                <CRTGlitchText text={PROFILE.name.toUpperCase()} pattern="scan" />
              </p>
              <div>
                <RoleTicker
                  roles={[
                    'Full Stack Developer',
                    'Backend Systems Engineer',
                    'Applied AI & RAG Builder',
                  ]}
                />
              </div>
            </motion.div>

            {/* Main Oversized 3-Line Editorial Headline (lit dynamically by weather lightning) */}
            <h1
              className={cn(
                'lightning-headline-base font-display font-bold uppercase text-[#E8EAF0] text-[clamp(2.35rem,9vw,5.1rem)] sm:text-[clamp(2.85rem,5.4vw,5.1rem)] leading-[0.92] tracking-[-0.02em]',
                stormFlash === 'major' && 'lightning-lit-headline',
                stormFlash === 'minor' && 'lightning-lit-headline-minor'
              )}
            >
              <span className="block">
                <MaskedWordReveal
                  trigger="mount"
                  delay={0.1}
                  stagger={0.055}
                  duration={0.74}
                  text="Engineering ideas"
                />
              </span>
              <span className="block">
                <span
                  className={cn(
                    'editorial-outline mr-3 sm:mr-4 cursor-default transition-all duration-200',
                    stormFlash === 'major' && 'lightning-lit-outline'
                  )}
                >
                  Into
                </span>
                <CRTGlitchText
                  text="Intelligent"
                  strong
                  className={cn(
                    'editorial-sheen transition-all duration-200',
                    stormFlash === 'major' && 'lightning-lit-word'
                  )}
                />
              </span>
              <span className="block">
                <MaskedWordReveal
                  trigger="mount"
                  delay={0.28}
                  stagger={0.055}
                  duration={0.74}
                  text="Digital experiences."
                />
                <span className="terminal-cursor" aria-hidden="true" />
              </span>
            </h1>

            {/* Supporting Introduction */}
            <p className="text-base sm:text-lg text-[#B8BCC8] leading-[1.68] max-w-xl">
              <BlurWordReveal text={PROFILE.intro} trigger="mount" delay={0.35} stagger={0.022} />
            </p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1"
            >
              <MagneticButton>
                <a
                  href="#work"
                  onMouseEnter={() => setLocalState('research')}
                  onMouseLeave={() => setLocalState('idle')}
                  onFocus={() => setLocalState('research')}
                  onBlur={() => setLocalState('idle')}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#E8EAF0] px-6 py-3 text-xs sm:text-sm font-medium text-[#09090D] transition hover:bg-[#C4B5FD]"
                >
                  <span>View My Work</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <button
                  type="button"
                  onClick={onOpenResume}
                  onMouseEnter={() => setLocalState('reading')}
                  onMouseLeave={() => setLocalState('idle')}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#101118] px-5 py-3 text-xs sm:text-sm font-medium text-[#E8EAF0] transition hover:border-[#8B5CF6]/70 hover:bg-[#171923]"
                >
                  <FileText className="h-4 w-4 text-[#C4B5FD]" />
                  <span>Download Resume</span>
                </button>
              </MagneticButton>

              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send email to Aayush Srivastava"
                onMouseEnter={() => setLocalState('listening')}
                onMouseLeave={() => setLocalState('idle')}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#101118] text-[#E8EAF0] transition hover:border-[#8B5CF6] hover:text-[#C4B5FD]"
              >
                <Mail className="h-4 w-4" />
              </a>

              {PROFILE.links.github && (
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#101118] text-[#E8EAF0] transition hover:border-[#8B5CF6] hover:text-[#C4B5FD]"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}

              {PROFILE.links.linkedin && (
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#101118] text-[#E8EAF0] transition hover:border-[#8B5CF6] hover:text-[#C4B5FD]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
            </motion.div>

            {/* Concise Recruiter Facts Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-white/[0.12] max-w-xl"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#989DAE]">
                  Focus
                </p>
                <p className="text-sm text-[#E8EAF0] mt-1">Backend · Full-Stack · RAG</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#989DAE]">
                  Education
                </p>
                <p className="text-sm text-[#E8EAF0] mt-1">B.Tech CSE · Amity (2027)</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#989DAE]">
                  Prior Experience
                </p>
                <a
                  href="#experience"
                  className="inline-flex items-center gap-1 text-sm text-[#E8EAF0] mt-1 transition hover:text-[#C4B5FD]"
                >
                  NIC, Gov. of India
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C4B5FD]" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Visual Stage (aligned anchor for 3D Sand Particle Sculpture) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center justify-center pointer-events-none"
          >
            <div
              ref={stageRef}
              className="relative w-full h-[340px] sm:h-[520px] lg:h-[700px] xl:h-[780px] max-w-[780px] lg:-mr-4 xl:-mr-6"
            >
              {/* Quiet minimal caption underneath bust */}
              <div className="pointer-events-auto absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 rounded-full border border-white/15 bg-[#101118]/90 backdrop-blur-sm px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-[#B8BCC8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6] animate-pulse" />
                <span>Agent // {activeAgentState}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
