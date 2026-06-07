'use client';

import { useEffect, useState } from 'react';
import LoadingScreen from '@/components/LoadingScreen';
import Hero from '@/components/Hero';
import Navigation from '@/components/Navigation';
import AboutSection from '@/components/AboutSection';
import ScriptSection from '@/components/ScriptSection';
import MoviesSection from '@/components/MoviesSection';
import ReelSection from '@/components/ReelSection';
import CreditsSection from '@/components/CreditsSection';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';

export default function Home() {
  const [loadingComplete, setLoadingComplete] = useState(false);

  useEffect(() => {
    const sectionIds = ['about', 'work', 'movies', 'process', 'contact'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (!sections.length) return;

    let raf = 0;

    const updateDepth = () => {
      const viewport = window.innerHeight;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const sectionCenter = rect.top + rect.height / 2;
        const distance = Math.abs(sectionCenter - viewport / 2);
        const maxDistance = viewport / 2 + rect.height / 2;
        const progress = Math.max(0.06, 1 - distance / maxDistance);

        section.style.setProperty('--depth-progress', progress.toFixed(3));
      });
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        updateDepth();
        raf = 0;
      });
    };

    updateDepth();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {!loadingComplete && <LoadingScreen onComplete={() => setLoadingComplete(true)} />}
      <SmoothScroll enabled={loadingComplete} />
      <Hero />
      <Navigation />
      <AboutSection />
      <ScriptSection />
      <MoviesSection />
      <ReelSection />
      <CreditsSection />
      <Footer />
    </>
  );
}
