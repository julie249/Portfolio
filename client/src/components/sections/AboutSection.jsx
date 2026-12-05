import { motion } from 'framer-motion';
import { Code2, Cpu, Globe, Layers, Sparkles, User, Zap } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { TiltCard } from '../3d/TiltCard';
import { CANDIDATE } from '../../utils/constants';

const STATS = [
  { label: 'Full-Stack Projects', value: '3', icon: Layers },
  { label: 'DSA Problems Solved', value: '340+', icon: Code2 },
  { label: 'Core Technologies', value: '6+', icon: Cpu },
];

const WHAT_I_DO = [
  {
    title: 'Full-Stack Web Apps',
    detail: 'End-to-end MERN applications with clean REST APIs, MongoDB schemas, and JWT/RBAC.',
    icon: Globe,
  },
  {
    title: 'Real-Time Systems',
    detail: 'Socket.IO collaborative workspaces and interactive drag-and-drop Kanban experiences.',
    icon: Zap,
  },
  {
    title: 'AI-Integrated Apps',
    detail: 'Context-aware travel planners and emergency guidance chatbots using Grok & Gemini APIs.',
    icon: Sparkles,
  },
];

export function AboutSection({ githubProfile }) {
  const avatarUrl = '/julie-profile.jpg';

  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="01 // About Me"
          title="Engineering Full-Stack Experiences"
          subtitle="B.Tech Computer Science and Engineering student at Lovely Professional University, focused on building real-time and AI-powered web applications."
        />

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left: 3D-Tilt Framed Avatar + Currently Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="space-y-4 lg:col-span-5"
          >
            <TiltCard className="glass-card mx-auto max-w-sm rounded-3xl p-4">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#0b0f1c]">
                {avatarUrl ? (
                  <>
                    <img
                      src={avatarUrl}
                      alt={`${CANDIDATE.name} GitHub profile`}
                      width={460}
                      height={460}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4">
                      <p className="font-mono text-xs font-semibold text-white">{CANDIDATE.name}</p>
                      <p className="font-mono text-[11px] text-cyan-300">
                        @{githubProfile?.login || 'julie249'} • {CANDIDATE.location}
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                    <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-2xl bg-violet-600/20 text-violet-400">
                      <User className="h-10 w-10" />
                    </div>
                    <p className="font-mono text-xs font-semibold text-violet-400">
                      {CANDIDATE.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">GitHub avatar loads when online</p>
                  </div>
                )}
              </div>
            </TiltCard>

            <div className="glass-card mx-auto max-w-sm rounded-2xl p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-500">
                Currently
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                <li>• Pursuing B.Tech CSE at LPU (CGPA 7.10)</li>
                <li>• Building real-time &amp; AI-powered MERN apps</li>
                <li>• Practicing DSA on LeetCode &amp; GeeksforGeeks</li>
              </ul>
            </div>
          </motion.div>

          {/* Right: Bio + What I Do Trio + Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="space-y-5 lg:col-span-7"
          >
            <div className="glass-card space-y-4 rounded-3xl p-6 sm:p-8">
              <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
                I&apos;m <strong className="text-slate-900 dark:text-white">{CANDIDATE.name}</strong>,
                a B.Tech CSE student at{' '}
                <strong className="text-slate-900 dark:text-white">
                  Lovely Professional University, Punjab
                </strong>
                . I specialize in the <span className="font-medium text-violet-500">MERN stack</span>{' '}
                (MongoDB, Express.js, React.js, Node.js), crafting applications with real-time
                collaboration, JWT authentication, and AI integrations.
              </p>
              <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
                Alongside web development, I maintain a strong foundation in{' '}
                <strong className="text-slate-900 dark:text-white">
                  Data Structures &amp; Algorithms
                </strong>
                , OOP, and DBMS—having solved 190+ problems on LeetCode and 150+ problems on
                GeeksforGeeks.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {WHAT_I_DO.map(({ title, detail, icon: Icon }) => (
                <div key={title} className="glass-card rounded-2xl p-4">
                  <Icon className="mb-2 h-5 w-5 text-violet-500" />
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {STATS.map(({ label, value, icon: Icon }) => (
                <div key={label} className="glass-card rounded-2xl p-5">
                  <Icon className="mb-2 h-5 w-5 text-cyan-500" />
                  <p className="font-mono text-2xl font-bold text-slate-900 dark:text-white">
                    {value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
