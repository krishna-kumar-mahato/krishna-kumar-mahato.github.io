import { useState } from 'react'
import { Link } from 'react-router-dom'
import { categories, categoryColor, formatMonth, projects } from '../lib/content.js'
import SectionHead from './SectionHead.jsx'

export default function Projects() {
  const [active, setActive] = useState(() => new Set(categories))

  const toggle = (cat) =>
    setActive((prev) => {
      const next = new Set(prev)
      next.has(cat) ? next.delete(cat) : next.add(cat)
      return next
    })

  const visible = projects.filter((p) => active.has(p.category))

  return (
    <section id="projects" className="mx-auto max-w-5xl scroll-mt-20 px-5 py-16">
      <SectionHead index="04" title="Projects" />
      <p className="mb-6 max-w-2xl text-slate-500 dark:text-slate-400">
        Selected work in valuation, quantitative finance, and analysis. Open a project for
        the full write-up — each one includes its own chart of the underlying numbers.
      </p>

      {/* Category filter */}
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((cat) => {
          const on = active.has(cat)
          return (
            <button
              key={cat}
              onClick={() => toggle(cat)}
              className={`flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                on
                  ? 'border-transparent bg-slate-100 dark:bg-navy-800'
                  : 'border-slate-200 opacity-40 dark:border-navy-700'
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: categoryColor[cat] }}
              />
              {cat}
            </button>
          )
        })}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {visible.map((p) => (
          <Link
            key={p.slug}
            to={`/projects/${p.slug}`}
            className="group flex flex-col rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition hover:-translate-y-1 hover:border-gold-500 hover:shadow-lg dark:border-navy-700 dark:bg-navy-900/60"
          >
            <div className="flex items-center justify-between gap-3">
              <span
                className="rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider text-navy-950"
                style={{ background: categoryColor[p.category] }}
              >
                {p.category}
              </span>
              <span className="text-xs font-medium text-slate-400">
                {formatMonth(p.date)}
              </span>
            </div>

            <h3 className="mt-4 font-display text-xl font-semibold group-hover:text-gold-600 dark:group-hover:text-gold-400">
              {p.title}
            </h3>
            <p className="mt-2 flex-1 text-sm text-slate-500 dark:text-slate-400">
              {p.summary}
            </p>

            {p.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-slate-200 px-2.5 py-0.5 text-xs text-slate-500 dark:border-navy-700 dark:text-slate-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}

            <span className="mt-5 text-sm font-semibold text-gold-600 dark:text-gold-400">
              Read the write-up →
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
