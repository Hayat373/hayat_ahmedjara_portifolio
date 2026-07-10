import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CVProjectsHero from '@/app/computer-vision-projects/components/CVProjectsHero';
import CVProjectsGrid from '@/app/computer-vision-projects/components/CVProjectsGrid';

export default function ComputerVisionProjectsPage() {
  return (
    <main className="min-h-screen" style={{ background: 'var(--background)' }}>
      <Header />
      <CVProjectsHero />
      <CVProjectsGrid />
      <Footer />
    </main>
  );
}