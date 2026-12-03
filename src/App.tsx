/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { AboutSection } from './components/AboutSection';
import { ContactModal } from './components/ContactModal';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { ProjectLightboxModal } from './components/ProjectLightboxModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ProfileSection } from './components/ProfileSection';
import { ContactSection } from './components/ContactSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectItem } from './data/portfolioData';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('AI Web Apps');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const openContact = (service = 'AI Web Apps') => {
    setSelectedService(service);
    setContactOpen(true);
  };

  const handleInquireSimilar = (project: ProjectItem) => {
    setActiveProject(null);
    const serviceGuess = project.deliverables[0]?.includes('Website')
      ? 'Website Development'
      : 'AI Web Apps';
    openContact(serviceGuess);
  };

  return (
    <div
      className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA]"
      style={{ overflowX: 'clip' }}
    >
      <Analytics />
      <main>
        <HeroSection onOpenContact={() => openContact('AI Web Apps')} />
        <MarqueeSection />
        <AboutSection onOpenContact={() => openContact('AI Web Apps')} />
        <ProfileSection />
        <ServicesSection onSelectService={(name) => openContact(name)} />
        <ProjectsSection onSelectProject={(project) => setActiveProject(project)} />
        <ContactSection />
      </main>

      <ProjectLightboxModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onInquireSimilar={handleInquireSimilar}
      />

      <ContactModal
        isOpen={contactOpen}
        initialService={selectedService}
        onClose={() => setContactOpen(false)}
      />
      
      <Analytics />
    </div>
  );
}
