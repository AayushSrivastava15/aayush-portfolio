import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MaskedWordReveal, ScrambleLabel } from '@/components/ui/AnimatedText';
import { SKILL_GROUPS, type SkillEntry } from '@/data/portfolio';
import { cn } from '@/lib/utils';

export const Skills: React.FC = () => {
  const [activeGroupId, setActiveGroupId] = useState<string>('all');
  const [hoveredSkill, setHoveredSkill] = useState<SkillEntry | null>(null);

  const visibleGroups =
    activeGroupId === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === activeGroupId);

  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="relative bg-[#09090D] border-t border-white/[0.12] py-16 sm:py-24 md:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10 space-y-12 sm:space-y-16">
        {/* Header & Context Readout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-white/[0.12] pb-8">
          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#C4B5FD]">
              <ScrambleLabel text="04 / Services & Expertise" durationMs={520} />
            </p>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase leading-[0.88] tracking-tight text-[#E8EAF0]">
              <MaskedWordReveal text="Technical Stack" stagger={0.065} />
            </h2>
          </div>

          {/* Subtle Hover Readout Box */}
          <div className="lg:col-span-5 rounded-xl border border-white/15 bg-[#101118] px-5 py-4 min-h-[76px] flex flex-col justify-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C4B5FD]">
              {hoveredSkill ? hoveredSkill.name : 'Hover any technology'}
            </p>
            <p className="text-xs sm:text-sm text-[#B8BCC8] mt-1 leading-[1.6]">
              {hoveredSkill
                ? hoveredSkill.note
                : 'Organized across six engineering domains without arbitrary proficiency bars.'}
            </p>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveGroupId('all')}
            className={cn(
              'min-h-[36px] rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition',
              activeGroupId === 'all'
                ? 'border-[#E8EAF0] bg-[#E8EAF0] text-[#09090D] font-medium'
                : 'border-white/15 bg-[#101118] text-[#B8BCC8] hover:border-[#8B5CF6]/60 hover:text-[#E8EAF0]'
            )}
          >
            All Domains
          </button>
          {SKILL_GROUPS.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => setActiveGroupId(group.id)}
              className={cn(
                'min-h-[36px] rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition',
                activeGroupId === group.id
                  ? 'border-[#E8EAF0] bg-[#E8EAF0] text-[#09090D] font-medium'
                  : 'border-white/15 bg-[#101118] text-[#B8BCC8] hover:border-[#8B5CF6]/60 hover:text-[#E8EAF0]'
              )}
            >
              {group.shortLabel}
            </button>
          ))}
        </div>

        {/* Skill Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/[0.12]">
          {visibleGroups.map((group, groupIndex) => (
            <motion.div
              key={group.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.48, delay: groupIndex * 0.04 }}
              className="border-r border-b border-white/[0.12] bg-[#0C0D12] p-6 sm:p-7 flex flex-col gap-5 transition-colors hover:bg-[#101118]"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#E8EAF0]">
                    {group.label}
                  </h3>
                  <span className="font-mono text-[11px] text-[#989DAE]">
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </div>
                <p className="text-xs text-[#B8BCC8] leading-[1.6]">{group.description}</p>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto pt-2">
                {group.items.map((item) => {
                  const isActive = hoveredSkill?.name === item.name;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onMouseEnter={() => setHoveredSkill(item)}
                      onFocus={() => setHoveredSkill(item)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      onBlur={() => setHoveredSkill(null)}
                      onClick={() => setHoveredSkill(item)}
                      className={cn(
                        'min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-mono transition',
                        isActive
                          ? 'border-[#8B5CF6] bg-[#8B5CF6]/20 text-[#E8EAF0]'
                          : 'border-white/[0.12] bg-[#171923] text-[#E8EAF0] hover:border-[#8B5CF6]/65 hover:text-[#C4B5FD]'
                      )}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
