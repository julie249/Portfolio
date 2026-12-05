import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Trophy } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function AnimatedCounter({ target, suffix = '+' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setCount(target);
      return;
    }

    const el = ref.current;
    if (!el) return;

    let frameId;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const duration = 1100;
        const start = performance.now();

        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(eased * target));
          if (progress < 1) {
            frameId = requestAnimationFrame(tick);
          }
        };

        frameId = requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [target, reducedMotion]);

  return (
    <span ref={ref} className="font-mono text-4xl font-bold text-gradient sm:text-5xl">
      {count}
      {suffix}
    </span>
  );
}

function ProgressRing({ value, max = 250 }) {
  const pct = Math.min(1, value / max);
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - pct);

  return (
    <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
      <circle
        cx="40"
        cy="40"
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        className="text-slate-200 dark:text-white/10"
      />
      <circle
        cx="40"
        cy="40"
        r={radius}
        fill="none"
        stroke="url(#ringGrad)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
      />
      <defs>
        <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function AchievementsSection({ achievements = [] }) {
  return (
    <section id="achievements" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="05 // Achievements & Coding Profiles"
          title="Problem-Solving Consistency"
          subtitle="Verified Data Structures & Algorithms practice across competitive coding platforms."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {achievements.map((item) => (
            <div
              key={item._id || item.platform}
              className="glass-card flex flex-col justify-between rounded-3xl p-7 transition hover:border-violet-500/40"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-3 py-1 font-mono text-xs font-medium text-cyan-600 dark:text-cyan-300">
                    <Trophy className="h-3.5 w-3.5" />
                    {item.platform}
                  </span>
                  <div className="mt-4">
                    <AnimatedCounter target={item.countValue} suffix={item.countSuffix || '+'} />
                  </div>
                  <p className="mt-2 text-base font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                    {item.date}
                  </p>
                </div>

                <ProgressRing value={item.countValue} />
              </div>

              <div className="mt-6 border-t border-slate-200/70 pt-4 dark:border-white/10">
                {item.profileUrl ? (
                  <a
                    href={item.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-violet-600 hover:underline dark:text-violet-400"
                  >
                    View {item.platform} Profile
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                    <ExternalLink className="h-3.5 w-3.5" />
                    [Placeholder: {item.platform} Profile URL]
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
