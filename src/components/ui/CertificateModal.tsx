import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  FileText,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CERTIFICATE_PORTAL,
  formatCertificateDate,
  type Certificate,
} from '@/data/certificates';

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  certificate,
  onClose,
}) => {
  const [copiedId, setCopiedId] = useState(false);

  useEffect(() => {
    setCopiedId(false);
    if (!certificate) return;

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
  }, [certificate, onClose]);

  const handleCopyId = async () => {
    if (!certificate?.credentialId) return;
    try {
      await navigator.clipboard.writeText(certificate.credentialId);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const modalNode = (
    <AnimatePresence>
      {certificate && (
        <motion.div
          key="cert-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] isolate flex items-center justify-center bg-black/88 backdrop-blur-md p-3 sm:p-6 md:p-10 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          <motion.div
            key={certificate.id}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0A0A0A] text-[#F5F5F5] shadow-[0_40px_120px_rgba(0,0,0,0.95)]"
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-5 sm:px-7 py-4 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/10">
              <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-[#929292]">
                <Award className="h-3.5 w-3.5 text-[#A78BFA]" />
                <span className="text-[#A78BFA]">{certificate.category}</span>
                <span className="text-white/25">/</span>
                <time dateTime={certificate.issuedAt}>
                  {formatCertificateDate(certificate.issuedAt)}
                </time>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#111111] px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider text-[#F5F5F5] transition hover:border-[#8B5CF6]/70 hover:text-[#A78BFA]"
              >
                Close
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* High-Resolution Certificate Image Preview */}
            <div className="relative bg-[#050505] border-b border-white/10 p-4 sm:p-6 md:p-8">
              <div className="mx-auto flex max-h-[50vh] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0F0F13]">
                <img
                  src={certificate.image}
                  alt={`${certificate.title} — ${certificate.issuer}`}
                  className="max-h-[50vh] w-full object-contain"
                />
              </div>
            </div>

            {/* Details & Actions */}
            <div className="p-5 sm:p-8 space-y-6">
              <div className="space-y-2.5">
                {certificate.highlight && (
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A78BFA]">
                    {certificate.highlight}
                  </p>
                )}
                <h3
                  id="cert-modal-title"
                  className="font-display text-3xl sm:text-4xl font-bold uppercase leading-[0.96] tracking-tight text-[#F5F5F5]"
                >
                  {certificate.title}
                </h3>
                <p className="text-sm text-[#F5F5F5]/85">{certificate.issuer}</p>
              </div>

              <p className="text-sm text-[#929292] leading-relaxed">{certificate.description}</p>

              {/* Credential ID Copy Box */}
              {certificate.credentialId && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#050505] px-4 py-3">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#929292]">
                      Credential ID
                    </p>
                    <p className="font-mono text-xs sm:text-sm text-[#F5F5F5] break-all mt-0.5">
                      {certificate.credentialId}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyId}
                    className="inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-[#111111] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F5F5F5] transition hover:border-[#8B5CF6]"
                  >
                    {copiedId ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#A78BFA]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#929292]" />
                        Copy ID
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {certificate.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-[#111111] px-3 py-1 font-mono text-[11px] text-[#A78BFA]"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-white/10">
                <div className="flex flex-wrap items-center gap-2.5">
                  {certificate.verificationUrl && (
                    <a
                      href={certificate.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#F5F5F5] px-5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] font-medium text-[#050505] transition hover:bg-[#A78BFA]"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      Verify Credential
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {certificate.pdf && (
                    <a
                      href={certificate.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/20 bg-[#111111] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F5F5] transition hover:border-[#8B5CF6] hover:text-[#A78BFA]"
                    >
                      <FileText className="h-4 w-4" />
                      Open PDF
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <a
                  href={CERTIFICATE_PORTAL.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#929292] transition hover:text-[#A78BFA]"
                >
                  Standalone Portal
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return typeof document !== 'undefined' ? createPortal(modalNode, document.body) : null;
};

export default CertificateModal;
