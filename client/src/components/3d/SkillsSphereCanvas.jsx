import { Suspense, lazy, useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useIsMobile } from '../../hooks/useIsMobile';
import { CanvasErrorBoundary } from './CanvasErrorBoundary';

const SkillsSphereInner = lazy(() => import('./SkillsSphereInner'));

function StaticSkillsFallback({ skills }) {
  return (
    <div className="glass-card flex h-full min-h-[300px] flex-wrap items-center justify-center gap-2.5 rounded-3xl p-6">
      {skills.slice(0, 15).map((skill) => (
        <span
          key={skill._id || skill.name}
          className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 font-mono text-xs text-violet-300"
        >
          {skill.name}
        </span>
      ))}
    </div>
  );
}

export function SkillsSphereCanvas({ skills = [] }) {
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  if (reducedMotion || !webglSupported || skills.length === 0) {
    return <StaticSkillsFallback skills={skills} />;
  }

  return (
    <CanvasErrorBoundary fallback={<StaticSkillsFallback skills={skills} />}>
      <Suspense fallback={<StaticSkillsFallback skills={skills} />}>
        <SkillsSphereInner skills={skills} isMobile={isMobile} />
      </Suspense>
    </CanvasErrorBoundary>
  );
}
