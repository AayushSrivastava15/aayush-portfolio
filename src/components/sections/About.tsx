import React from 'react';
import { motion } from 'framer-motion';
import { BlurWordReveal, MaskedWordReveal, ScrambleLabel } from '@/components/ui/AnimatedText';
import { ABOUT_PILLARS } from '@/data/portfolio';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative bg-[#09090D] border-t border-white/[0.12] py-20 sm:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10">
        {/* Top Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#C4B5FD]">
              <ScrambleLabel text="01 / About" durationMs={460} />
            </p>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase leading-[0.89] tracking-tight text-[#E8EAF0]">
              <MaskedWordReveal
                lineBreakAfter={[1]}
                stagger={0.06}
                segments={[
                  { text: 'Built for' },
                  { text: 'Depth & Clarity.', className: 'editorial-outline cursor-default' },
                ]}
              />
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-xl sm:text-2xl text-[#E8EAF0] leading-[1.55] font-normal">
              <BlurWordReveal
                text="I'm a Computer Science & Engineering undergraduate at Amity University, Lucknow (2023–2027), currently building production backend services as a Software Developer Trainee at LRS Service."
                stagger={0.02}
                delay={0.08}
              />
            </p>
            <p className="text-base text-[#B8BCC8] leading-[1.7] max-w-2xl">
              My work sits where reliable backend architecture meets thoughtful product interfaces and
              practical AI engineering. Whether optimizing Hibernate queries and JWT-protected Spring Boot
              APIs, crafting rule-engine portals for citizen queries at the National Informatics Centre,
              or wiring hybrid BM25 and dense vector RAG pipelines, I prioritize clarity, measurable
              behavior and systems that remain easy to reason about.
            </p>
          </div>
        </div>

        {/* 4 Architectural Capability Pillars */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/[0.12]">
          {ABOUT_PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group border-r border-b border-white/[0.12] bg-[#0C0D12] p-6 sm:p-8 transition-colors duration-300 hover:bg-[#101118]"
            >
              <span className="font-mono text-xs tracking-[0.2em] text-[#C4B5FD]">
                {pillar.index}
              </span>
              <h3 className="mt-5 font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#E8EAF0] transition-colors group-hover:text-[#C4B5FD]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm text-[#B8BCC8] leading-[1.65]">{pillar.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
