import { Suspense, lazy, useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useIsMobile } from '../../hooks/useIsMobile';
import { useTheme } from '../../context/ThemeContext';
import { CanvasErrorBoundary } from './CanvasErrorBoundary';

const HeroSceneInner = lazy(() => import('./HeroSceneInner'));

function StaticHeroFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl"
    >
      <div className="h-64 w-64 rounded-full bg-gradient-to-tr from-violet-600/30 via-fuchsia-500/20 to-cyan-400/30 blur-3xl" />
      <div className="glass-card absolute flex h-44 w-64 flex-col justify-between rounded-2xl p-5 shadow-2xl">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <div className="space-y-2 font-mono text-xs text-violet-300">
          <p>&gt; const stack = [&apos;MongoDB&apos;, &apos;Express&apos;, &apos;React&apos;, &apos;Node&apos;];</p>
          <p className="text-cyan-300">&gt; status: &quot;Building real-time &amp; AI apps&quot;</p>
        </div>
      </div>
    </div>
  );
}

export function HeroCanvas({ scrollProgress = 0 }) {
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const { themeConfig } = useTheme();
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

  if (reducedMotion || !webglSupported) {
    return <StaticHeroFallback />;
  }

  return (
    <CanvasErrorBoundary fallback={<StaticHeroFallback />}>
      <Suspense fallback={<StaticHeroFallback />}>
        <HeroSceneInner
          isMobile={isMobile}
          scrollProgress={scrollProgress}
          accentColor={themeConfig.accentHex}
          secondaryColor={themeConfig.secondaryHex}
        />
      </Suspense>
    </CanvasErrorBoundary>
  );
}
