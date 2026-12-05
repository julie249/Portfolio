import { useState } from 'react';
import { Download, Menu, Palette, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CANDIDATE } from '../../utils/constants';
import { THEMES, useTheme } from '../../context/ThemeContext';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Journey', href: '#journey' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ activeSection = 'hero', scrollProgress = 0 }) {
  const { theme, setTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/75 backdrop-blur-xl dark:border-white/10 dark:bg-[#07080d]/75">
      {/* Scroll progress bar */}
      <div
        aria-hidden="true"
        className="h-0.5 bg-gradient-to-r from-violet-500 via-cyan-400 to-emerald-400 transition-[width] duration-75"
        style={{ width: `${Math.round(scrollProgress * 100)}%` }}
      />
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6"
      >
        <a
          href="#hero"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 dark:text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 font-mono text-sm font-bold text-white shadow-md shadow-violet-500/25">
            {CANDIDATE.initials}
          </span>
          <span>Julie Kumari</span>
        </a>

        <ul className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-violet-600 dark:text-violet-400'
                      : 'text-slate-600 hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-400'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <div className="relative">
            <button
              type="button"
              onClick={() => setThemeMenuOpen((prev) => !prev)}
              aria-label="Switch visual theme"
              aria-expanded={themeMenuOpen}
              className="flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100 px-2.5 text-xs font-medium text-slate-700 transition hover:border-violet-500/50 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
            >
              <Palette className="h-3.5 w-3.5 text-violet-500" />
              <span className="hidden sm:inline">
                {THEMES.find((t) => t.id === theme)?.label}
              </span>
            </button>
            {themeMenuOpen && (
              <div
                role="menu"
                className="glass-card absolute right-0 mt-2 w-40 rounded-2xl p-1.5 shadow-2xl"
              >
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={theme === t.id}
                    onClick={() => {
                      setTheme(t.id);
                      setThemeMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition ${
                      theme === t.id
                        ? 'bg-violet-600 text-white'
                        : 'text-slate-700 hover:bg-violet-500/10 dark:text-slate-200'
                    }`}
                  >
                    <span>{t.label}</span>
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: t.accentHex }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href={CANDIDATE.resumeUrl}
            download="Julieresumeupdated.pdf"
            className="hidden items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:bg-violet-500 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>

          <Link
            to="/admin"
            className="hidden rounded-xl border border-slate-200 px-3 py-2 font-mono text-xs text-slate-600 transition hover:border-violet-500/50 hover:text-violet-500 dark:border-white/10 dark:text-slate-400 lg:inline-flex"
          >
            Admin
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-700 dark:border-white/10 dark:text-slate-200 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-slate-200/70 bg-white/95 px-4 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-[#07080d]/95 md:hidden">
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-violet-500/10 hover:text-violet-500 dark:text-slate-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="flex items-center gap-3 pt-2">
              <a
                href={CANDIDATE.resumeUrl}
                download="Julieresumeupdated.pdf"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </a>
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-slate-200 px-3.5 py-2 font-mono text-xs text-slate-600 dark:border-white/10 dark:text-slate-300"
              >
                Admin
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
