import { useState } from 'react'
import { Link } from 'react-router-dom'
import ThemeToggle from './ThemeToggle.jsx'

const links = [
  { label: 'About', hash: '#about' },
  { label: 'Education', hash: '#education' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Projects', hash: '#projects' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-md dark:border-navy-700/60 dark:bg-navy-950/85">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
        <Link to="/" className="font-display text-2xl font-bold tracking-tight">
          K<span className="text-gold-500">M</span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
          {links.map((l) => (
            <Link
              key={l.hash}
              to={{ pathname: '/', hash: l.hash }}
              className="text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to={{ pathname: '/', hash: '#contact' }}
            className="rounded-full border border-gold-500 px-4 py-1.5 text-gold-600 transition hover:bg-gold-500 hover:text-navy-950 dark:text-gold-400"
          >
            Get in touch
          </Link>
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="flex flex-col gap-1.5 p-2"
          >
            <span className="h-0.5 w-6 bg-current" />
            <span className="h-0.5 w-6 bg-current" />
            <span className="h-0.5 w-6 bg-current" />
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-slate-200 bg-white px-5 py-4 text-center dark:border-navy-700 dark:bg-navy-900 md:hidden">
          {[...links, { label: 'Contact', hash: '#contact' }].map((l) => (
            <Link
              key={l.hash}
              to={{ pathname: '/', hash: l.hash }}
              onClick={() => setOpen(false)}
              className="rounded py-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-navy-800"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
