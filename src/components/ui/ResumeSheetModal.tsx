import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  RESEARCH,
  SKILL_GROUPS,
} from '@/data/portfolio';

interface ResumeSheetModalProps {
  open: boolean;
  onClose: () => void;
}

function buildPlainTextResume(): string {
  const lines: string[] = [
    PROFILE.name.toUpperCase(),
    PROFILE.roleLine,
    `${PROFILE.email} | ${PROFILE.location}`,
    '',
    'SUMMARY',
    PROFILE.intro,
    '',
    'EXPERIENCE',
    ...EXPERIENCES.flatMap((exp) => [
      `${exp.role} — ${exp.company} (${exp.period})`,
      `Tech: ${exp.technologies.join(', ')}`,
      ...exp.achievements.map((a) => `  - ${a}`),
      '',
    ]),
    'SELECTED PROJECTS',
    ...PROJECTS.flatMap((proj) => [
      `${proj.title} | ${proj.stack.join(', ')}`,
      `  ${proj.tagline}`,
      ...proj.features.map((f) => `  - ${f}`),
      '',
    ]),
    'EDUCATION',
    ...EDUCATION.map(
      (ed) => `${ed.degree} — ${ed.institution} (${ed.period}) | ${ed.scoreLabel}: ${ed.scoreValue}`
    ),
    '',
    'RESEARCH',
    `${RESEARCH.title}`,
    `${RESEARCH.venue} (${RESEARCH.format})`,
    '',
    'TECHNICAL SKILLS',
    ...SKILL_GROUPS.map((g) => `${g.label}: ${g.items.map((i) => i.name).join(', ')}`),
    '',
    'CERTIFICATIONS & ASSESSMENTS',
    ...CERTIFICATIONS.map((c) => `  - ${c.title} (${c.issuer})`),
  ];

  return lines.join('\n');
}

export const ResumeSheetModal: React.FC<ResumeSheetModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    const prevPadding = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPadding;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleDownloadTxt = () => {
    const content = buildPlainTextResume();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Aayush_Srivastava_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  const modalNode = (
    <AnimatePresence>
      {open && (
        <motion.div
          key="resume-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] isolate flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0A0A0A] text-[#F5F5F5] shadow-[0_40px_120px_rgba(0,0,0,0.95)]"
          >
            {/* Action Toolbar */}
            <div className="no-print sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/10">
              <div>
                <h3 id="resume-modal-title" className="text-sm font-mono uppercase tracking-[0.18em] text-[#A78BFA]">
                  Curriculum Vitae · Print Ready
                </h3>
                <p className="text-xs text-[#929292] mt-0.5">
                  Save directly as PDF via browser print dialog or export plain text.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F5] px-4 py-2 text-xs font-mono uppercase tracking-wider text-[#050505] font-medium transition hover:bg-[#A78BFA]"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111111] px-4 py-2 text-xs font-mono uppercase tracking-wider text-[#F5F5F5] transition hover:border-[#8B5CF6]/70"
                >
                  <Download className="w-3.5 h-3.5" />
                  .TXT
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 bg-[#111111] text-[#F5F5F5] transition hover:border-[#8B5CF6]/70 hover:text-[#A78BFA]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Print-optimized Sheet */}
            <div
              id="resume-print-sheet"
              className="p-6 sm:p-10 space-y-6 bg-[#0F0F12] text-[#F5F5F5] print:bg-white print:text-black"
            >
              <header className="border-b border-white/15 pb-5 print:border-black/20">
                <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight">
                  {PROFILE.name}
                </h2>
                <p className="text-sm text-[#A78BFA] print:text-black/80 mt-1">{PROFILE.roleLine}</p>
                <p className="text-xs font-mono text-[#929292] print:text-black/70 mt-2">
                  {PROFILE.email} · {PROFILE.location}
                </p>
              </header>

              <section className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#A78BFA] print:text-black">
                  Experience
                </h4>
                <div className="space-y-4">
                  {EXPERIENCES.map((exp) => (
                    <div key={exp.id} className="space-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-sm">
                          {exp.role} · <span className="font-normal text-[#F5F5F5]/80 print:text-black/80">{exp.company}</span>
                        </p>
                        <span className="text-xs font-mono text-[#929292] print:text-black/70">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="list-disc pl-5 space-y-1 text-xs text-[#F5F5F5]/80 print:text-black/80 leading-relaxed">
                        {exp.achievements.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#A78BFA] print:text-black">
                  Selected Projects
                </h4>
                <div className="space-y-3">
                  {PROJECTS.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-sm">{proj.title}</p>
                        <span className="text-[11px] font-mono text-[#929292] print:text-black/70">
                          {proj.stack.join(' · ')}
                        </span>
                      </div>
                      <p className="text-xs text-[#F5F5F5]/80 print:text-black/80 mt-0.5 leading-relaxed">
                        {proj.tagline}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
                <section className="space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#A78BFA] print:text-black">
                    Education
                  </h4>
                  <div className="space-y-2 text-xs">
                    {EDUCATION.map((ed) => (
                      <div key={ed.degree}>
                        <p className="font-semibold">{ed.degree}</p>
                        <p className="text-[#929292] print:text-black/70">
                          {ed.institution} · {ed.period} · {ed.scoreLabel} {ed.scoreValue}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#A78BFA] print:text-black">
                    Research &amp; Certifications
                  </h4>
                  <div className="space-y-2 text-xs">
                    <div>
                      <p className="font-semibold">{RESEARCH.title}</p>
                      <p className="text-[#929292] print:text-black/70">{RESEARCH.venue}</p>
                    </div>
                    <ul className="list-disc pl-4 space-y-0.5 text-[#F5F5F5]/80 print:text-black/80">
                      {CERTIFICATIONS.map((c) => (
                        <li key={c.title}>
                          {c.title} — {c.issuer}
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </div>

              <section className="space-y-2 pt-1">
                <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#A78BFA] print:text-black">
                  Technical Skills
                </h4>
                <div className="space-y-1 text-xs text-[#F5F5F5]/85 print:text-black/80 leading-relaxed">
                  {SKILL_GROUPS.map((group) => (
                    <p key={group.id}>
                      <span className="font-semibold text-[#F5F5F5] print:text-black">
                        {group.shortLabel}:
                      </span>{' '}
                      {group.items.map((item) => item.name).join(', ')}
                    </p>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return typeof document !== 'undefined' ? createPortal(modalNode, document.body) : null;
};

export default ResumeSheetModal;
