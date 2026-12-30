import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, BookOpen, GraduationCap } from 'lucide-react';
import { MaskedWordReveal, ScrambleLabel } from '@/components/ui/AnimatedText';
import { CERTIFICATIONS, EDUCATION, RESEARCH } from '@/data/portfolio';

export const Research: React.FC = () => {
  return (
    <section
      id="research"
      aria-label="Research, Education and Certifications"
      className="relative bg-[#050505] border-t border-white/10 py-16 sm:py-24 md:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10 space-y-16 sm:space-y-24">
        {/* Heading */}
        <div className="space-y-3 border-b border-white/10 pb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#A78BFA]">
            <ScrambleLabel text="05 / Research & Credentials" durationMs={540} />
          </p>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase leading-[0.88] tracking-tight text-[#F5F5F5]">
            <MaskedWordReveal text="Academic & Research" stagger={0.06} />
          </h2>
        </div>

        {/* Conference Research Feature */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0A]"
        >
          <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto min-h-[260px] bg-[#050505] overflow-hidden border-b lg:border-b-0 lg:border-r border-white/10">
            <img
              src={RESEARCH.artwork}
              alt={RESEARCH.artworkAlt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/15 bg-[#050505]/80 backdrop-blur-md px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A78BFA]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>{RESEARCH.format}</span>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#A78BFA]">
                {RESEARCH.venue}
              </p>
              <h3 className="font-display text-3xl sm:text-4xl md:text-[2.7rem] font-bold uppercase leading-[0.98] tracking-tight text-[#F5F5F5]">
                &ldquo;{RESEARCH.title}&rdquo;
              </h3>
              <p className="text-sm sm:text-base text-[#929292] leading-relaxed">
                {RESEARCH.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
              {RESEARCH.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-white/10 bg-[#111111] px-3 py-1 font-mono text-[11px] text-[#F5F5F5]/85"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </motion.article>

        {/* Education & Certifications Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-[#929292]">
              <GraduationCap className="h-4 w-4 text-[#A78BFA]" />
              <span>Education</span>
            </div>

            <div className="divide-y divide-white/10 border-t border-b border-white/10">
              {EDUCATION.map((item) => (
                <div
                  key={item.degree}
                  className="py-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#F5F5F5]">
                      {item.degree}
                    </h3>
                    <p className="text-sm text-[#F5F5F5]/85">{item.institution}</p>
                    <time className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#929292]">
                      {item.period}
                    </time>
                    {item.note && (
                      <p className="text-xs text-[#929292] leading-relaxed max-w-lg pt-1">
                        {item.note}
                      </p>
                    )}
                  </div>
                  <div className="shrink-0 sm:text-right">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                      {item.scoreLabel}
                    </p>
                    <p className="font-display text-3xl sm:text-4xl font-bold text-[#A78BFA] leading-none mt-1">
                      {item.scoreValue}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications & Assessments */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-[#929292]">
              <Award className="h-4 w-4 text-[#A78BFA]" />
              <span>Certifications &amp; Assessments</span>
            </div>

            <div className="space-y-3">
              {CERTIFICATIONS.map((cert) => {
                const Inner = (
                  <div className="flex items-start justify-between gap-4 rounded-xl border border-white/10 bg-[#0A0A0A] p-5 transition hover:border-[#8B5CF6]/55">
                    <div className="space-y-1.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A78BFA]">
                        {cert.category}
                      </p>
                      <h4 className="text-sm sm:text-base font-medium text-[#F5F5F5]">
                        {cert.title}
                      </h4>
                      <p className="text-xs text-[#929292]">{cert.issuer}</p>
                    </div>
                    {cert.verificationUrl && (
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A78BFA]" />
                    )}
                  </div>
                );

                return cert.verificationUrl ? (
                  <a
                    key={cert.title}
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block"
                  >
                    {Inner}
                  </a>
                ) : (
                  <div key={cert.title}>{Inner}</div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Research;
