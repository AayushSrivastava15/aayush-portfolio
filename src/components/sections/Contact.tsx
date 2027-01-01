import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';
import {
  BlurWordReveal,
  CRTGlitchText,
  MaskedWordReveal,
  ScrambleLabel,
} from '@/components/ui/AnimatedText';
import { PROFILE } from '@/data/portfolio';

interface ContactProps {
  onOpenResume: () => void;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const Contact: React.FC<ContactProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState(''); // Honeypot
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [feedback, setFeedback] = useState('');
  const warmedRef = useRef(false);

  const webhookConfigured = Boolean(PROFILE.contactWebhookUrl);

  const warmUpEndpoint = () => {
    if (!webhookConfigured || warmedRef.current) return;
    warmedRef.current = true;
    // Non-blocking warm-up ping while the visitor fills out the form
    fetch(PROFILE.contactWebhookUrl, {
      method: 'GET',
      mode: 'no-cors',
      cache: 'no-store',
    }).catch(() => {});
  };

  const buildMailtoHref = () => {
    const resolvedSubject =
      subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`;
    const bodyParts = [
      senderName.trim() ? `Hi Aayush,\n\nI'm ${senderName.trim()}.` : 'Hi Aayush,',
      senderEmail.trim() ? `Reply email: ${senderEmail.trim()}` : '',
      '',
      message.trim(),
    ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));

    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      resolvedSubject
    )}&body=${encodeURIComponent(bodyParts.join('\n'))}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback('');

    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setStatus('error');
      setFeedback('Please enter your name.');
      return;
    }

    if (!trimmedEmail || !EMAIL_RE.test(trimmedEmail)) {
      setStatus('error');
      setFeedback('Please enter a valid email address so I can reply.');
      return;
    }

    if (!trimmedMessage) {
      setStatus('error');
      setFeedback('Please write a short message before sending.');
      return;
    }

    if (!webhookConfigured) {
      setStatus('error');
      setFeedback('Unable to send right now. Please try again or email me directly below.');
      return;
    }

    setStatus('submitting');

    try {
      // Using text/plain avoids CORS preflight OPTIONS failure on Google Apps Script Web Apps
      const response = await fetch(PROFILE.contactWebhookUrl, {
        method: 'POST',
        keepalive: true,
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
          companyWebsite,
          source: typeof window !== 'undefined' ? window.location.origin : 'Portfolio',
        }),
      });

      if (!response.ok) {
        throw new Error('Unable to send right now.');
      }

      let data: { ok?: boolean; error?: string } | null = null;
      try {
        data = (await response.json()) as { ok?: boolean; error?: string };
      } catch {
        throw new Error('Unable to send right now.');
      }

      if (!data?.ok) {
        throw new Error(data?.error || 'Unable to send right now.');
      }

      setStatus('success');
      setFeedback("Thanks for reaching out. I've received your message and will get back to you soon.");
      setSenderName('');
      setSenderEmail('');
      setSubject('');
      setMessage('');
      setCompanyWebsite('');
    } catch {
      setStatus('error');
      setFeedback('Unable to send right now. Please try again or email me directly below.');
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative bg-[#09090D] border-t border-white/[0.12] py-20 sm:py-28 md:py-32 scroll-mt-16 overflow-hidden"
    >
      {/* Restrained Violet Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 h-[480px] w-[480px] rounded-full blur-3xl opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.28) 0%, rgba(139,92,246,0.04) 55%, rgba(9,9,13,0) 75%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Closing Editorial Statement */}
          <div className="lg:col-span-7 space-y-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#C4B5FD]">
              <ScrambleLabel text="06 / Contact" durationMs={460} />
            </p>
            <h2 className="font-display font-bold uppercase text-[#E8EAF0] text-[clamp(3.1rem,7.2vw,6.2rem)] leading-[0.89] tracking-[-0.02em]">
              <span className="block">
                <MaskedWordReveal text="Have an idea" stagger={0.06} />
              </span>
              <span className="block">
                <CRTGlitchText
                  text="worth building?"
                  strong
                  className="editorial-sheen"
                />
                <span className="terminal-cursor" aria-hidden="true" />
              </span>
            </h2>
            <p className="text-base sm:text-lg text-[#B8BCC8] leading-[1.68] max-w-xl">
              <BlurWordReveal
                text="I'm always interested in engineering challenges, innovative products and opportunities to build meaningful software."
                stagger={0.024}
                delay={0.18}
              />
            </p>

            {/* Primary Email & Quick Copy */}
            <address className="not-italic space-y-3 pt-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#989DAE]">
                Direct Email
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-base sm:text-2xl font-medium text-[#E8EAF0] underline decoration-white/30 underline-offset-8 transition hover:text-[#C4B5FD] hover:decoration-[#8B5CF6] break-words"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 bg-[#101118] px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-[#E8EAF0] transition hover:border-[#8B5CF6]/70"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C4B5FD]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#989DAE]" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </address>

            {/* Links Row */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <MagneticButton>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#101118] px-5 py-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#E8EAF0] transition hover:border-[#8B5CF6] hover:bg-[#171923]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#C4B5FD]" />
                  <span>Download Resume</span>
                </button>
              </MagneticButton>

              {PROFILE.links.github && (
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#101118] px-5 py-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#E8EAF0] transition hover:border-[#8B5CF6]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              {PROFILE.links.linkedin && (
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#101118] px-5 py-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#E8EAF0] transition hover:border-[#8B5CF6]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Right Direct Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            onFocus={warmUpEndpoint}
            noValidate
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 rounded-2xl border border-white/15 bg-[#101118] p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.12] pb-4">
              <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-[#E8EAF0]">
                <Mail className="h-4 w-4 text-[#C4B5FD]" />
                <span>Send a Message</span>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#989DAE]">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    webhookConfigured ? 'bg-[#8B5CF6] animate-pulse' : 'bg-white/30'
                  }`}
                />
                Direct Inbox
              </span>
            </div>

            {/* Anti-spam honeypot field */}
            <input
              type="text"
              name="companyWebsite"
              tabIndex={-1}
              autoComplete="off"
              value={companyWebsite}
              onChange={(e) => setCompanyWebsite(e.target.value)}
              aria-hidden="true"
              className="hidden"
            />

            <div className="space-y-1.5">
              <label
                htmlFor="contact-name"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#B8BCC8]"
              >
                Your Name <span className="text-[#C4B5FD]">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={senderName}
                onChange={(e) => {
                  setSenderName(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Priya Verma"
                className="w-full rounded-xl border border-white/15 bg-[#0C0D14] px-4 py-3 text-sm text-[#E8EAF0] placeholder:text-[#7E8496] focus:border-[#8B5CF6] focus:outline-none transition"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-email"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#B8BCC8]"
              >
                Your Email <span className="text-[#C4B5FD]">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={senderEmail}
                onChange={(e) => {
                  setSenderEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="priya@company.com"
                className="w-full rounded-xl border border-white/15 bg-[#0C0D14] px-4 py-3 text-sm text-[#E8EAF0] placeholder:text-[#7E8496] focus:border-[#8B5CF6] focus:outline-none transition"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-subject"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#B8BCC8]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Backend role / AI project collaboration"
                className="w-full rounded-xl border border-white/15 bg-[#0C0D14] px-4 py-3 text-sm text-[#E8EAF0] placeholder:text-[#7E8496] focus:border-[#8B5CF6] focus:outline-none transition"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#B8BCC8]"
              >
                Message <span className="text-[#C4B5FD]">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Share a quick overview of what you're building..."
                className="w-full resize-none rounded-xl border border-white/15 bg-[#0C0D14] px-4 py-3 text-sm text-[#E8EAF0] placeholder:text-[#7E8496] focus:border-[#8B5CF6] focus:outline-none transition"
              />
            </div>

            {/* Verified Status Feedback */}
            <AnimatePresence mode="wait">
              {status === 'success' && (
                <motion.div
                  key="contact-success"
                  role="status"
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-xl border border-[#8B5CF6]/45 bg-[#8B5CF6]/15 p-4 space-y-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#C4B5FD] shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-[#E8EAF0]">
                          Message sent — thank you!
                        </p>
                        <p className="text-xs text-[#D1D5E2] leading-[1.6]">{feedback}</p>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('idle');
                      setFeedback('');
                    }}
                    className="ml-6 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C4B5FD] underline underline-offset-4 transition hover:text-[#E8EAF0]"
                  >
                    Send another
                  </button>
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div
                  key="contact-error"
                  role="alert"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-2.5 rounded-xl border border-white/20 bg-[#171923] px-4 py-3 text-xs text-[#E8EAF0] leading-[1.6]"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="h-4 w-4 text-[#C4B5FD] shrink-0 mt-0.5" />
                    <span>{feedback}</span>
                  </div>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C4B5FD] underline underline-offset-4 hover:text-[#E8EAF0]"
                  >
                    Send via Email Client instead
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-[#E8EAF0] px-6 py-3.5 text-xs font-mono uppercase tracking-[0.2em] font-medium text-[#09090D] transition hover:bg-[#C4B5FD] disabled:opacity-65 disabled:cursor-not-allowed"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>

            <p className="text-xs text-[#989DAE] leading-[1.6]">
              Typical response time is within 24 hours. Prefer email directly? Write to{' '}
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-[#D1D5E2] underline decoration-white/30 underline-offset-4 hover:text-[#C4B5FD]"
              >
                {PROFILE.email}
              </a>
              .
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
