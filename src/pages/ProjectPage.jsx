import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { getProject, profile } from '../lib/content.js'
import { categoryColor, formatMonth } from '../components/ProjectsGraph.jsx'
import NotFound from './NotFound.jsx'

export default function ProjectPage() {
  const { slug } = useParams()
  const project = getProject(slug)

  useEffect(() => {
    if (project) document.title = `${project.title} — ${profile.name}`
    return () => {
      document.title = `${profile.name} — Finance Portfolio`
    }
  }, [project])

  if (!project) return <NotFound />

  return (
    <main className="mx-auto max-w-3xl px-5 pb-20 pt-28">
      <Link
        to={{ pathname: '/', hash: '#projects' }}
        className="text-sm font-medium text-slate-500 transition hover:text-gold-600 dark:text-slate-400 dark:hover:text-gold-400"
      >
        ← Back to all projects
      </Link>

      <header className="mt-6 border-b border-slate-200 pb-8 dark:border-navy-700">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider">
          <span
            className="rounded-full px-3 py-1 text-navy-950"
            style={{ background: categoryColor[project.category] }}
          >
            {project.category}
          </span>
          <span className="text-slate-400">{formatMonth(project.date)}</span>
          <span className="text-slate-400">Score {project.metric}/100</span>
        </div>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight">
          {project.title}
        </h1>
        <p className="mt-3 text-lg text-slate-500 dark:text-slate-400">{project.summary}</p>
        {project.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-500 dark:border-navy-700 dark:text-slate-400"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </header>

      <article className="prose prose-slate mt-8 max-w-none dark:prose-invert prose-headings:font-display prose-a:text-gold-600 dark:prose-a:text-gold-400 prose-img:rounded-xl">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{project.content}</ReactMarkdown>
      </article>
    </main>
  )
}
