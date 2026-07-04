import { profile } from '../lib/content.js'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500 dark:border-navy-700 dark:text-slate-400">
      <p>
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </p>
      <p className="mt-1">
        <a href={`mailto:${profile.email}`} className="hover:text-gold-600 dark:hover:text-gold-400">
          {profile.email}
        </a>
      </p>
    </footer>
  )
}
