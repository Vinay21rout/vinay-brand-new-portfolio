import { useState } from 'react';
import { ProjectItem } from './data/profileData';
import { usePortfolioSync } from './hooks/usePortfolioSync';
import { useScrollProgress, useScrollReveals } from './hooks/useScrollChoreography';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ManifestoSection } from './components/ManifestoSection';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { LeetCodeArena } from './components/LeetCodeArena';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { SkillsMatrix } from './components/SkillsMatrix';
import { FaqAndFinale } from './components/FaqAndFinale';
import { CollabModal, ProjectBlueprintModal, ResumeModal } from './components/Modals';

export function App() {
  const sync = usePortfolioSync('Vinay21rout');
  const { progress, activeChapter } = useScrollProgress();
  useScrollReveals([sync.repos.length, sync.linkedin.experiences.length]);

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [collabOpen, setCollabOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <ScrollProgressBar progress={progress} />

      <Navbar
        activeChapter={activeChapter}
        onOpenCollab={() => setCollabOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <HeroSection
          sync={sync}
          onOpenCollab={() => setCollabOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />
        <ManifestoSection />
        <ProjectsShowcase
          sync={sync}
          onSelectProject={(project) => setSelectedProject(project)}
          onOpenCollab={() => setCollabOpen(true)}
        />
        <LeetCodeArena sync={sync} />
        <ExperienceTimeline sync={sync} />
        <SkillsMatrix />
        <FaqAndFinale
          onOpenCollab={() => setCollabOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />
      </main>

      <ProjectBlueprintModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CollabModal open={collabOpen} onClose={() => setCollabOpen(false)} />
      <ResumeModal open={resumeOpen} sync={sync} onClose={() => setResumeOpen(false)} />
    </>
  );
}

export default App;
