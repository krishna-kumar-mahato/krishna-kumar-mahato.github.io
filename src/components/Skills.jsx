import { skills } from '../lib/content.js'
import SectionHead from './SectionHead.jsx'

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl scroll-mt-20 px-5 py-16">
      <SectionHead index="03" title="Skills" />
      <div className="grid gap-6 sm:grid-cols-2">
        {skills.categories.map((cat) => (
          <div
            key={cat.name}
            className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 dark:border-navy-700 dark:bg-navy-900/60"
          >
            <h3 className="mb-5 font-display text-lg font-semibold">{cat.name}</h3>
            <div className="space-y-4">
              {cat.skills.map((s) => (
                <div key={s.name}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="font-medium">{s.name}</span>
                    <span className="text-slate-400">{s.level}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-navy-700">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-gold-600 to-gold-400 transition-[width] duration-700"
                      style={{ width: `${s.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
