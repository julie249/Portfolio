import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  GitFork,
  Github,
  Layers,
  LayoutGrid,
  Star,
  Users,
} from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { TiltCard } from '../3d/TiltCard';
import { ProjectModal } from '../ui/ProjectModal';

const CATEGORIES = ['All', 'Real-time', 'AI-powered', 'Full-stack'];

const LANG_COLORS = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#264de4',
  'C++': '#f34b7d',
  C: '#555555',
};

function formatRelativeDays(dateStr) {
  if (!dateStr) return null;
  const diffDays = Math.max(0, Math.floor((Date.now() - new Date(dateStr).getTime()) / 86400000));
  if (diffDays === 0) return 'Updated today';
  if (diffDays === 1) return 'Updated 1 day ago';
  return `Updated ${diffDays} days ago`;
}

function LanguageBar({ languages = {} }) {
  const entries = Object.entries(languages);
  const total = entries.reduce((sum, [, val]) => sum + val, 0);
  if (!total) return null;

  return (
    <div className="mt-3">
      <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
        {entries.slice(0, 5).map(([lang, bytes]) => (
          <div
            key={lang}
            title={`${lang}: ${Math.round((bytes / total) * 100)}%`}
            style={{
              width: `${(bytes / total) * 100}%`,
              backgroundColor: LANG_COLORS[lang] || '#8b5cf6',
            }}
          />
        ))}
      </div>
    </div>
  );
}

function ProjectCardImage({ project }) {
  const [failed, setFailed] = useState(false);
  const src = project.imageUrl || `/projects/${project.slug}/cover.svg`;

  if (!failed) {
    return (
      <img
        src={src}
        alt={`${project.title} illustrative preview`}
        width={1200}
        height={675}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-violet-600/20 to-cyan-500/20 p-4 text-center">
      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-violet-400">
        {project.title}
      </p>
      <p className="mt-1 text-xs text-slate-400">{project.category}</p>
    </div>
  );
}

export function ProjectsSection({ projects = [], githubProfile, loading }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState('showcase'); // 'showcase' | 'carousel'
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  const notifyRobotLook = (e) => {
    const xNorm = (e.clientX / window.innerWidth - 0.5) * 2;
    const yNorm = (e.clientY / window.innerHeight - 0.5) * 2;
    window.dispatchEvent(new CustomEvent('julibot:look', { detail: { x: xNorm, y: yNorm } }));
  };

  const resetRobotLook = () => {
    window.dispatchEvent(new CustomEvent('julibot:look', { detail: null }));
  };

  const safeIdx = filtered.length > 0 ? carouselIdx % filtered.length : 0;

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="04 // Featured Projects"
            title="Full-Stack Case Studies"
            subtitle="Three MERN-stack projects built with real-time WebSockets, JWT/RBAC security, and AI API integrations."
          />

          <div className="mb-10 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode('showcase')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-xs transition ${
                viewMode === 'showcase'
                  ? 'bg-violet-600 text-white'
                  : 'glass-card text-slate-600 dark:text-slate-300'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Showcase
            </button>
            <button
              type="button"
              onClick={() => setViewMode('carousel')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-xs transition ${
                viewMode === 'carousel'
                  ? 'bg-violet-600 text-white'
                  : 'glass-card text-slate-600 dark:text-slate-300'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              3D Carousel
            </button>
          </div>
        </div>

        {/* GitHub Profile Stats Strip (Profile-level, clearly labeled) */}
        {githubProfile && (
          <div className="glass-card mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl px-5 py-4">
            <div className="flex items-center gap-2.5">
              <Github className="h-5 w-5 text-violet-500" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                GitHub Profile (@{githubProfile.login || 'julie249'})
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-6 font-mono text-xs">
              <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
                <Users className="h-4 w-4 text-cyan-500" />
                <strong>{githubProfile.followers}</strong> Followers
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
                <Layers className="h-4 w-4 text-violet-500" />
                <strong>{githubProfile.publicRepos}</strong> Public Repos on GitHub
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
                <Star className="h-4 w-4 text-amber-400" />
                <strong>{githubProfile.totalStars || 0}</strong> Featured Repo Stars
              </span>
            </div>
          </div>
        )}

        {/* Category Filter */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(cat);
                  setCarouselIdx(0);
                }}
                className={`rounded-xl px-3.5 py-2 font-mono text-xs font-medium transition ${
                  active
                    ? 'bg-violet-600 text-white shadow-md shadow-violet-600/25'
                    : 'border border-slate-200 bg-white/60 text-slate-600 hover:border-violet-500/40 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="space-y-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="glass-card h-72 animate-pulse rounded-3xl p-6" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="glass-card rounded-3xl p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            No projects found in the &ldquo;{activeCategory}&rdquo; category.
          </div>
        ) : viewMode === 'carousel' ? (
          /* 3D Coverflow Carousel */
          <div className="relative py-6">
            <div
              className="relative flex min-h-[430px] items-center justify-center overflow-hidden"
              style={{ perspective: '1200px' }}
            >
              {filtered.map((project, idx) => {
                const offset = idx - safeIdx;
                const absOffset = Math.abs(offset);
                if (absOffset > 2) return null;
                const translateX = offset * 270;
                const translateZ = -absOffset * 130;
                const rotateY = offset * -22;
                const opacity = absOffset === 0 ? 1 : absOffset === 1 ? 0.72 : 0.35;

                return (
                  <div
                    key={project._id || project.slug}
                    onClick={() =>
                      offset === 0 ? setSelectedProject(project) : setCarouselIdx(idx)
                    }
                    style={{
                      transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg)`,
                      opacity,
                      zIndex: 10 - absOffset,
                      transition: 'all 400ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    className="glass-card group absolute w-[300px] cursor-pointer rounded-3xl p-6 shadow-2xl sm:w-[370px]"
                  >
                    <div className="mb-4 h-40 overflow-hidden rounded-2xl border border-violet-500/20">
                      <ProjectCardImage project={project} />
                    </div>
                    <span className="rounded-full bg-violet-500/15 px-2.5 py-0.5 font-mono text-[11px] text-violet-400">
                      {project.category}
                    </span>
                    <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                      {project.description}
                    </p>
                    <LanguageBar languages={project.languages} />
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setCarouselIdx((prev) => (prev - 1 + filtered.length) % filtered.length)
                }
                aria-label="Previous project"
                className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 hover:border-violet-500 dark:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {safeIdx + 1} / {filtered.length}
              </span>
              <button
                type="button"
                onClick={() => setCarouselIdx((prev) => (prev + 1) % filtered.length)}
                aria-label="Next project"
                className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 hover:border-violet-500 dark:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        ) : (
          /* Alternating Showcase Rows (3 Curated Projects) */
          <div className="space-y-8">
            {filtered.map((project, idx) => {
              const updatedLabel = formatRelativeDays(project.pushedAt);
              const reverse = idx % 2 === 1;

              return (
                <div
                  key={project._id || project.slug}
                  onMouseMove={notifyRobotLook}
                  onMouseLeave={resetRobotLook}
                >
                  <TiltCard className="glass-card group rounded-3xl p-6 transition hover:border-violet-500/50 sm:p-8">
                    <div className="grid items-center gap-8 lg:grid-cols-12">
                      {/* Visual Preview */}
                      <div
                        onClick={() => setSelectedProject(project)}
                        className={`cursor-pointer overflow-hidden rounded-2xl border border-violet-500/25 bg-[#0b0f1c] lg:col-span-6 ${
                          reverse ? 'lg:order-2' : ''
                        }`}
                      >
                        <div className="aspect-video w-full overflow-hidden">
                          <ProjectCardImage project={project} />
                        </div>
                      </div>

                      {/* Details */}
                      <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                        <div className="mb-3 flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-violet-500/15 px-3 py-1 font-mono text-[11px] font-medium text-violet-600 dark:text-violet-300">
                            {idx === 0 ? 'Featured • ' : ''}
                            {project.category}
                          </span>
                          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                            {project.period}
                          </span>
                        </div>

                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-cyan-600 dark:text-cyan-400">
                          {project.subtitle}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {project.description}
                        </p>

                        <LanguageBar languages={project.languages} />

                        {project.isLiveGitHub && (
                          <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            <span className="inline-flex items-center gap-1">
                              <Star className="h-3.5 w-3.5 text-amber-400" /> {project.stars || 0}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <GitFork className="h-3.5 w-3.5 text-cyan-400" /> {project.forks || 0}
                            </span>
                            {updatedLabel && (
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5" /> {updatedLabel}
                              </span>
                            )}
                          </div>
                        )}

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.techStack?.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-slate-200 bg-slate-100/80 px-2.5 py-0.5 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="mt-6 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:bg-violet-500"
                          >
                            Read full case study
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>

                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2.5 font-mono text-xs text-slate-700 transition hover:border-violet-500 dark:border-white/15 dark:text-slate-200"
                            >
                              <Github className="h-3.5 w-3.5" />
                              GitHub
                            </a>
                          )}

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-2.5 font-mono text-xs text-cyan-600 transition hover:bg-cyan-500/20 dark:text-cyan-300"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              Live Demo
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
