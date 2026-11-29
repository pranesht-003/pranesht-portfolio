import { SiteHeader } from './components/SiteHeader';
import React from 'react';
import { HeroSection } from './components/HeroSection';
import { AwardsSection } from './components/AwardsSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';

function App() {
  return (
    <div className="w-full min-h-screen bg-black text-[#f3f2fc] selection:bg-[#dcd9f1] selection:text-black">
      <SiteHeader />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <ExperienceSection />
      <AwardsSection />
      <ContactSection />
    </div>
  );
}

export default App;