import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ExternalLink,
  GitFork,
  Github,
  Monitor,
  Smartphone,
  Star,
  X,
  ZoomIn,
} from 'lucide-react';

const MODAL_TABS = ['Overview', 'Features', 'Tech & Architecture', 'Gallery'];

export function ProjectModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState('Overview');
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [deviceFrame, setDeviceFrame] = useState('browser'); // 'browser' | 'phone'
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [setupOpen, setSetupOpen] = useState(false);
  const closeBtnRef = useRef(null);

  const gallery = project?.gallery?.length
    ? project.gallery
    : project?.imageUrl
      ? [{ url: project.imageUrl, caption: project.title, type: 'Illustration', alt: project.title }]
      : [];

  useEffect(() => {
    if (!project) return;
    setActiveTab('Overview');
    setGalleryIdx(0);
    setLightboxOpen(false);
    setSetupOpen(false);
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) setLightboxOpen(false);
        else onClose();
      }
      if ((activeTab === 'Gallery' || lightboxOpen) && gallery.length > 1) {
        if (e.key === 'ArrowRight') setGalleryIdx((i) => (i + 1) % gallery.length);
        if (e.key === 'ArrowLeft') setGalleryIdx((i) => (i - 1 + gallery.length) % gallery.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose, activeTab, lightboxOpen, gallery.length]);

  if (!project) return null;

  const currentImg = gallery[galleryIdx % Math.max(gallery.length, 1)];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-5"
      onClick={onClose}
    >
      <div
        className="glass-card relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-5 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close project case study"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="mb-2 flex flex-wrap items-center gap-2 pr-10">
          <span className="rounded-full bg-violet-500/15 px-3 py-1 font-mono text-xs font-medium text-violet-400">
            {project.category}
          </span>
          <span className="font-mono text-xs text-slate-400">{project.period}</span>
          {project.status && (
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-400">
              {project.status}
            </span>
          )}
          {project.isLiveGitHub && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
              <span className="inline-flex items-center gap-1">
                <Star className="h-3 w-3 text-amber-400" /> {project.stars || 0}
              </span>
              <span className="inline-flex items-center gap-1">
                <GitFork className="h-3 w-3 text-cyan-400" /> {project.forks || 0}
              </span>
            </span>
          )}
        </div>

        <h3 id="project-modal-title" className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-cyan-600 dark:text-cyan-400">
          {project.tagline || project.subtitle}
        </p>

        {/* Modal Tabs */}
        <div
          role="tablist"
          aria-label="Case study sections"
          className="my-5 flex flex-wrap gap-2 border-b border-slate-200/70 pb-3 dark:border-white/10"
        >
          {MODAL_TABS.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={activeTab === t}
              onClick={() => setActiveTab(t)}
              className={`rounded-xl px-3.5 py-2 font-mono text-xs font-medium transition ${
                activeTab === t
                  ? 'bg-violet-600 text-white shadow'
                  : 'text-slate-600 hover:bg-violet-500/10 dark:text-slate-300'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'Overview' && (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/70 bg-white/50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase text-rose-500 dark:text-rose-400">
                  The Problem
                </h4>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.problem || project.description}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/70 bg-white/50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase text-emerald-500 dark:text-emerald-400">
                  The Solution
                </h4>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.solution || project.description}
                </p>
              </div>
            </div>

            {project.howItWorks?.length > 0 && (
              <div>
                <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                  How It Works
                </h4>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {project.howItWorks.map((step, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-slate-200/70 bg-white/40 p-3.5 dark:border-white/10 dark:bg-white/[0.02]"
                    >
                      <span className="font-mono text-[11px] font-bold text-violet-500">
                        0{idx + 1}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                        {step.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-4 font-mono text-xs text-slate-500 dark:text-slate-400">
              <span>Role: {project.role || 'Full-Stack Developer'}</span>
              <span>•</span>
              <span>Duration: {project.period}</span>
            </div>
          </div>
        )}

        {/* Tab 2: Features & Learnings */}
        {activeTab === 'Features' && (
          <div className="space-y-6">
            <div>
              <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-violet-400">
                Key Features
              </h4>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {(project.features?.length ? project.features : project.highlights || []).map(
                  (item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-200/70 bg-white/40 p-3 text-sm text-slate-700 dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-300"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{item}</span>
                    </li>
                  )
                )}
              </ul>
            </div>

            {project.challenges?.length > 0 && (
              <div>
                <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-amber-400">
                  Challenges &amp; What I Learned
                </h4>
                <ul className="space-y-2">
                  {project.challenges.map((c, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Tech & Architecture */}
        {activeTab === 'Tech & Architecture' && (
          <div className="space-y-6">
            {project.architectureFlow?.length > 0 && (
              <div>
                <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  Architecture Flow
                </h4>
                <div className="flex flex-wrap items-center gap-2">
                  {project.architectureFlow.map((node, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="rounded-xl border border-violet-500/30 bg-violet-500/10 px-3 py-2 font-mono text-xs text-slate-800 dark:text-violet-200">
                        {node}
                      </span>
                      {idx < project.architectureFlow.length - 1 && (
                        <span className="font-mono text-xs text-cyan-400">→</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.groupedTechStack && (
              <div className="grid gap-3 sm:grid-cols-2">
                {Object.entries(project.groupedTechStack)
                  .filter(([, items]) => items?.length > 0)
                  .map(([group, items]) => (
                    <div
                      key={group}
                      className="rounded-2xl border border-slate-200/70 bg-white/40 p-4 dark:border-white/10 dark:bg-white/[0.02]"
                    >
                      <p className="mb-2 font-mono text-[11px] font-semibold uppercase text-violet-400">
                        {group}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {items.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {project.techDecisions?.length > 0 && (
              <div>
                <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Tech Decisions
                </h4>
                <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                  {project.techDecisions.map((d, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.setupSnippet && (
              <div>
                <button
                  type="button"
                  onClick={() => setSetupOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-cyan-500 hover:underline"
                >
                  {setupOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  {setupOpen ? 'Hide Setup / Run Locally' : 'Show Setup / Run Locally (from README)'}
                </button>
                {setupOpen && (
                  <pre className="mt-2 overflow-x-auto rounded-xl bg-[#07080d] p-4 font-mono text-xs text-slate-200">
                    <code>{project.setupSnippet}</code>
                  </pre>
                )}
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Gallery */}
        {activeTab === 'Gallery' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDeviceFrame('browser')}
                  aria-label="Browser device frame"
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-xs ${
                    deviceFrame === 'browser'
                      ? 'bg-violet-600 text-white'
                      : 'border border-white/10 text-slate-400'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" /> Browser
                </button>
                <button
                  type="button"
                  onClick={() => setDeviceFrame('phone')}
                  aria-label="Phone device frame"
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-xs ${
                    deviceFrame === 'phone'
                      ? 'bg-violet-600 text-white'
                      : 'border border-white/10 text-slate-400'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" /> Mobile
                </button>
              </div>
              {currentImg && (
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="inline-flex items-center gap-1 font-mono text-xs text-cyan-400 hover:underline"
                >
                  <ZoomIn className="h-3.5 w-3.5" /> Zoom Lightbox
                </button>
              )}
            </div>

            {currentImg && (
              <div
                className={`mx-auto overflow-hidden rounded-2xl border-2 border-violet-500/40 bg-[#0b0f1c] p-2 shadow-xl ${
                  deviceFrame === 'phone' ? 'max-w-[280px]' : 'w-full'
                }`}
              >
                <div className="mb-1.5 flex items-center justify-between px-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400" />
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  </div>
                  <span className="rounded bg-violet-500/20 px-2 py-0.5 font-mono text-[10px] text-violet-300">
                    {currentImg.type || 'Illustration'}
                  </span>
                </div>
                <div className="relative overflow-hidden rounded-xl bg-[#07080d]">
                  <img
                    src={currentImg.url}
                    alt={currentImg.alt || currentImg.caption || project.title}
                    loading="lazy"
                    className={`w-full object-cover ${deviceFrame === 'phone' ? 'h-80' : 'h-64 sm:h-72'}`}
                  />
                  {gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous gallery image"
                        onClick={() =>
                          setGalleryIdx((i) => (i - 1 + gallery.length) % gallery.length)
                        }
                        className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-1.5 text-white hover:bg-black/80"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next gallery image"
                        onClick={() => setGalleryIdx((i) => (i + 1) % gallery.length)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-1.5 text-white hover:bg-black/80"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>
                <p className="mt-2 px-1 font-mono text-[11px] text-slate-400">
                  {currentImg.type}: {currentImg.caption}
                </p>
              </div>
            )}

            {gallery.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {gallery.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setGalleryIdx(idx)}
                    aria-label={`Select gallery image ${idx + 1}`}
                    className={`h-14 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                      idx === galleryIdx ? 'border-violet-500' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={item.url}
                      alt={item.alt || `Thumbnail ${idx + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Footer Links */}
        <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-200/70 pt-5 dark:border-white/10">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-800 transition hover:border-violet-500 dark:border-white/15 dark:bg-white/5 dark:text-white"
            >
              <Github className="h-4 w-4" />
              GitHub Repo
            </a>
          )}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-500"
            >
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-violet-500/30 bg-violet-500/5 px-4 py-2.5 font-mono text-xs text-violet-400">
              <ExternalLink className="h-4 w-4" />
              Live Demo URL (Placeholder)
            </span>
          )}
        </div>
      </div>

      {/* Lightbox Overlay */}
      {lightboxOpen && currentImg && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/90 p-4"
        >
          <img
            src={currentImg.url}
            alt={currentImg.alt || project.title}
            className="max-h-[88vh] max-w-[92vw] rounded-2xl object-contain"
          />
        </div>
      )}
    </div>
  );
}
