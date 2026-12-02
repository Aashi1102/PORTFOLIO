/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import {
  AboutSection,
  ProjectsSection,
  ExperienceSection,
  SkillsSection,
  AchievementsSection,
  EducationContactSection,
} from './components/PortfolioSections';
import { ResumeModal } from './components/ResumeModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ProjectItem } from './data/portfolioData';

const SECTION_IDS = [
  'about',
  'projects',
  'experience',
  'skills',
  'achievements',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Active navbar highlighting on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;

      // Clear highlight when at very top of hero
      const aboutEl = document.getElementById('about');
      if (aboutEl && scrollPosition < aboutEl.offsetTop) {
        setActiveSection('');
        return;
      }

      // Highlight contact if near bottom of page
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        setActiveSection('contact');
        return;
      }

      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && scrollPosition >= el.offsetTop) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Support direct #resume-pdf hash linking
  useEffect(() => {
    if (window.location.hash === '#resume-pdf') {
      setResumeOpen(true);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#060612] text-[#F8FAFC]">
      <Navbar
        activeSection={activeSection}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ExperienceSection />
        <SkillsSection />
        <AchievementsSection />
        <EducationContactSection />
      </main>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
