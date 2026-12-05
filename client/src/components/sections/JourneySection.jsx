import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, BookOpen, ExternalLink, GraduationCap } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { TRAINING } from '../../utils/constants';

export function JourneySection({ education = [], certificates = [] }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const timelineItems = [
    ...TRAINING.map((t) => ({
      id: t.id,
      badge: 'Training',
      title: t.title,
      subtitle: t.organization,
      period: t.period,
      detail: t.description,
      badgeImage: '/certs/lpu-codequest.svg',
      certificateUrl: t.certificateUrl || '',
      icon: BookOpen,
      accent: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
    })),
    ...certificates.map((c) => ({
      id: c._id || c.title,
      badge: 'Certificate',
      title: c.title,
      subtitle: c.issuer,
      period: c.date,
      detail: `Verified certification issued by ${c.issuer}.`,
      badgeImage: c.badgeImage || '',
      certificateUrl: c.certificateUrl || '',
      icon: Award,
      accent: 'text-violet-400 border-violet-500/30 bg-violet-500/10',
    })),
    ...education.map((e) => ({
      id: e._id || e.institution,
      badge: 'Education',
      title: `${e.degree} (${e.score})`,
      subtitle: `${e.institution} — ${e.location}`,
      period: e.period,
      detail: `Academic milestone at ${e.institution}.`,
      badgeImage: '',
      certificateUrl: '',
      icon: GraduationCap,
      accent: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    })),
  ];

  return (
    <section id="journey" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="03 // Journey"
          title="Training, Certifications & Education"
          subtitle="Academic foundation, intensive DSA bootcamp training, and cloud/AI certifications."
        />

        <div ref={containerRef} className="relative ml-3 pl-6 sm:ml-6 sm:pl-8">
          <div aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-0.5 bg-violet-500/15" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute bottom-0 left-0 top-0 w-0.5 bg-gradient-to-b from-violet-500 via-cyan-400 to-emerald-400 shadow-[0_0_12px_rgba(34,211,238,0.65)]"
          />

          {timelineItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="relative mb-8 last:mb-0"
              >
                <span className="absolute -left-[37px] top-5 flex h-6 w-6 items-center justify-center rounded-full border border-violet-500/60 bg-[#07080d] text-violet-400 shadow-[0_0_12px_rgba(139,92,246,0.5)] sm:-left-[45px]">
                  <Icon className="h-3.5 w-3.5" />
                </span>

                <div className="glass-card flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:p-6">
                  <div className="flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${item.accent}`}
                      >
                        {item.badge}
                      </span>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {item.period}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="mt-0.5 text-sm font-medium text-violet-600 dark:text-violet-300">
                      {item.subtitle}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.detail}
                    </p>

                    {(item.badge === 'Certificate' || item.badge === 'Training') && (
                      <div className="mt-3">
                        {item.certificateUrl ? (
                          <a
                            href={item.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${item.subtitle} ${item.title} certificate (opens in a new tab)`}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 font-mono text-xs font-medium text-violet-500 transition hover:bg-violet-500/20 dark:text-violet-300"
                          >
                            View Certificate <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 px-3 py-1.5 font-mono text-[11px] text-slate-500 dark:border-white/15 dark:text-slate-400">
                            <ExternalLink className="h-3 w-3" />
                            Certificate URL (Placeholder)
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {item.badgeImage && (
                    <img
                      src={item.badgeImage}
                      alt={`${item.subtitle} badge`}
                      width={80}
                      height={80}
                      loading="lazy"
                      className="h-20 w-20 shrink-0 rounded-2xl border border-white/10 object-cover"
                    />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
