import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { CANDIDATE } from '../../utils/constants';

export function Footer({ scrollProgress = 0 }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const radius = 14;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.min(1, scrollProgress));

  return (
    <footer className="border-t border-slate-200/80 bg-white/60 py-10 dark:border-white/10 dark:bg-[#07080d]/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">{CANDIDATE.name}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} {CANDIDATE.name}. Built with MERN &amp; Three.js.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={CANDIDATE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-violet-500 hover:text-violet-500 dark:border-white/10 dark:text-slate-300"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={CANDIDATE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-violet-500 hover:text-violet-500 dark:border-white/10 dark:text-slate-300"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${CANDIDATE.email}`}
            aria-label="Send email"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-violet-500 hover:text-violet-500 dark:border-white/10 dark:text-slate-300"
          >
            <Mail className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-violet-600 transition hover:bg-violet-500/20 dark:text-violet-300"
          >
            <span className="relative flex h-8 w-8 items-center justify-center">
              <svg className="h-8 w-8 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
                <circle
                  cx="18"
                  cy="18"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.2"
                  strokeWidth="2.5"
                />
                <circle
                  cx="18"
                  cy="18"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                />
              </svg>
              <ArrowUp className="absolute h-3.5 w-3.5" />
            </span>
            Top
          </button>
        </div>
      </div>
    </footer>
  );
}
