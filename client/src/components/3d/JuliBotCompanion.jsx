import { Suspense, lazy, useEffect, useState } from 'react';
import { Bot, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useIsMobile } from '../../hooks/useIsMobile';
import { CANDIDATE } from '../../utils/constants';
import { CanvasErrorBoundary } from './CanvasErrorBoundary';

const CompanionCanvasInner = lazy(() => import('./JuliBotCompanionInner'));

const SECTION_LINES = {
  hero: "Hi! I'm Juli-Bot. Welcome to Julie's 3D MERN portfolio!",
  about: "That's Julie! B.Tech CSE student & MERN stack builder.",
  skills: 'Check out her 3D tech sphere—switch between Sphere, Orbit, and Grid!',
  journey: 'Training at LPU, Cloud & AI certifications, and CSE milestones.',
  projects: 'Hover or click any project card to inspect the live GitHub & 3D mockup!',
  achievements: 'Woohoo! 190+ on LeetCode and 150+ on GeeksforGeeks!',
  credentials: 'NPTEL Cloud Computing & Oracle OCI AI Associate certified.',
  contact: 'Ready to collaborate? Drop a message or grab Julie’s resume!',
};

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

export function JuliBotCompanion({ activeSection = 'hero' }) {
  const { themeConfig } = useTheme();
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const [chatOpen, setChatOpen] = useState(false);
  const [dancing, setDancing] = useState(false);
  const [spinTrigger, setSpinTrigger] = useState(0);
  const [lookTarget, setLookTarget] = useState(null);
  const [customLine, setCustomLine] = useState('');

  // Konami code easter egg -> robot dance
  useEffect(() => {
    let idx = 0;
    const onKeyDown = (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === KONAMI[idx] || key === KONAMI[idx].toLowerCase()) {
        idx += 1;
        if (idx === KONAMI.length) {
          idx = 0;
          setDancing(true);
          setCustomLine('Konami Code unlocked! Dance mode activated!');
          setChatOpen(true);
          setTimeout(() => {
            setDancing(false);
            setCustomLine('');
          }, 4500);
        }
      } else {
        idx = 0;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Project card hover look-at listener
  useEffect(() => {
    const onHoverCard = (e) => {
      setLookTarget(e.detail || null);
    };
    window.addEventListener('julibot:look', onHoverCard);
    return () => window.removeEventListener('julibot:look', onHoverCard);
  }, []);

  const speechText = customLine || SECTION_LINES[activeSection] || SECTION_LINES.hero;

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      {/* Chat Bubble */}
      {chatOpen && (
        <div
          role="dialog"
          aria-label="Juli-Bot Assistant"
          className="glass-card w-72 rounded-2xl p-4 shadow-2xl"
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-violet-500 dark:text-violet-300">
              Juli-Bot • {activeSection.toUpperCase()}
            </span>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Close assistant"
              className="rounded-lg p-1 text-slate-400 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">{speechText}</p>
          <div className="mt-3 grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="rounded-lg bg-violet-600/20 px-2.5 py-1.5 font-mono text-[11px] font-medium text-violet-600 hover:bg-violet-600/30 dark:text-violet-300"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => scrollTo('skills')}
              className="rounded-lg bg-cyan-500/15 px-2.5 py-1.5 font-mono text-[11px] font-medium text-cyan-600 hover:bg-cyan-500/25 dark:text-cyan-300"
            >
              Skills
            </button>
            <a
              href={CANDIDATE.resumeUrl}
              download="Julieresumeupdated.pdf"
              className="rounded-lg bg-emerald-500/15 px-2.5 py-1.5 text-center font-mono text-[11px] font-medium text-emerald-600 hover:bg-emerald-500/25 dark:text-emerald-300"
            >
              Resume
            </a>
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="rounded-lg bg-slate-500/15 px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-700 hover:bg-slate-500/25 dark:text-slate-200"
            >
              Contact
            </button>
          </div>
        </div>
      )}

      {/* Companion Trigger: Compact button on mobile/reduced-motion, 3D Mini Canvas on desktop */}
      {isMobile || reducedMotion ? (
        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-label="Toggle Juli-Bot assistant"
          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-600/30"
        >
          <Bot className="h-6 w-6" />
        </button>
      ) : (
        <div
          role="button"
          tabIndex={0}
          aria-label="Juli-Bot 3D companion. Click for menu, double-click to spin."
          onClick={() => setChatOpen((prev) => !prev)}
          onDoubleClick={(e) => {
            e.stopPropagation();
            setSpinTrigger((n) => n + 1);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setChatOpen((prev) => !prev);
            }
          }}
          className="group relative h-28 w-28 cursor-pointer rounded-2xl transition hover:scale-105 focus:outline-none focus:ring-2 focus:ring-violet-500"
          title="Click for quick actions • Double-click to spin!"
        >
          <CanvasErrorBoundary
            fallback={
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600 text-white">
                <Bot className="h-6 w-6" />
              </div>
            }
          >
            <Suspense fallback={null}>
              <CompanionCanvasInner
                pose={activeSection}
                accentColor={themeConfig.accentHex}
                secondaryColor={themeConfig.secondaryHex}
                dancing={dancing}
                spinTrigger={spinTrigger}
                lookTarget={lookTarget}
              />
            </Suspense>
          </CanvasErrorBoundary>
        </div>
      )}
    </div>
  );
}
