import { profile } from '../lib/content.js'
import SectionHead from './SectionHead.jsx'

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl scroll-mt-20 px-5 py-16 text-center">
      <div className="flex justify-center">
        <SectionHead index="05" title="Get in touch" />
      </div>
      <p className="mx-auto max-w-lg text-slate-500 dark:text-slate-400">
        Based in {profile.location}. Open to working-student roles, internships, and
        graduate opportunities in finance — the fastest way to reach me is by email.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="rounded-full bg-gold-500 px-7 py-3 text-sm font-semibold text-navy-950 shadow-lg shadow-gold-500/25 transition hover:-translate-y-0.5 hover:bg-gold-400"
        >
          {profile.email}
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-slate-300 px-7 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-gold-500 hover:text-gold-600 dark:border-navy-700 dark:hover:text-gold-400"
        >
          LinkedIn
        </a>
      </div>
    </section>
  )
}
