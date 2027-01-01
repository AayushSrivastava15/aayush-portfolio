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
      className="relative bg-[#09090D] border-t border-white/[0.12] py-16 sm:py-24 md:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10 space-y-16 sm:space-y-24">
        {/* Heading */}
        <div className="space-y-3 border-b border-white/[0.12] pb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#C4B5FD]">
            <ScrambleLabel text="05 / Research & Credentials" durationMs={540} />
          </p>
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold uppercase leading-[0.88] tracking-tight text-[#E8EAF0]">
            <MaskedWordReveal text="Academic & Research" stagger={0.06} />
          </h2>
        </div>

        {/* Conference Research Feature */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-2xl border border-white/15 bg-[#101118]"
        >
          <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto min-h-[260px] bg-[#09090D] overflow-hidden border-b lg:border-b-0 lg:border-r border-white/[0.12]">
            <img
              src={RESEARCH.artwork}
              alt={RESEARCH.artworkAlt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101118]/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/15 bg-[#09090D]/88 backdrop-blur-md px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C4B5FD]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>{RESEARCH.format}</span>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C4B5FD]">
                {RESEARCH.venue}
              </p>
              <h3 className="font-display text-3xl sm:text-4xl md:text-[2.7rem] font-bold uppercase leading-[0.98] tracking-tight text-[#E8EAF0]">
                &ldquo;{RESEARCH.title}&rdquo;
              </h3>
              <p className="text-sm sm:text-base text-[#B8BCC8] leading-[1.68]">
                {RESEARCH.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.12]">
              <div className="flex flex-wrap gap-2">
                {RESEARCH.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-white/[0.12] bg-[#171923] px-3 py-1 font-mono text-[11px] text-[#D8DCE8]"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <a
                href="/certificates/icccis-ai-research-paper.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/20 bg-[#171923] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#E8EAF0] transition hover:border-[#8B5CF6] hover:text-[#C4B5FD]"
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
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-[#989DAE]">
            <GraduationCap className="h-4 w-4 text-[#C4B5FD]" />
            <span>Education</span>
          </div>

          <div className="divide-y divide-white/[0.12] border-t border-b border-white/[0.12]">
            {EDUCATION.map((item) => (
              <div
                key={item.degree}
                className="py-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#E8EAF0]">
                    {item.degree}
                  </h3>
                  <p className="text-sm text-[#D1D5E2]">{item.institution}</p>
                  <time className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#989DAE]">
                    {item.period}
                  </time>
                  {item.note && (
                    <p className="text-xs text-[#B8BCC8] leading-[1.65] max-w-2xl pt-1">
                      {item.note}
                    </p>
                  )}
                </div>
                <div className="shrink-0 sm:text-right">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#989DAE]">
                    {item.scoreLabel}
                  </p>
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#C4B5FD] leading-none mt-1">
                    {item.scoreValue}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Integrated Certificate Showcase Portal */}
        <div id="certificates" className="scroll-mt-24 space-y-8 pt-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-t border-white/[0.12] pt-10">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.24em] text-[#C4B5FD]">
                <Award className="h-4 w-4" />
                <span>
                  <ScrambleLabel
                    text={`Credential Archive // ${CERTIFICATES.length} Verified`}
                    durationMs={520}
                  />
                </span>
              </div>
              <h3 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#E8EAF0]">
                <MaskedWordReveal text="Certificates & Credentials" stagger={0.055} />
              </h3>
              <p className="text-sm text-[#B8BCC8] max-w-2xl leading-[1.65]">
                Synced directly from my{' '}
                <a
                  href={CERTIFICATE_PORTAL.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E8EAF0] underline decoration-white/30 underline-offset-4 transition hover:text-[#C4B5FD]"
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
              className="inline-flex min-h-[40px] shrink-0 self-start lg:self-end items-center gap-2 rounded-full bg-[#E8EAF0] px-5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] font-medium text-[#09090D] transition hover:bg-[#C4B5FD]"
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
                      ? 'border-[#E8EAF0] bg-[#E8EAF0] text-[#09090D] font-medium'
                      : 'border-white/15 bg-[#101118] text-[#B8BCC8] hover:border-[#8B5CF6]/60 hover:text-[#E8EAF0]'
                  )}
                >
                  <span>{category}</span>
                  <span
                    className={cn(
                      'text-[11px] tabular-nums',
                      isSelected ? 'text-[#09090D]/75' : 'text-[#989DAE]'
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
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#101118] transition duration-300 hover:border-[#8B5CF6]/55"
              >
                {/* Stretched semantic button for opening Lightbox Modal (zero nested anchors!) */}
                <button
                  type="button"
                  onClick={() => setActiveCertificate(cert)}
                  aria-label={`Inspect certificate: ${cert.title}`}
                  className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-inset"
                />

                {/* Preview Thumbnail */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.12] bg-[#09090D]">
                  <img
                    src={cert.image}
                    alt={`${cert.title} — ${cert.issuer}`}
                    loading="lazy"
                    className={cn(
                      'h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.035]',
                      cert.imageFit === 'contain' ? 'object-contain p-2 bg-[#171923]' : 'object-cover'
                    )}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101118]/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-full border border-white/20 bg-[#09090D]/90 backdrop-blur-md px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C4B5FD]">
                      {cert.category}
                    </span>
                    {cert.featured && (
                      <span className="rounded-full border border-[#8B5CF6]/60 bg-[#09090D]/90 backdrop-blur-md px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#C4B5FD]">
                        Featured
                      </span>
                    )}
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#09090D]/85 text-[#E8EAF0] backdrop-blur-md transition group-hover:border-[#8B5CF6] group-hover:bg-[#E8EAF0] group-hover:text-[#09090D]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#989DAE]">
                      <time dateTime={cert.issuedAt}>
                        {formatCertificateDate(cert.issuedAt)}
                      </time>
                      {cert.credentialId ? ` · ID ${cert.credentialId.slice(0, 12)}` : ''}
                    </p>
                    <h4 className="font-display text-xl sm:text-2xl font-bold uppercase leading-[1.02] tracking-tight text-[#E8EAF0] transition-colors group-hover:text-[#C4B5FD]">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-[#B8BCC8]">{cert.issuer}</p>
                  </div>

                  {/* Direct Verify / PDF Action Row (siblings at z-20) */}
                  <div className="relative z-20 flex flex-wrap items-center gap-2 pt-3 border-t border-white/[0.12]">
                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Verify ${cert.title} credential`}
                        className="inline-flex min-h-[30px] items-center gap-1 rounded-full bg-[#E8EAF0] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] font-medium text-[#09090D] transition hover:bg-[#C4B5FD]"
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
                        aria-label={`Open PDF for ${cert.title}`}
                        className="inline-flex min-h-[30px] items-center gap-1 rounded-full border border-white/20 bg-[#171923] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#E8EAF0] transition hover:border-[#8B5CF6] hover:text-[#C4B5FD]"
                      >
                        <FileText className="h-3 w-3" />
                        PDF
                      </a>
                    )}
                    {!cert.verificationUrl && !cert.pdf && (
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#989DAE]">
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
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B8BCC8]">
                Showing {displayedCertificates.length} of {visibleCertificates.length} verified credentials
              </span>
              <button
                type="button"
                onClick={() => setShowAllCertificates((prev) => !prev)}
                className="group inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-[#101118] px-5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#E8EAF0] transition hover:border-[#8B5CF6] hover:bg-[#171923] hover:text-[#C4B5FD]"
              >
                <span>
                  {showAllCertificates
                    ? 'Show Less'
                    : `Show More (+${remainingCount})`}
                </span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 text-[#C4B5FD] transition-transform duration-300',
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
