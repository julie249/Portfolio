import { useState } from 'react';
import { Check, CheckCircle2, Clock, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { CANDIDATE } from '../../utils/constants';
import { portfolioApi } from '../../services/api';

export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [submitting, setSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState('');

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: 'idle', text: '' });

    try {
      const res = await portfolioApi.submitContact(form);
      setStatus({ type: 'success', text: res.message || 'Message sent successfully!' });
      setForm({ name: '', email: '', message: '', website: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err?.response?.data?.message || 'Unable to send message. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="07 // Contact"
          title="Let's Connect"
          subtitle="Have an opportunity, project idea, or question? Send a message directly."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Info + Copyable Details */}
          <div className="space-y-4 lg:col-span-5">
            <div className="glass-card space-y-5 rounded-3xl p-6 sm:p-7">
              <div className="flex items-center justify-between rounded-2xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3">
                <span className="flex items-center gap-2 font-mono text-xs font-medium text-emerald-500">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Available for collaboration
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                  <Clock className="h-3 w-3" /> ~24h reply
                </span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${CANDIDATE.email}`}
                  className="flex items-center gap-3.5 text-sm text-slate-700 transition hover:text-violet-500 dark:text-slate-300"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase text-slate-400">Email</p>
                    <p className="font-medium">{CANDIDATE.email}</p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('email', CANDIDATE.email)}
                  aria-label="Copy email address"
                  className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-violet-500 hover:text-violet-500 dark:border-white/10 dark:text-slate-400"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2">
                <a
                  href={`tel:${CANDIDATE.phone}`}
                  className="flex items-center gap-3.5 text-sm text-slate-700 transition hover:text-violet-500 dark:text-slate-300"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-500">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase text-slate-400">Phone</p>
                    <p className="font-medium">{CANDIDATE.phone}</p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', CANDIDATE.phone)}
                  aria-label="Copy phone number"
                  className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-violet-500 hover:text-violet-500 dark:border-white/10 dark:text-slate-400"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {copiedField && (
                <p role="status" className="font-mono text-xs text-emerald-400">
                  Copied {copiedField} to clipboard!
                </p>
              )}

              <div className="flex items-center gap-3.5 text-sm text-slate-700 dark:text-slate-300">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase text-slate-400">Location</p>
                  <p className="font-medium">{CANDIDATE.location}</p>
                </div>
              </div>

              <div className="flex gap-3 border-t border-slate-200/70 pt-4 dark:border-white/10">
                <a
                  href={CANDIDATE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-xs font-medium text-slate-700 transition hover:border-violet-500 dark:border-white/10 dark:text-slate-200"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  href={CANDIDATE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-xs font-medium text-slate-700 transition hover:border-violet-500 dark:border-white/10 dark:text-slate-200"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="glass-card space-y-5 rounded-3xl p-6 sm:p-8">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs font-medium text-slate-600 dark:text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-violet-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs font-medium text-slate-600 dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-violet-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs font-medium text-slate-600 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  minLength={10}
                  maxLength={2000}
                  placeholder="Tell me about your project or opportunity..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-violet-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm ${
                    status.type === 'success'
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                      : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {status.type === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                  <span>{status.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
