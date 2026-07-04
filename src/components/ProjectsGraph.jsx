import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  CartesianGrid,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from 'recharts'
import { categories, projects } from '../lib/content.js'
import SectionHead from './SectionHead.jsx'

const PALETTE = ['#d4a94e', '#3ecf8e', '#60a5fa', '#f472b6', '#c084fc', '#fb923c', '#2dd4bf']

const categoryColor = Object.fromEntries(
  categories.map((c, i) => [c, PALETTE[i % PALETTE.length]]),
)

const MONTH = 30 * 24 * 3600 * 1000

function formatMonth(ts) {
  return new Date(ts).toLocaleDateString('en', { month: 'short', year: 'numeric' })
}

function GraphTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const p = payload[0].payload
  return (
    <div className="max-w-xs rounded-xl border border-slate-200 bg-white p-4 shadow-xl dark:border-navy-700 dark:bg-navy-900">
      <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: categoryColor[p.category] }}>
        {p.category} · {formatMonth(p.x)}
      </p>
      <p className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
        {p.title}
      </p>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{p.summary}</p>
      <p className="mt-2 text-xs text-slate-400">Click to read the full write-up →</p>
    </div>
  )
}

export default function ProjectsGraph() {
  const navigate = useNavigate()
  const [active, setActive] = useState(() => new Set(categories))

  const toggle = (cat) =>
    setActive((prev) => {
      const next = new Set(prev)
      next.has(cat) ? next.delete(cat) : next.add(cat)
      return next
    })

  const data = useMemo(
    () =>
      projects.map((p) => ({
        ...p,
        x: p.date.getTime(),
        y: p.metric,
        z: p.metric,
      })),
    [],
  )

  const visible = data.filter((d) => active.has(d.category))

  const [xMin, xMax] = useMemo(() => {
    const xs = data.map((d) => d.x)
    const min = Math.min(...xs)
    const max = Math.max(...xs)
    const pad = Math.max((max - min) * 0.1, 2 * MONTH)
    return [min - pad, max + pad]
  }, [data])

  return (
    <section id="projects" className="mx-auto max-w-5xl scroll-mt-20 px-5 py-16">
      <SectionHead index="04" title="Projects" />
      <p className="mb-6 max-w-2xl text-slate-500 dark:text-slate-400">
        Each bubble is a project — plotted by date and score, sized by score, colored by
        category. Hover for a summary, click to read the full write-up.
      </p>

      {/* Legend doubles as category filter */}
      <div className="mb-6 flex flex-wrap gap-2">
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

      <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 dark:border-navy-700 dark:bg-navy-900/60">
        <ResponsiveContainer width="100%" height={400}>
          <ScatterChart margin={{ top: 20, right: 24, bottom: 8, left: -12 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.12} />
            <XAxis
              type="number"
              dataKey="x"
              domain={[xMin, xMax]}
              tickFormatter={formatMonth}
              tick={{ fontSize: 12, fill: 'currentColor', opacity: 0.6 }}
              tickLine={false}
            />
            <YAxis
              type="number"
              dataKey="y"
              domain={[0, 100]}
              tick={{ fontSize: 12, fill: 'currentColor', opacity: 0.6 }}
              tickLine={false}
              label={{
                value: 'Score',
                angle: -90,
                position: 'insideLeft',
                offset: 20,
                style: { fill: 'currentColor', opacity: 0.5, fontSize: 12 },
              }}
            />
            <ZAxis type="number" dataKey="z" range={[250, 1000]} />
            <Tooltip content={<GraphTooltip />} cursor={{ strokeDasharray: '4 4' }} />
            {categories
              .filter((c) => active.has(c))
              .map((cat) => (
                <Scatter
                  key={cat}
                  name={cat}
                  data={visible.filter((d) => d.category === cat)}
                  fill={categoryColor[cat]}
                  fillOpacity={0.75}
                  stroke={categoryColor[cat]}
                  onClick={(point) => navigate(`/projects/${point.slug}`)}
                />
              ))}
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {/* Crawlable list: real <a> links so search engines (and keyboards) reach every project */}
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {projects
          .filter((p) => active.has(p.category))
          .map((p) => (
            <Link
              key={p.slug}
              to={`/projects/${p.slug}`}
              className="group rounded-xl border border-slate-200 p-4 transition hover:-translate-y-0.5 hover:border-gold-500 dark:border-navy-700"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: categoryColor[p.category] }}
                />
                <span style={{ color: categoryColor[p.category] }}>{p.category}</span>
                <span className="text-slate-400">· {formatMonth(p.date)}</span>
              </div>
              <p className="mt-1.5 font-display font-semibold group-hover:text-gold-600 dark:group-hover:text-gold-400">
                {p.title}
              </p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{p.summary}</p>
            </Link>
          ))}
      </div>
    </section>
  )
}

export { categoryColor, formatMonth }
