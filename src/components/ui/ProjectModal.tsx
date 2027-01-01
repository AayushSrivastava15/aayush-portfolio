import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Mail, X } from 'lucide-react';
import { PROFILE, type ProjectItem } from '@/data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;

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
  }, [project, onClose]);

  const modalNode = (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] isolate flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 md:p-10 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#101118] text-[#E8EAF0] shadow-[0_40px_120px_rgba(0,0,0,0.9)]"
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-8 py-4 bg-[#101118]/95 backdrop-blur-md border-b border-white/[0.12]">
              <div className="flex items-center gap-3 text-xs font-mono tracking-widest uppercase text-[#989DAE]">
                <span className="text-[#C4B5FD]">CASE {project.index}</span>
                <span className="w-1 h-1 rounded-full bg-white/30" />
                <span>{project.category}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#171923] px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider text-[#E8EAF0] transition hover:border-[#8B5CF6]/70 hover:text-[#C4B5FD]"
              >
                Close
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Header Banner (Artwork when available, Obsidian Typographic Header otherwise) */}
            {project.artwork ? (
              <div className="relative aspect-[16/9] max-h-[340px] w-full overflow-hidden bg-[#09090D] border-b border-white/[0.12]">
                <img
                  src={project.artwork}
                  alt={project.artworkAlt ?? project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101118] via-transparent to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 sm:left-8 sm:right-8">
                  <h3
                    id="project-modal-title"
                    className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase leading-[0.94] tracking-tight text-[#E8EAF0]"
                  >
                    {project.title}
                  </h3>
                </div>
              </div>
            ) : (
              <div className="relative overflow-hidden bg-[#09090D] border-b border-white/[0.12] px-6 sm:px-8 pt-12 pb-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full blur-3xl opacity-35"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(139,92,246,0.3) 0%, rgba(139,92,246,0.04) 55%, rgba(9,9,13,0) 75%)',
                  }}
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 obsidian-grain opacity-25" />
                <div className="relative z-10 space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C4B5FD]">
                    GitHub Repository // @AayushSrivastava15
                  </p>
                  <h3
                    id="project-modal-title"
                    className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase leading-[0.94] tracking-tight text-[#E8EAF0]"
                  >
                    {project.title}
                  </h3>
                </div>
              </div>
            )}

            {/* Case Study Body */}
            <div className="p-6 sm:p-8 space-y-8">
              <p className="text-base sm:text-lg text-[#E8EAF0] leading-[1.68] max-w-3xl">
                {project.tagline}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/[0.12] bg-[#171923] px-3 py-1 text-xs font-mono text-[#C4B5FD]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Problem & Architecture */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-white/[0.12]">
                <div className="space-y-2.5">
                  <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#989DAE]">
                    Problem Solved
                  </h4>
                  <p className="text-sm leading-[1.68] text-[#B8BCC8]">{project.problem}</p>
                </div>
                <div className="space-y-2.5">
                  <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#989DAE]">
                    System Architecture
                  </h4>
                  <p className="text-sm leading-[1.68] text-[#B8BCC8]">
                    {project.architectureSummary}
                  </p>
                </div>
              </div>

              {/* Engineering Decisions */}
              <div className="space-y-3 pt-2 border-t border-white/[0.12]">
                <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#989DAE]">
                  Key Engineering Decisions
                </h4>
                <ul className="space-y-2.5">
                  {project.engineeringDecisions.map((decision) => (
                    <li
                      key={decision}
                      className="flex items-start gap-3 text-sm text-[#D1D5E2] leading-[1.68]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8B5CF6] shrink-0" />
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Feature List */}
              <div className="space-y-3 pt-2 border-t border-white/[0.12]">
                <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#989DAE]">
                  Core Capabilities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2.5 rounded-xl border border-white/[0.12] bg-[#171923]/85 px-3.5 py-2.5 text-sm text-[#D1D5E2]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#C4B5FD] shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/[0.12]">
                <div className="flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#E8EAF0] px-5 py-2.5 text-xs font-mono uppercase tracking-wider text-[#09090D] font-medium transition hover:bg-[#C4B5FD]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
                      Live Demo
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#171923] px-5 py-2.5 text-xs font-mono uppercase tracking-wider text-[#E8EAF0] transition hover:border-[#8B5CF6] hover:text-[#C4B5FD]"
                    >
                      <Github className="w-4 h-4" />
                      GitHub Repo
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {!project.githubUrl && !project.liveUrl && (
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                        `Architecture Walkthrough Request — ${project.title}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#E8EAF0] px-5 py-2.5 text-xs font-mono uppercase tracking-wider text-[#09090D] font-medium transition hover:bg-[#C4B5FD]"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Request Walkthrough
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] font-mono text-[#989DAE] underline decoration-white/25 underline-offset-4 transition hover:text-[#C4B5FD]"
                  >
                    {project.githubUrl.replace('https://', '')}
                  </a>
                ) : (
                  <span className="text-[11px] font-mono text-[#989DAE]">
                    Press ESC to close
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return typeof document !== 'undefined' ? createPortal(modalNode, document.body) : null;
};

export default ProjectModal;
