import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="flex flex-col items-center px-5 pb-24 pt-40 text-center">
      <p className="font-display text-6xl font-bold text-gold-500">404</p>
      <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">
        That page doesn't exist.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-full bg-gold-500 px-7 py-3 text-sm font-semibold text-navy-950 transition hover:bg-gold-400"
      >
        Back to home
      </Link>
    </main>
  )
}
