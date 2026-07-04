import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { PALETTE } from '../lib/content.js'

const GOLD = '#d4a94e'

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  const p = payload[0]
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-lg dark:border-navy-700 dark:bg-navy-900">
      <p className="font-medium">{p.payload.label ?? label}</p>
      <p className="text-gold-600 dark:text-gold-400">{p.value}</p>
    </div>
  )
}

const axisTick = { fontSize: 12, fill: 'currentColor', opacity: 0.6 }

/**
 * Renders the optional `chart:` block from a project's frontmatter:
 *
 *   chart:
 *     type: bar | line | area | pie
 *     title: Implied value per share (€)
 *     data:
 *       - { label: DCF, value: 48.2 }
 *       - { label: Comps, value: 44.5 }
 */
export default function ProjectChart({ chart }) {
  if (!chart?.data?.length) return null
  const data = chart.data
  const type = (chart.type || 'bar').toLowerCase()

  let body
  if (type === 'pie') {
    body = (
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="label" innerRadius="45%" outerRadius="75%" paddingAngle={3}>
          {data.map((_, i) => (
            <Cell key={i} fill={PALETTE[i % PALETTE.length]} stroke="none" />
          ))}
        </Pie>
        <Tooltip content={<ChartTooltip />} />
      </PieChart>
    )
  } else if (type === 'line') {
    body = (
      <LineChart data={data} margin={{ top: 10, right: 16, bottom: 0, left: -16 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.12} />
        <XAxis dataKey="label" tick={axisTick} tickLine={false} />
        <YAxis tick={axisTick} tickLine={false} />
        <Tooltip content={<ChartTooltip />} />
        <Line type="monotone" dataKey="value" stroke={GOLD} strokeWidth={2.5} dot={{ fill: GOLD, r: 3.5 }} />
      </LineChart>
    )
  } else if (type === 'area') {
    body = (
      <AreaChart data={data} margin={{ top: 10, right: 16, bottom: 0, left: -16 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.12} />
        <XAxis dataKey="label" tick={axisTick} tickLine={false} />
        <YAxis tick={axisTick} tickLine={false} />
        <Tooltip content={<ChartTooltip />} />
        <Area type="monotone" dataKey="value" stroke={GOLD} strokeWidth={2.5} fill={GOLD} fillOpacity={0.18} />
      </AreaChart>
    )
  } else {
    body = (
      <BarChart data={data} margin={{ top: 10, right: 16, bottom: 0, left: -16 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.12} vertical={false} />
        <XAxis dataKey="label" tick={axisTick} tickLine={false} />
        <YAxis tick={axisTick} tickLine={false} />
        <Tooltip content={<ChartTooltip />} cursor={{ fill: 'currentColor', opacity: 0.06 }} />
        <Bar dataKey="value" fill={GOLD} radius={[6, 6, 0, 0]} maxBarSize={64} />
      </BarChart>
    )
  }

  return (
    <figure className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/50 p-5 dark:border-navy-700 dark:bg-navy-900/60">
      {chart.title && (
        <figcaption className="mb-4 font-display text-base font-semibold">
          {chart.title}
        </figcaption>
      )}
      <ResponsiveContainer width="100%" height={300}>
        {body}
      </ResponsiveContainer>
    </figure>
  )
}
