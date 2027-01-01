import React, { useEffect, useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { WorkspaceShowcase } from '@/components/sections/WorkspaceShowcase';
import { About } from '@/components/sections/About';
import { Projects } from '@/components/sections/Projects';
import { Experience } from '@/components/sections/Experience';
import { Skills } from '@/components/sections/Skills';
import { Research } from '@/components/sections/Research';
import { Contact } from '@/components/sections/Contact';
import { ProjectModal } from '@/components/ui/ProjectModal';
import { ResumeSheetModal } from '@/components/ui/ResumeSheetModal';
import { ParticleCursor } from '@/components/ui/ParticleCursor';
import { useActiveSection } from '@/hooks/useActiveSection';
import { NAV_ITEMS, PROFILE, type ProjectItem } from '@/data/portfolio';
import type { ParticleAgentState } from '@/components/ui/particle-agent';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export const Home: React.FC = () => {
  const activeSection = useActiveSection(SECTION_IDS, 'about');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [agentOverride, setAgentOverride] = useState<ParticleAgentState | null>(null);

  // Guarantee body scroll & pointer state are unlocked on fresh initial load
  useEffect(() => {
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
  }, []);

  const handleOpenResume = () => {
    if (PROFILE.links.resumePdf) {
      window.open(PROFILE.links.resumePdf, '_blank', 'noopener,noreferrer');
      return;
    }
    setResumeOpen(true);
  };

  const handleWorkspaceInteract = (thinking: boolean) => {
    setAgentOverride(thinking ? 'thinking' : null);
  };

  return (
    <div className="min-h-screen bg-[#09090D] text-[#E8EAF0]">
      <ParticleCursor />
      <Navbar activeSection={activeSection} onOpenResume={handleOpenResume} />

      <main>
        <Hero onOpenResume={handleOpenResume} agentStateOverride={agentOverride} />
        <WorkspaceShowcase onWorkspaceInteract={handleWorkspaceInteract} />
        <About />
        <Projects onSelectProject={setSelectedProject} />
        <Experience />
        <Skills />
        <Research />
        <Contact onOpenResume={handleOpenResume} />
      </main>

      <Footer onOpenResume={handleOpenResume} />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeSheetModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
};

export default Home;
