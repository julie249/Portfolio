import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Preloader } from '../components/layout/Preloader';
import { CustomCursor } from '../components/layout/CustomCursor';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { TechMarquee } from '../components/ui/TechMarquee';
import { JuliBotCompanion } from '../components/3d/JuliBotCompanion';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { JourneySection } from '../components/sections/JourneySection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { AchievementsSection } from '../components/sections/AchievementsSection';
import { CertsEduSection } from '../components/sections/CertsEduSection';
import { ContactSection } from '../components/sections/ContactSection';

const SECTION_IDS = [
  'hero',
  'about',
  'skills',
  'journey',
  'projects',
  'achievements',
  'credentials',
  'contact',
];

export function HomePage() {
  const { projects, skills, education, certificates, achievements, githubProfile, siteConfig, loading, error } =
    usePortfolioData();
  const reducedMotion = useReducedMotion();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.05 }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        setScrollProgress(Math.min(window.scrollY / maxScroll, 1));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return (
    <div className="noise-overlay relative min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-xl focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Preloader />
      <CustomCursor />
      <Navbar activeSection={activeSection} scrollProgress={scrollProgress} />
      <JuliBotCompanion activeSection={activeSection} />

      <main id="main-content">
        {error && (
          <div className="mx-auto mt-4 max-w-6xl px-4 sm:px-6">
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-400">
              {error}
            </div>
          </div>
        )}

        <HeroSection scrollProgress={scrollProgress} siteConfig={siteConfig} />
        <TechMarquee />
        <AboutSection githubProfile={githubProfile} />
        <SkillsSection skills={skills} projects={projects} />
        <JourneySection education={education} certificates={certificates} />
        <ProjectsSection projects={projects} githubProfile={githubProfile} loading={loading} />
        <AchievementsSection achievements={achievements} />
        <CertsEduSection certificates={certificates} education={education} />
        <ContactSection />
      </main>

      <Footer scrollProgress={scrollProgress} />
    </div>
  );
}
