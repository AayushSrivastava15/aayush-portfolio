import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { MaskedWordReveal, ScrambleLabel } from '@/components/ui/AnimatedText';
import { EXPERIENCES } from '@/data/portfolio';

export const Experience: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [1, 1] : [0, 1]);

  return (
    <section
      id="experience"
      aria-label="Work Experience"
      className="relative bg-[#09090D] border-t border-white/[0.12] py-16 sm:py-24 md:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.12] pb-8"
        >
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#C4B5FD]">
              <ScrambleLabel text="03 / Experience" durationMs={480} />
            </p>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase leading-[0.88] tracking-tight text-[#E8EAF0]">
              <MaskedWordReveal text="Engineering Roles" stagger={0.065} />
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#B8BCC8] max-w-md leading-[1.68]">
            Production backend engineering, security policies, query performance tuning and public-sector
            rule engines built under real delivery constraints.
          </p>
        </motion.div>

        {/* Scroll-linked Vertical Timeline */}
        <div ref={timelineRef} className="relative mt-14 sm:mt-20 pl-8 sm:pl-12 md:pl-16">
          {/* Static dim track */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3.5 md:left-4 top-2 bottom-4 w-px bg-white/15"
          />
          {/* Animated violet spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute left-2 sm:left-3.5 md:left-4 top-2 bottom-4 w-px bg-gradient-to-b from-[#C4B5FD] via-[#8B5CF6] to-[#8B5CF6]/20"
          />

          <div className="space-y-16 sm:space-y-24">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] sm:-left-[39px] md:-left-[53px] top-2 flex h-4 w-4 items-center justify-center rounded-full border border-[#8B5CF6] bg-[#09090D]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C4B5FD]" />
                </span>

                {/* Date & Organization Column */}
                <div className="lg:col-span-4 space-y-3">
                  <time className="inline-block rounded-full border border-[#8B5CF6]/45 bg-[#8B5CF6]/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C4B5FD]">
                    {exp.period}
                  </time>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase leading-[0.95] tracking-tight text-[#E8EAF0]">
                    {exp.company}
                  </h3>
                  <p className="text-sm font-medium text-[#D1D5E2]">{exp.role}</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#989DAE]">
                    {exp.type}
                  </p>
                </div>

                {/* Achievements & Technologies */}
                <div className="lg:col-span-8 space-y-6 rounded-2xl border border-white/15 bg-[#101118] p-6 sm:p-8">
                  <ul className="space-y-3.5">
                    {exp.achievements.map((achievement) => (
                      <li
                        key={achievement}
                        className="flex items-start gap-3.5 text-sm sm:text-[15px] text-[#D1D5E2] leading-[1.68]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-5 border-t border-white/[0.12]">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/[0.12] bg-[#171923] px-3 py-1 font-mono text-[11px] text-[#C4B5FD]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
