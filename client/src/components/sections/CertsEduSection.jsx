import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';

export function CertsEduSection({ certificates = [], education = [] }) {
  return (
    <section id="credentials" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="06 // Certifications & Education"
          title="Credentials & Academic Background"
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Certificates */}
          <div className="space-y-4 lg:col-span-5">
            <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
              <Award className="h-4 w-4" />
              Certifications
            </h3>
            {certificates.map((cert) => {
              const url = cert.certificateUrl || cert.credentialUrl;
              return (
                <div
                  key={cert._id || cert.title}
                  className="glass-card flex items-start justify-between gap-4 rounded-2xl p-5"
                >
                  <div className="flex items-start gap-3.5">
                    {cert.badgeImage ? (
                      <img
                        src={cert.badgeImage}
                        alt={`${cert.issuer} ${cert.title} badge`}
                        width={52}
                        height={52}
                        loading="lazy"
                        className="h-13 w-13 shrink-0 rounded-xl border border-white/10"
                      />
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                        <Award className="h-6 w-6" />
                      </div>
                    )}

                    <div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">
                        {cert.title}
                      </h4>
                      <p className="mt-0.5 text-sm text-cyan-600 dark:text-cyan-400">
                        {cert.issuer} • {cert.date}
                      </p>
                      {cert.credentialId && (
                        <p className="mt-1 font-mono text-[11px] text-slate-400">
                          ID: {cert.credentialId}
                        </p>
                      )}
                      <div className="mt-3">
                        {url ? (
                          <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${cert.issuer} ${cert.title} certificate (opens in a new tab)`}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 font-mono text-xs font-medium text-violet-500 transition hover:bg-violet-500/20 dark:text-violet-300"
                          >
                            View Certificate <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 px-3 py-1 font-mono text-[11px] text-slate-500 dark:border-white/15 dark:text-slate-400">
                            <ExternalLink className="h-3 w-3" />
                            Certificate URL (Placeholder)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Education */}
          <div className="space-y-4 lg:col-span-7">
            <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              <GraduationCap className="h-4 w-4" />
              Education
            </h3>
            {education.map((edu) => (
              <div key={edu._id || edu.institution} className="glass-card rounded-2xl p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {edu.institution}
                    </h4>
                    <p className="mt-0.5 text-sm font-medium text-violet-600 dark:text-violet-300">
                      {edu.degree}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {edu.period}
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
                  <span className="rounded-md bg-emerald-500/10 px-2.5 py-1 font-mono font-medium text-emerald-600 dark:text-emerald-400">
                    {edu.score}
                  </span>
                  <span>{edu.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
