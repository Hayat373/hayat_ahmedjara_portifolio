import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import AboutSection from '@/app/components/AboutSection';
import ProjectsPreviewSection from '@/app/components/ProjectsPreviewSection';
import SkillsSection from '@/app/components/SkillsSection';
import ExperienceSection from '@/app/components/ExperienceSection';
import CTASection from '@/app/components/CTASection';

export default function HomePage() {
  return (
    <main className="min-h-screen" style={{ background: 'var(--background)' }}>
      <Header />
      <HeroSection />
      <AboutSection />
      <ProjectsPreviewSection />
      <SkillsSection />
      <ExperienceSection />
      <CTASection />
      <Footer />
    </main>
  );
}