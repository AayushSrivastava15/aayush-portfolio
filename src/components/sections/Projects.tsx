import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { CRTGlitchText, MaskedWordReveal, ScrambleLabel } from '@/components/ui/AnimatedText';
import { GITHUB_PROJECTS, PROFILE, PROJECTS, type ProjectItem } from '@/data/portfolio';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [featured, second, third] = PROJECTS;

  return (
    <section
      id="work"
      className="relative bg-[#050505] border-t border-white/10 py-20 sm:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10 space-y-16 sm:space-y-24">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8"
        >
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#A78BFA]">
              <ScrambleLabel text="02 / Selected Work" durationMs={480} />
            </p>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase leading-[0.88] tracking-tight text-[#F5F5F5]">
              <CRTGlitchText text="Featured" pattern="scan" className="mr-3" />
              <span className="editorial-outline cursor-default">Projects</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#929292] max-w-md leading-relaxed">
            Verified builds pulled directly from{' '}
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="text-[#F5F5F5] underline decoration-white/25 underline-offset-4 transition hover:text-[#A78BFA] hover:decoration-[#8B5CF6]"
            >
              @AayushSrivastava15
            </a>{' '}
            across hybrid RAG, multi-tenant SaaS, full-stack web and agentic AI.
          </p>
        </motion.div>

        {/* Project 01: Full-Width Featured Composition */}
        {featured && (
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => onSelectProject(featured)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(featured);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`Open case study for ${featured.title}`}
            className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0A] transition duration-500 hover:border-[#8B5CF6]/55"
          >
            <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden bg-[#050505]">
              {featured.artwork && (
                <img
                  src={featured.artwork}
                  alt={featured.artworkAlt ?? featured.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/35 to-transparent" />
              <div className="absolute top-5 left-5 sm:top-7 sm:left-7 flex items-center gap-3 rounded-full border border-white/15 bg-[#050505]/75 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.2em] text-[#A78BFA]">
                <span>{featured.index}</span>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span className="text-[#F5F5F5]/85">{featured.category}</span>
              </div>
              <div className="absolute top-5 right-5 sm:top-7 sm:right-7 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#050505]/75 text-[#F5F5F5] backdrop-blur-md transition duration-300 group-hover:border-[#8B5CF6] group-hover:bg-[#F5F5F5] group-hover:text-[#050505]">
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-8 md:p-10 items-end">
              <div className="lg:col-span-7 space-y-4">
                <h3 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase leading-[0.9] tracking-tight text-[#F5F5F5] transition-colors group-hover:text-[#A78BFA]">
                  {featured.title}
                </h3>
                <p className="text-sm sm:text-base text-[#929292] leading-relaxed max-w-2xl">
                  {featured.tagline}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F5F5F5] transition group-hover:text-[#A78BFA]">
                    Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                  {featured.githubUrl && (
                    <a
                      href={featured.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#111111] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F5F5] transition hover:border-[#8B5CF6] hover:text-[#A78BFA]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                  {featured.liveUrl && (
                    <a
                      href={featured.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F5] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] font-medium text-[#050505] transition hover:bg-[#A78BFA]"
                    >
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
              <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2">
                {featured.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-[#111111] px-3 py-1 text-[11px] font-mono text-[#F5F5F5]/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        )}

        {/* Project 02: Asymmetric Visual Left */}
        {second && (
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => onSelectProject(second)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(second);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`Open case study for ${second.title}`}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center cursor-pointer"
          >
            <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0A] transition duration-500 group-hover:border-[#8B5CF6]/55">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#050505]">
                {second.artwork && (
                  <img
                    src={second.artwork}
                    alt={second.artworkAlt ?? second.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                )}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em]">
                <span className="text-[#A78BFA]">{second.index}</span>
                <span className="h-px w-8 bg-white/20" />
                <span className="text-[#929292]">{second.category}</span>
              </div>
              <h3 className="font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.9] tracking-tight text-[#F5F5F5] transition-colors group-hover:text-[#A78BFA]">
                {second.title}
              </h3>
              <p className="text-sm sm:text-base text-[#929292] leading-relaxed">
                {second.tagline}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {second.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-[#0A0A0A] px-3 py-1 text-[11px] font-mono text-[#F5F5F5]/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F5F5F5] transition group-hover:text-[#A78BFA]">
                  Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
                {second.githubUrl && (
                  <a
                    href={second.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0A0A0A] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F5F5] transition hover:border-[#8B5CF6] hover:text-[#A78BFA]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                )}
                {second.liveUrl && (
                  <a
                    href={second.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F5] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] font-medium text-[#050505] transition hover:bg-[#A78BFA]"
                  >
                    Live Demo
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        )}

        {/* Project 03: Asymmetric Visual Right */}
        {third && (
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => onSelectProject(third)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(third);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`Open case study for ${third.title}`}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center cursor-pointer"
          >
            <div className="lg:col-span-5 order-2 lg:order-1 space-y-5">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em]">
                <span className="text-[#A78BFA]">{third.index}</span>
                <span className="h-px w-8 bg-white/20" />
                <span className="text-[#929292]">{third.category}</span>
              </div>
              <h3 className="font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.9] tracking-tight text-[#F5F5F5] transition-colors group-hover:text-[#A78BFA]">
                {third.title}
              </h3>
              <p className="text-sm sm:text-base text-[#929292] leading-relaxed">
                {third.tagline}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {third.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-[#0A0A0A] px-3 py-1 text-[11px] font-mono text-[#F5F5F5]/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F5F5F5] transition group-hover:text-[#A78BFA]">
                  Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
                {third.githubUrl && (
                  <a
                    href={third.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0A0A0A] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F5F5] transition hover:border-[#8B5CF6] hover:text-[#A78BFA]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                )}
                {third.liveUrl && (
                  <a
                    href={third.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F5] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] font-medium text-[#050505] transition hover:bg-[#A78BFA]"
                  >
                    Live Demo
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0A] transition duration-500 group-hover:border-[#8B5CF6]/55">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#050505]">
                {third.artwork && (
                  <img
                    src={third.artwork}
                    alt={third.artworkAlt ?? third.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                )}
              </div>
            </div>
          </motion.article>
        )}

        {/* Additional Working GitHub Builds (04–09) */}
        <div className="pt-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-white/10 pt-10">
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#A78BFA]">
                <ScrambleLabel text="More From GitHub // @AayushSrivastava15" durationMs={520} />
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#F5F5F5]">
                <MaskedWordReveal text="More Working Builds" stagger={0.055} />
              </h3>
            </div>
            <a
              href={`${PROFILE.links.github}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 self-start sm:self-end rounded-full border border-white/15 bg-[#0A0A0A] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F5F5] transition hover:border-[#8B5CF6] hover:text-[#A78BFA]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>View All Repositories</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10">
            {GITHUB_PROJECTS.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.48, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Open case study for ${project.title}`}
                className="group flex h-full cursor-pointer flex-col justify-between gap-6 border-r border-b border-white/10 bg-[#050505] p-6 sm:p-7 transition-colors duration-300 hover:bg-[#0A0A0A]"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-[10px] font-mono uppercase tracking-[0.18em]">
                      <span className="text-[#A78BFA]">{project.index}</span>
                      <span className="text-white/25">/</span>
                      <span className="text-[#929292]">{project.category}</span>
                    </div>
                  </div>

                  <h4 className="font-display text-3xl font-bold uppercase leading-[0.94] tracking-tight text-[#F5F5F5] transition-colors group-hover:text-[#A78BFA]">
                    {project.title}
                  </h4>

                  <p className="text-sm text-[#929292] leading-relaxed line-clamp-3">
                    {project.tagline}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#111111] px-2.5 py-1 font-mono text-[10px] text-[#F5F5F5]/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#111111] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F5F5F5] transition hover:border-[#8B5CF6] hover:text-[#A78BFA]"
                        >
                          <Github className="h-3 w-3" />
                          Code
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F5] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] font-medium text-[#050505] transition hover:bg-[#A78BFA]"
                        >
                          Live
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#929292] transition group-hover:text-[#F5F5F5]">
                      Details
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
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

export default Projects;
