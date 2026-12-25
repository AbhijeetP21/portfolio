'use client';

import './portfolio.css';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Work } from '@/components/Work';
import { NowBuilding } from '@/components/NowBuilding';
import { Research } from '@/components/Research';
import { Experience } from '@/components/Experience';
import { SkillsMatrix } from '@/components/SkillsMatrix';
import { Education } from '@/components/Education';
import { Principles } from '@/components/Principles';
import { Contact } from '@/components/Contact';
import { Toast } from '@/components/Toast';
import { ToastProvider } from '@/contexts/ToastContext';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Home() {
  useScrollReveal();

  return (
    <ToastProvider>
      {/* Skip link for keyboard accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="portfolio">
        <Hero />
        <Work />
        <NowBuilding />
        <Experience />
        <Research />
        <SkillsMatrix />
        <Education />
        <Principles />
      </main>
      <Toast />
      <Contact />
    </ToastProvider>
  );
}
