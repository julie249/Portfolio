import { useMemo, useState } from 'react';
import { Globe, LayoutGrid, Orbit } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { SkillsSphereCanvas } from '../3d/SkillsSphereCanvas';

const CATEGORY_ORDER = [
  'Languages',
  'Frontend',
  'Backend',
  'Databases',
  'Tools',
  'CS Fundamentals',
  'Soft Skills',
];

const VIEWS = [
  { id: 'sphere', label: 'Sphere', icon: Globe },
  { id: 'orbit', label: 'Orbit', icon: Orbit },
  { id: 'grid', label: 'Grid', icon: LayoutGrid },
];

export function SkillsSection({ skills = [], projects = [] }) {
  const [view, setView] = useState('sphere');
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const mostUsed = useMemo(() => {
    const counts = {};
    for (const p of projects) {
      for (const tech of p.techStack || []) {
        counts[tech] = (counts[tech] || 0) + 1;
      }
    }
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([name, count]) => ({ name, count }));
  }, [projects]);

  const grouped = useMemo(() => {
    const map = {};
    for (const cat of CATEGORY_ORDER) map[cat] = [];
    for (const skill of skills) {
      if (!map[skill.category]) map[skill.category] = [];
      map[skill.category].push(skill);
    }
    return CATEGORY_ORDER.filter((cat) => map[cat]?.length > 0).map((cat) => ({
      category: cat,
      items: map[cat],
    }));
  }, [skills]);

  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="02 // Skills & Stack"
            title="Technical Toolkit"
            subtitle="Switch between the interactive 3D Sphere, Orbit view, or categorized Grid."
          />

          <div
            role="tablist"
            aria-label="Skills view mode"
            className="mb-10 flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-white/60 p-1.5 dark:border-white/10 dark:bg-white/5"
          >
            {VIEWS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={view === id}
                onClick={() => setView(id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-xs font-medium transition ${
                  view === id
                    ? 'bg-violet-600 text-white shadow'
                    : 'text-slate-600 hover:text-violet-500 dark:text-slate-300'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left Visual + Most Used in Projects */}
          {view !== 'grid' && (
            <div className="space-y-4 lg:col-span-5">
              <div className="glass-card relative h-[360px] rounded-3xl p-4 sm:h-[420px]">
                {view === 'sphere' ? (
                  <SkillsSphereCanvas skills={skills} />
                ) : (
                  <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
                    <div className="absolute h-72 w-72 rounded-full border border-dashed border-violet-500/30" />
                    <div className="absolute h-48 w-48 rounded-full border border-dashed border-cyan-500/30" />
                    <div className="z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600/20 font-mono text-xs font-bold text-violet-400">
                      MERN
                    </div>
                    {skills.slice(0, 12).map((skill, idx) => {
                      const angle = (idx / 12) * Math.PI * 2;
                      const radius = idx % 2 === 0 ? 128 : 84;
                      const x = Math.cos(angle) * radius;
                      const y = Math.sin(angle) * radius;
                      return (
                        <button
                          key={skill._id || skill.name}
                          type="button"
                          onMouseEnter={() => setHoveredSkill(skill)}
                          onMouseLeave={() => setHoveredSkill(null)}
                          style={{ transform: `translate(${x}px, ${y}px)` }}
                          className="absolute rounded-full border border-violet-500/30 bg-[#0f121d]/90 px-2.5 py-1 font-mono text-[11px] text-slate-200 shadow transition hover:scale-110 hover:border-cyan-400"
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                    {hoveredSkill && (
                      <div className="glass-card absolute bottom-3 left-1/2 -translate-x-1/2 rounded-xl px-3 py-1.5 font-mono text-xs text-cyan-300">
                        {hoveredSkill.name} • {hoveredSkill.category} ({hoveredSkill.proficiency}%)
                      </div>
                    )}
                  </div>
                )}
              </div>

              {mostUsed.length > 0 && (
                <div className="glass-card rounded-2xl p-5">
                  <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-500">
                    Most Used Across Projects
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {mostUsed.map(({ name, count }) => (
                      <span
                        key={name}
                        className="rounded-lg border border-violet-500/25 bg-violet-500/10 px-2.5 py-1 font-mono text-xs text-slate-700 dark:text-violet-200"
                      >
                        {name} <span className="text-cyan-500">×{count}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Categorized Skill List */}
          <div
            className={`grid gap-4 sm:grid-cols-2 ${
              view === 'grid' ? 'lg:col-span-12 lg:grid-cols-3' : 'lg:col-span-7'
            }`}
          >
            {grouped.map(({ category, items }) => (
              <div key={category} className="glass-card rounded-2xl p-5">
                <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                  {category}
                </h3>
                <div className="space-y-2.5">
                  {items.map((skill) => (
                    <div
                      key={skill._id || skill.name}
                      title={`${skill.category}: ${skill.proficiency}%`}
                    >
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-800 dark:text-slate-200">
                          {skill.name}
                        </span>
                        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {skill.proficiency}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                          style={{ width: `${skill.proficiency}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
