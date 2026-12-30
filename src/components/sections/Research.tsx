import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  ChevronDown,
  FileText,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { MaskedWordReveal, ScrambleLabel } from '@/components/ui/AnimatedText';
import { CertificateModal } from '@/components/ui/CertificateModal';
import { EDUCATION, RESEARCH } from '@/data/portfolio';
import {
  CERTIFICATE_CATEGORIES,
  CERTIFICATE_PORTAL,
  CERTIFICATES,
  formatCertificateDate,
  type Certificate,
  type CertificateCategory,
} from '@/data/certificates';
import { cn } from '@/lib/utils';

const INITIAL_VISIBLE_CERTS = 4;

export const Research: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CertificateCategory>('All');
  const [showAllCertificates, setShowAllCertificates] = useState(false);
  const [activeCertificate, setActiveCertificate] = useState<Certificate | null>(null);

  const visibleCertificates = useMemo(() => {
    if (selectedCategory === 'All') return CERTIFICATES;
    return CERTIFICATES.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  const displayedCertificates = showAllCertificates
    ? visibleCertificates
    : visibleCertificates.slice(0, INITIAL_VISIBLE_CERTS);

  const remainingCount = Math.max(0, visibleCertificates.length - displayedCertificates.length);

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
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold uppercase leading-[0.88] tracking-tight text-[#F5F5F5]">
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

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
              <div className="flex flex-wrap gap-2">
                {RESEARCH.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-white/10 bg-[#111111] px-3 py-1 font-mono text-[11px] text-[#F5F5F5]/85"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <a
                href="/certificates/icccis-ai-research-paper.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/20 bg-[#111111] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F5F5F5] transition hover:border-[#8B5CF6] hover:text-[#A78BFA]"
              >
                <FileText className="h-3.5 w-3.5" />
                View Certificate PDF
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </motion.article>

        {/* Education Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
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
                    <p className="text-xs text-[#929292] leading-relaxed max-w-2xl pt-1">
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

        {/* Integrated Certificate Showcase Portal */}
        <div id="certificates" className="scroll-mt-24 space-y-8 pt-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-t border-white/10 pt-10">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.24em] text-[#A78BFA]">
                <Award className="h-4 w-4" />
                <span>
                  <ScrambleLabel
                    text={`Credential Archive // ${CERTIFICATES.length} Verified`}
                    durationMs={520}
                  />
                </span>
              </div>
              <h3 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#F5F5F5]">
                <MaskedWordReveal text="Certificates & Credentials" stagger={0.055} />
              </h3>
              <p className="text-sm text-[#929292] max-w-2xl leading-relaxed">
                Synced directly from my{' '}
                <a
                  href={CERTIFICATE_PORTAL.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F5F5F5] underline decoration-white/25 underline-offset-4 transition hover:text-[#A78BFA]"
                >
                  certificate portal repository
                </a>
                . Click any credential to inspect the high-resolution image, PDF, or verification ID.
              </p>
            </div>

            <a
              href={CERTIFICATE_PORTAL.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] shrink-0 self-start lg:self-end items-center gap-2 rounded-full bg-[#F5F5F5] px-5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] font-medium text-[#050505] transition hover:bg-[#A78BFA]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
              <span>Open Standalone Portal</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter certificates by category">
            {CERTIFICATE_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              const count =
                category === 'All'
                  ? CERTIFICATES.length
                  : CERTIFICATES.filter((c) => c.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedCategory(category);
                    setShowAllCertificates(false);
                  }}
                  className={cn(
                    'inline-flex min-h-[36px] cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition',
                    isSelected
                      ? 'border-[#F5F5F5] bg-[#F5F5F5] text-[#050505] font-medium'
                      : 'border-white/15 bg-[#0A0A0A] text-[#929292] hover:border-[#8B5CF6]/60 hover:text-[#F5F5F5]'
                  )}
                >
                  <span>{category}</span>
                  <span
                    className={cn(
                      'text-[10px] tabular-nums',
                      isSelected ? 'text-[#050505]/65' : 'text-[#929292]/60'
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Responsive Certificate Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayedCertificates.map((cert, idx) => (
              <motion.article
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.42, delay: Math.min(idx * 0.04, 0.24) }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0A] transition duration-300 hover:border-[#8B5CF6]/55"
              >
                {/* Stretched semantic button for opening Lightbox Modal (zero nested anchors!) */}
                <button
                  type="button"
                  onClick={() => setActiveCertificate(cert)}
                  aria-label={`Inspect certificate: ${cert.title}`}
                  className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-inset"
                />

                {/* Preview Thumbnail */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#050505]">
                  <img
                    src={cert.image}
                    alt={`${cert.title} — ${cert.issuer}`}
                    loading="lazy"
                    className={cn(
                      'h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.035]',
                      cert.imageFit === 'contain' ? 'object-contain p-2 bg-[#0F0F13]' : 'object-cover'
                    )}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-full border border-white/15 bg-[#050505]/80 backdrop-blur-md px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#A78BFA]">
                      {cert.category}
                    </span>
                    {cert.featured && (
                      <span className="rounded-full border border-[#8B5CF6]/60 bg-[#050505]/85 backdrop-blur-md px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#A78BFA]">
                        Featured
                      </span>
                    )}
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#050505]/75 text-[#F5F5F5] backdrop-blur-md transition group-hover:border-[#8B5CF6] group-hover:bg-[#F5F5F5] group-hover:text-[#050505]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div className="space-y-1.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#929292]">
                      <time dateTime={cert.issuedAt}>
                        {formatCertificateDate(cert.issuedAt)}
                      </time>
                      {cert.credentialId ? ` · ID ${cert.credentialId.slice(0, 12)}` : ''}
                    </p>
                    <h4 className="font-display text-xl sm:text-2xl font-bold uppercase leading-[1.02] tracking-tight text-[#F5F5F5] transition-colors group-hover:text-[#A78BFA]">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-[#929292]">{cert.issuer}</p>
                  </div>

                  {/* Direct Verify / PDF Action Row (siblings at z-20) */}
                  <div className="relative z-20 flex flex-wrap items-center gap-2 pt-3 border-t border-white/10">
                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[30px] items-center gap-1 rounded-full bg-[#F5F5F5] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] font-medium text-[#050505] transition hover:bg-[#A78BFA]"
                      >
                        <ShieldCheck className="h-3 w-3" />
                        Verify
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    {cert.pdf && (
                      <a
                        href={cert.pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[30px] items-center gap-1 rounded-full border border-white/20 bg-[#111111] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F5F5F5] transition hover:border-[#8B5CF6] hover:text-[#A78BFA]"
                      >
                        <FileText className="h-3 w-3" />
                        PDF
                      </a>
                    )}
                    {!cert.verificationUrl && !cert.pdf && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#929292]">
                        Click to preview
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Show More / Show Less Toggle */}
          {visibleCertificates.length > INITIAL_VISIBLE_CERTS && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#929292]">
                Showing {displayedCertificates.length} of {visibleCertificates.length} verified credentials
              </span>
              <button
                type="button"
                onClick={() => setShowAllCertificates((prev) => !prev)}
                className="group inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-[#0A0A0A] px-5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F5F5] transition hover:border-[#8B5CF6] hover:bg-[#111111] hover:text-[#A78BFA]"
              >
                <span>
                  {showAllCertificates
                    ? 'Show Less'
                    : `Show More (+${remainingCount})`}
                </span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 text-[#A78BFA] transition-transform duration-300',
                    showAllCertificates && 'rotate-180'
                  )}
                />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Interactive High-Res Lightbox Modal */}
      <CertificateModal
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />
    </section>
  );
};

export default Research;
