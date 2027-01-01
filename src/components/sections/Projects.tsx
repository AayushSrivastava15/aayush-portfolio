import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { CRTGlitchText, MaskedWordReveal, ScrambleLabel } from '@/components/ui/AnimatedText';
import { GITHUB_PROJECTS, PROFILE, PROJECTS, type ProjectItem } from '@/data/portfolio';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

interface ProjectLinksRowProps {
  project: ProjectItem;
  compact?: boolean;
  onOpenCaseStudy?: () => void;
}

const ProjectLinksRow: React.FC<ProjectLinksRowProps> = ({
  project,
  compact = false,
  onOpenCaseStudy,
}) => {
  return (
    <div className="relative z-20 flex flex-wrap items-center gap-2">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open live demo for ${project.title}`}
          className={
            compact
              ? 'inline-flex min-h-[32px] items-center gap-1.5 rounded-full bg-[#E8EAF0] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] font-medium text-[#09090D] whitespace-nowrap transition hover:bg-[#C4B5FD]'
              : 'inline-flex min-h-[38px] items-center gap-2 rounded-full bg-[#E8EAF0] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] font-medium text-[#09090D] whitespace-nowrap transition hover:bg-[#C4B5FD]'
          }
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
          <span>Live Demo</span>
          <ArrowUpRight className={compact ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
        </a>
      )}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open GitHub repository for ${project.title}`}
          className={
            compact
              ? 'inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-white/20 bg-[#171923] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#E8EAF0] whitespace-nowrap transition hover:border-[#8B5CF6] hover:text-[#C4B5FD]'
              : 'inline-flex min-h-[38px] items-center gap-2 rounded-full border border-white/20 bg-[#171923] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#E8EAF0] whitespace-nowrap transition hover:border-[#8B5CF6] hover:text-[#C4B5FD]'
          }
        >
          <Github className={compact ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
          <span>GitHub Repo</span>
          <ArrowUpRight className={compact ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
        </a>
      )}
      {!compact && onOpenCaseStudy && (
        <button
          type="button"
          onClick={onOpenCaseStudy}
          aria-label={`Read case study for ${project.title}`}
          className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 pl-1 font-mono text-xs uppercase tracking-[0.16em] text-[#B8BCC8] whitespace-nowrap transition hover:text-[#E8EAF0]"
        >
          Case Study <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
};

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [featured, second, third] = PROJECTS;

  return (
    <section
      id="work"
      aria-label="Selected Projects"
      className="relative bg-[#09090D] border-t border-white/[0.12] py-16 sm:py-24 md:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10 space-y-14 sm:space-y-22 md:space-y-24">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.12] pb-8"
        >
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#C4B5FD]">
              <ScrambleLabel text="02 / Selected Work" durationMs={480} />
            </p>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold uppercase leading-[0.88] tracking-tight text-[#E8EAF0]">
              <CRTGlitchText text="Featured" pattern="scan" className="mr-3" />
              <span className="editorial-outline cursor-default">Projects</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#B8BCC8] max-w-md leading-[1.68]">
            Ten verified builds with direct source links and live deployments from{' '}
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E8EAF0] underline decoration-white/30 underline-offset-4 transition hover:text-[#C4B5FD] hover:decoration-[#8B5CF6]"
            >
              @AayushSrivastava15
            </a>
            .
          </p>
        </motion.div>

        {/* Project 01: Full-Width Featured Composition */}
        {featured && (
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-2xl border border-white/15 bg-[#101118] transition duration-500 hover:border-[#8B5CF6]/55"
          >
            {/* Stretched semantic button for opening the Case Study modal (no nested anchors!) */}
            <button
              type="button"
              onClick={() => onSelectProject(featured)}
              aria-label={`Open case study for ${featured.title}`}
              className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-inset"
            />

            <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden bg-[#09090D]">
              {featured.artwork && (
                <img
                  src={featured.artwork}
                  alt={featured.artworkAlt ?? featured.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#101118] via-[#101118]/35 to-transparent" />
              <div className="absolute top-4 left-4 sm:top-7 sm:left-7 flex items-center gap-2.5 sm:gap-3 rounded-full border border-white/15 bg-[#09090D]/85 backdrop-blur-md px-3 sm:px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-[#C4B5FD]">
                <span>{featured.index}</span>
                <span className="h-1 w-1 rounded-full bg-white/35" />
                <span className="text-[#E8EAF0]">{featured.category}</span>
              </div>
              <div
                aria-hidden="true"
                className="absolute top-4 right-4 sm:top-7 sm:right-7 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/20 bg-[#09090D]/85 text-[#E8EAF0] backdrop-blur-md transition duration-300 group-hover:border-[#8B5CF6] group-hover:bg-[#E8EAF0] group-hover:text-[#09090D]"
              >
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-8 md:p-10 items-end">
              <div className="lg:col-span-7 space-y-4">
                <h3 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold uppercase leading-[0.9] tracking-tight text-[#E8EAF0] transition-colors group-hover:text-[#C4B5FD]">
                  {featured.title}
                </h3>
                <p className="text-sm sm:text-base text-[#B8BCC8] leading-[1.65] max-w-2xl">
                  {featured.tagline}
                </p>
                <div className="pt-1">
                  <ProjectLinksRow
                    project={featured}
                    onOpenCaseStudy={() => onSelectProject(featured)}
                  />
                </div>
              </div>
              <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2">
                {featured.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/[0.12] bg-[#171923] px-3 py-1 text-[11px] font-mono text-[#D8DCE8]"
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
            className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            <button
              type="button"
              onClick={() => onSelectProject(second)}
              aria-label={`Open case study for ${second.title}`}
              className="absolute inset-0 z-10 cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
            />

            <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-white/15 bg-[#101118] transition duration-500 group-hover:border-[#8B5CF6]/55">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#09090D]">
                {second.artwork && (
                  <img
                    src={second.artwork}
                    alt={second.artworkAlt ?? second.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                )}
                {second.liveUrl && (
                  <div className="absolute top-4 right-4 flex items-center gap-2 rounded-full border border-[#8B5CF6]/50 bg-[#09090D]/90 backdrop-blur-md px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#E8EAF0]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6] animate-pulse" />
                    Live
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em]">
                <span className="text-[#C4B5FD]">{second.index}</span>
                <span className="h-px w-8 bg-white/25" />
                <span className="text-[#989DAE]">{second.category}</span>
              </div>
              <h3 className="font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.9] tracking-tight text-[#E8EAF0] transition-colors group-hover:text-[#C4B5FD]">
                {second.title}
              </h3>
              <p className="text-sm sm:text-base text-[#B8BCC8] leading-[1.65]">
                {second.tagline}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {second.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/[0.12] bg-[#171923] px-3 py-1 text-[11px] font-mono text-[#D8DCE8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="pt-2">
                <ProjectLinksRow
                  project={second}
                  onOpenCaseStudy={() => onSelectProject(second)}
                />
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
            className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            <button
              type="button"
              onClick={() => onSelectProject(third)}
              aria-label={`Open case study for ${third.title}`}
              className="absolute inset-0 z-10 cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
            />

            <div className="lg:col-span-5 order-2 lg:order-1 space-y-5">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em]">
                <span className="text-[#C4B5FD]">{third.index}</span>
                <span className="h-px w-8 bg-white/25" />
                <span className="text-[#989DAE]">{third.category}</span>
              </div>
              <h3 className="font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.9] tracking-tight text-[#E8EAF0] transition-colors group-hover:text-[#C4B5FD]">
                {third.title}
              </h3>
              <p className="text-sm sm:text-base text-[#B8BCC8] leading-[1.65]">
                {third.tagline}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {third.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/[0.12] bg-[#171923] px-3 py-1 text-[11px] font-mono text-[#D8DCE8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="pt-2">
                <ProjectLinksRow
                  project={third}
                  onOpenCaseStudy={() => onSelectProject(third)}
                />
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 overflow-hidden rounded-2xl border border-white/15 bg-[#101118] transition duration-500 group-hover:border-[#8B5CF6]/55">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#09090D]">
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

        {/* Additional Working GitHub Builds (04–10) */}
        <div className="pt-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-white/[0.12] pt-10">
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#C4B5FD]">
                <ScrambleLabel text="More From GitHub // @AayushSrivastava15" durationMs={520} />
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#E8EAF0]">
                <MaskedWordReveal text="More Working Builds" stagger={0.055} />
              </h3>
            </div>
            <a
              href={`${PROFILE.links.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 self-start sm:self-end rounded-full border border-white/15 bg-[#101118] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#E8EAF0] transition hover:border-[#8B5CF6] hover:text-[#C4B5FD]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>View All Repositories</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/[0.12]">
            {GITHUB_PROJECTS.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.48, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex h-full flex-col justify-between gap-6 border-r border-b border-white/[0.12] bg-[#0C0D12] p-5 sm:p-7 transition-colors duration-300 hover:bg-[#101118]"
              >
                {/* Stretched semantic button for opening the Case Study modal */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Open case study for ${project.title}`}
                  className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-inset"
                />

                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em]">
                      <span className="text-[#C4B5FD]">{project.index}</span>
                      <span className="text-white/30">/</span>
                      <span className="text-[#989DAE]">{project.category}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {project.liveUrl && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/45 bg-[#8B5CF6]/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C4B5FD]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
                          Live
                        </span>
                      )}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 text-[#989DAE] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C4B5FD]"
                      />
                    </div>
                  </div>

                  <h4 className="font-display text-2xl sm:text-3xl font-bold uppercase leading-[0.94] tracking-tight text-[#E8EAF0] transition-colors group-hover:text-[#C4B5FD]">
                    {project.title}
                  </h4>

                  <p className="text-sm text-[#B8BCC8] leading-[1.65] line-clamp-3">
                    {project.tagline}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.12] bg-[#171923] px-2.5 py-1 font-mono text-[10px] text-[#D8DCE8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-4 border-t border-white/[0.12]">
                    <ProjectLinksRow project={project} compact />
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
