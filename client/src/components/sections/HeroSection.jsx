import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { CANDIDATE } from '../../utils/constants';
import { HeroCanvas } from '../3d/HeroCanvas';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const ROLES = [
  'Full Stack Developer (MERN)',
  'Real-Time Apps Builder',
  'AI-Powered Web Developer',
];

export function HeroSection({ scrollProgress, siteConfig }) {
  const reducedMotion = useReducedMotion();
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-68px)] items-center overflow-hidden bg-grid-pattern bg-[size:44px_44px] py-16 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]"
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6"
        >
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1.5 font-mono text-xs text-violet-600 dark:text-violet-300">
              <MapPin className="h-3.5 w-3.5" />
              <span>{CANDIDATE.location}</span>
              <span className="text-slate-400">•</span>
              <span>{CANDIDATE.subtitle}</span>
            </span>

            {siteConfig?.statusPillEnabled && siteConfig?.statusPillText && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs text-emerald-500">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {siteConfig.statusPillText}
              </span>
            )}
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m <span className="text-gradient">{CANDIDATE.name}</span>
          </h1>

          <p className="mt-4 min-h-[2rem] text-xl font-semibold text-slate-800 dark:text-slate-200 sm:text-2xl">
            {ROLES[roleIdx]}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {CANDIDATE.tagline} Turning complex ideas into responsive, scalable applications with
            MongoDB, Express.js, React.js, and Node.js.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition hover:-translate-y-0.5 hover:bg-violet-500"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={CANDIDATE.resumeUrl}
              download="Julieresumeupdated.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-violet-500 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-violet-400"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-violet-600 transition hover:bg-violet-500/10 dark:text-violet-300"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
            <a
              href={CANDIDATE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-violet-500"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <span>•</span>
            <a
              href={CANDIDATE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-violet-500"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <span>•</span>
            <a
              href={`mailto:${CANDIDATE.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-violet-500"
            >
              <Mail className="h-4 w-4" />
              <span>Email</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="h-[340px] w-full sm:h-[420px] lg:col-span-6 lg:h-[470px]"
        >
          <HeroCanvas scrollProgress={scrollProgress} />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-slate-400 hover:text-violet-400 sm:flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </a>
    </section>
  );
}
