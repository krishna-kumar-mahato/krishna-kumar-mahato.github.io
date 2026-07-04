import { profile } from '../lib/content.js'

export default function Hero() {
  const cvUrl = import.meta.env.BASE_URL + profile.cv

  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-36 text-center">
      {/* subtle rising chart line */}
      <svg
        viewBox="0 0 1200 300"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 w-full opacity-30"
      >
        <path
          d="M0,260 L100,240 L200,252 L300,215 L400,225 L500,185 L600,200 L700,155 L800,170 L900,120 L1000,135 L1100,80 L1200,45"
          fill="none"
          stroke="var(--color-gold-500)"
          strokeWidth="2.5"
        />
      </svg>

      <div className="relative mx-auto max-w-3xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 dark:text-gold-400">
          {profile.tagline}
        </p>
        <h1 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
          {profile.name}
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-slate-500 dark:text-slate-400">
          {profile.intro}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href={cvUrl}
            download
            className="rounded-full bg-gold-500 px-7 py-3 text-sm font-semibold text-navy-950 shadow-lg shadow-gold-500/25 transition hover:-translate-y-0.5 hover:bg-gold-400"
          >
            Download CV
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-slate-300 px-7 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-gold-500 hover:text-gold-600 dark:border-navy-700 dark:hover:text-gold-400"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-slate-300 px-7 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-gold-500 hover:text-gold-600 dark:border-navy-700 dark:hover:text-gold-400"
          >
            GitHub
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full border border-slate-300 px-7 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-gold-500 hover:text-gold-600 dark:border-navy-700 dark:hover:text-gold-400"
          >
            Email
          </a>
        </div>
      </div>
    </section>
  )
}
