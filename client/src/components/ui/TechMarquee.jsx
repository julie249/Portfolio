const STACK_ITEMS = [
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Tailwind CSS',
  'JavaScript',
  'C++',
  'C',
  'MySQL',
  'PostgreSQL',
  'REST APIs',
  'Git & GitHub',
];

export function TechMarquee() {
  const repeated = [...STACK_ITEMS, ...STACK_ITEMS];

  return (
    <div
      aria-label="Core Technologies"
      className="relative overflow-hidden border-y border-slate-200/70 bg-white/40 py-3.5 dark:border-white/10 dark:bg-white/[0.02]"
    >
      <div className="animate-marquee flex items-center gap-8">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="flex items-center gap-3 whitespace-nowrap font-mono text-xs font-medium uppercase tracking-widest text-slate-500 dark:text-slate-400"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
