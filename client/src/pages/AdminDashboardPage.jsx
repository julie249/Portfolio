import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Check, LogOut, Plus, Save, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { adminApi, portfolioApi } from '../services/api';

const TABS = ['Projects', 'Skills', 'Certificates', 'Messages', 'Site Status'];

export function AdminDashboardPage() {
  const { admin, loading: authLoading, logout } = useAuth();
  const [tab, setTab] = useState('Projects');
  const [projects, setProjects] = useState([]);
  const [selectedProj, setSelectedProj] = useState(null);
  const [skills, setSkills] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [messages, setMessages] = useState([]);
  const [siteConfig, setSiteConfig] = useState({
    statusPillEnabled: true,
    statusPillText: 'Open to internships and opportunities',
  });
  const [feedback, setFeedback] = useState('');

  const [newSkill, setNewSkill] = useState({ name: '', category: 'Frontend', proficiency: 80 });
  const [newCert, setNewCert] = useState({
    title: '',
    issuer: '',
    date: '',
    certificateUrl: '',
    credentialId: '',
  });

  const loadAll = async () => {
    const [portfolio, msgs] = await Promise.all([portfolioApi.getAll(), adminApi.getMessages()]);
    setProjects(portfolio.projects);
    if (portfolio.projects?.length > 0) setSelectedProj(portfolio.projects[0]);
    setSkills(portfolio.skills);
    setCertificates(portfolio.certificates);
    if (portfolio.siteConfig) setSiteConfig(portfolio.siteConfig);
    setMessages(msgs);
  };

  useEffect(() => {
    if (admin) {
      loadAll().catch(() => setFeedback('Failed to load admin data'));
    }
  }, [admin]);

  if (!authLoading && !admin) {
    return <Navigate to="/admin" replace />;
  }

  const notify = (msg) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 3000);
  };

  const handleSaveProject = async (e) => {
    e.preventDefault();
    if (!selectedProj) return;
    const updated = await adminApi.updateProject(selectedProj._id, {
      tagline: selectedProj.tagline,
      problem: selectedProj.problem,
      solution: selectedProj.solution,
      description: selectedProj.description,
      githubUrl: selectedProj.githubUrl,
      liveUrl: selectedProj.liveUrl,
      imageUrl: selectedProj.imageUrl,
      status: selectedProj.status,
    });
    setProjects((prev) => prev.map((p) => (p._id === updated._id ? { ...p, ...updated } : p)));
    notify(`Updated ${updated.title}`);
  };

  const handleCreateSkill = async (e) => {
    e.preventDefault();
    const created = await adminApi.createSkill({
      ...newSkill,
      proficiency: Number(newSkill.proficiency),
    });
    setSkills((prev) => [...prev, created]);
    setNewSkill({ name: '', category: 'Frontend', proficiency: 80 });
    notify('Skill added');
  };

  const handleDeleteSkill = async (id) => {
    await adminApi.deleteSkill(id);
    setSkills((prev) => prev.filter((s) => s._id !== id));
    notify('Skill deleted');
  };

  const handleCreateCert = async (e) => {
    e.preventDefault();
    const created = await adminApi.createCertificate(newCert);
    setCertificates((prev) => [...prev, created]);
    setNewCert({ title: '', issuer: '', date: '', certificateUrl: '', credentialId: '' });
    notify('Certificate added');
  };

  const handleDeleteCert = async (id) => {
    await adminApi.deleteCertificate(id);
    setCertificates((prev) => prev.filter((c) => c._id !== id));
    notify('Certificate deleted');
  };

  const handleMarkRead = async (id) => {
    const updated = await adminApi.markMessageRead(id);
    setMessages((prev) => prev.map((m) => (m._id === id ? updated : m)));
  };

  const handleDeleteMessage = async (id) => {
    await adminApi.deleteMessage(id);
    setMessages((prev) => prev.filter((m) => m._id !== id));
    notify('Message deleted');
  };

  const handleSaveConfig = async (e) => {
    e.preventDefault();
    const updated = await adminApi.updateConfig(siteConfig);
    setSiteConfig(updated);
    notify('Status pill settings saved');
  };

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Admin Dashboard</h1>
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
              Signed in as {admin?.email} • 3 Curated Projects
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 dark:border-white/10 dark:text-slate-300"
            >
              View Site
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600/90 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-500"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>

        {feedback && (
          <div className="mb-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-400">
            {feedback}
          </div>
        )}

        <div className="mb-6 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-xl px-4 py-2 font-mono text-xs font-medium transition ${
                tab === t
                  ? 'bg-violet-600 text-white'
                  : 'glass-card text-slate-600 dark:text-slate-300'
              }`}
            >
              {t}
              {t === 'Messages' && messages.filter((m) => !m.read).length > 0 && (
                <span className="ml-2 rounded-full bg-cyan-500 px-1.5 py-0.5 text-[10px] text-slate-950">
                  {messages.filter((m) => !m.read).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Projects Tab (Strictly the 3 CV projects) */}
        {tab === 'Projects' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              {projects.map((p) => (
                <button
                  key={p._id}
                  type="button"
                  onClick={() => setSelectedProj(p)}
                  className={`glass-card w-full rounded-2xl p-4 text-left transition ${
                    selectedProj?._id === p._id ? 'border-violet-500 ring-1 ring-violet-500' : ''
                  }`}
                >
                  <p className="font-semibold text-slate-900 dark:text-white">{p.title}</p>
                  <p className="font-mono text-xs text-slate-400">
                    {p.category} • {p.period}
                  </p>
                </button>
              ))}
            </div>

            {selectedProj && (
              <form
                onSubmit={handleSaveProject}
                className="glass-card space-y-3 rounded-2xl p-5 lg:col-span-8"
              >
                <h2 className="font-mono text-xs font-semibold uppercase text-violet-400">
                  Edit {selectedProj.title}
                </h2>
                <input
                  placeholder="Tagline"
                  value={selectedProj.tagline || ''}
                  onChange={(e) => setSelectedProj({ ...selectedProj, tagline: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
                />
                <textarea
                  rows={2}
                  placeholder="Problem"
                  value={selectedProj.problem || ''}
                  onChange={(e) => setSelectedProj({ ...selectedProj, problem: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
                />
                <textarea
                  rows={2}
                  placeholder="Solution"
                  value={selectedProj.solution || ''}
                  onChange={(e) => setSelectedProj({ ...selectedProj, solution: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
                />
                <div className="grid gap-2 sm:grid-cols-2">
                  <input
                    placeholder="GitHub URL"
                    value={selectedProj.githubUrl || ''}
                    onChange={(e) => setSelectedProj({ ...selectedProj, githubUrl: e.target.value })}
                    className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Live URL"
                    value={selectedProj.liveUrl || ''}
                    onChange={(e) => setSelectedProj({ ...selectedProj, liveUrl: e.target.value })}
                    className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
                  />
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  <input
                    placeholder="Cover Image URL"
                    value={selectedProj.imageUrl || ''}
                    onChange={(e) => setSelectedProj({ ...selectedProj, imageUrl: e.target.value })}
                    className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Status (e.g. Live, Completed)"
                    value={selectedProj.status || ''}
                    onChange={(e) => setSelectedProj({ ...selectedProj, status: e.target.value })}
                    className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white"
                >
                  <Save className="h-4 w-4" /> Save Changes
                </button>
              </form>
            )}
          </div>
        )}

        {/* Skills Tab */}
        {tab === 'Skills' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleCreateSkill}
              className="glass-card space-y-3 rounded-2xl p-5 lg:col-span-4"
            >
              <h2 className="font-mono text-xs font-semibold uppercase text-violet-400">
                Add Skill
              </h2>
              <input
                required
                placeholder="Skill name"
                value={newSkill.name}
                onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <select
                value={newSkill.category}
                onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#0f121d] px-3 py-2 text-sm"
              >
                <option value="Languages">Languages</option>
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Databases">Databases</option>
                <option value="Tools">Tools</option>
                <option value="CS Fundamentals">CS Fundamentals</option>
                <option value="Soft Skills">Soft Skills</option>
              </select>
              <input
                type="number"
                min={1}
                max={100}
                value={newSkill.proficiency}
                onChange={(e) => setNewSkill({ ...newSkill, proficiency: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-violet-600 py-2.5 text-xs font-semibold text-white"
              >
                <Plus className="h-4 w-4" /> Add Skill
              </button>
            </form>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
              {skills.map((s) => (
                <div
                  key={s._id}
                  className="glass-card flex items-center justify-between rounded-2xl p-4"
                >
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{s.name}</p>
                    <p className="font-mono text-xs text-slate-400">
                      {s.category} • {s.proficiency}%
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteSkill(s._id)}
                    aria-label={`Delete ${s.name}`}
                    className="rounded-lg p-2 text-rose-400 hover:bg-rose-500/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certificates Tab */}
        {tab === 'Certificates' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleCreateCert}
              className="glass-card space-y-3 rounded-2xl p-5 lg:col-span-4"
            >
              <h2 className="font-mono text-xs font-semibold uppercase text-violet-400">
                Add Certificate
              </h2>
              <input
                required
                placeholder="Certificate title"
                value={newCert.title}
                onChange={(e) => setNewCert({ ...newCert, title: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Issuer"
                value={newCert.issuer}
                onChange={(e) => setNewCert({ ...newCert, issuer: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Date (e.g. Nov 2026)"
                value={newCert.date}
                onChange={(e) => setNewCert({ ...newCert, date: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <input
                placeholder="Certificate URL"
                value={newCert.certificateUrl}
                onChange={(e) => setNewCert({ ...newCert, certificateUrl: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <input
                placeholder="Credential ID (optional)"
                value={newCert.credentialId}
                onChange={(e) => setNewCert({ ...newCert, credentialId: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-violet-600 py-2.5 text-xs font-semibold text-white"
              >
                <Plus className="h-4 w-4" /> Add Certificate
              </button>
            </form>

            <div className="space-y-3 lg:col-span-8">
              {certificates.map((c) => (
                <div
                  key={c._id}
                  className="glass-card flex items-center justify-between rounded-2xl p-4"
                >
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{c.title}</p>
                    <p className="font-mono text-xs text-slate-400">
                      {c.issuer} • {c.date}
                      {c.certificateUrl ? ' • Link set' : ' • Link placeholder'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteCert(c._id)}
                    aria-label={`Delete ${c.title}`}
                    className="rounded-lg p-2 text-rose-400 hover:bg-rose-500/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Messages Tab */}
        {tab === 'Messages' && (
          <div className="space-y-3">
            {messages.length === 0 ? (
              <div className="glass-card rounded-2xl p-8 text-center text-sm text-slate-400">
                No contact messages yet.
              </div>
            ) : (
              messages.map((m) => (
                <div key={m._id} className="glass-card rounded-2xl p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-slate-900 dark:text-white">{m.name}</h3>
                        {!m.read && (
                          <span className="rounded-full bg-cyan-500/20 px-2 py-0.5 font-mono text-[10px] text-cyan-400">
                            New
                          </span>
                        )}
                      </div>
                      <p className="font-mono text-xs text-violet-400">{m.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {!m.read && (
                        <button
                          type="button"
                          onClick={() => handleMarkRead(m._id)}
                          aria-label="Mark as read"
                          className="rounded-lg border border-white/10 p-2 text-emerald-400 hover:bg-emerald-500/10"
                        >
                          <Check className="h-4 w-4" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeleteMessage(m._id)}
                        aria-label="Delete message"
                        className="rounded-lg border border-white/10 p-2 text-rose-400 hover:bg-rose-500/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{m.message}</p>
                </div>
              ))
            )}
          </div>
        )}

        {/* Site Status Tab */}
        {tab === 'Site Status' && (
          <form onSubmit={handleSaveConfig} className="glass-card max-w-lg space-y-4 rounded-2xl p-6">
            <h2 className="font-mono text-xs font-semibold uppercase text-violet-400">
              Hero Status Pill
            </h2>
            <label className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-200">
              <input
                type="checkbox"
                checked={siteConfig.statusPillEnabled}
                onChange={(e) =>
                  setSiteConfig({ ...siteConfig, statusPillEnabled: e.target.checked })
                }
                className="h-4 w-4 rounded border-white/20"
              />
              Show status pill in Hero
            </label>
            <input
              value={siteConfig.statusPillText}
              onChange={(e) => setSiteConfig({ ...siteConfig, statusPillText: e.target.value })}
              placeholder="Open to internships and opportunities"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white"
            >
              <Save className="h-4 w-4" /> Save Config
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
