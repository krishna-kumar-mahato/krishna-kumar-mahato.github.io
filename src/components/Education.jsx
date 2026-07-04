import { education } from '../lib/content.js'
import SectionHead from './SectionHead.jsx'

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-5xl scroll-mt-20 px-5 py-16">
      <SectionHead index="02" title="Education" />
      <div className="border-l-2 border-slate-200 pl-8 dark:border-navy-700">
        {education.map((e) => (
          <div key={e.degree} className="relative pb-10 last:pb-0">
            <span className="absolute -left-[41px] top-1.5 h-3.5 w-3.5 rounded-full bg-gold-500 ring-4 ring-white dark:ring-navy-950" />
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-600 dark:text-gold-400">
              {e.start} — {e.end}
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold">{e.degree}</h3>
            <p className="font-medium text-slate-600 dark:text-gold-300/80">
              {e.institution} · {e.location}
            </p>
            <ul className="mt-2 space-y-1 text-sm text-slate-500 dark:text-slate-400">
              {e.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
