import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TopMomentsSection } from './components/TopMomentsSection';
import { OnPitchImpactSection } from './components/OnPitchImpactSection';
import { FooterSection } from './components/FooterSection';

export default function App() {
  return (
    <div className="min-h-screen bg-surface text-ink font-hanken selection:bg-primary selection:text-white">
      <Navbar />
      <HeroSection />
      <TopMomentsSection />
      <OnPitchImpactSection />
      <FooterSection />
    </div>
  );
}
