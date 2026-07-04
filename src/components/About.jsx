import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { about } from '../lib/content.js'
import SectionHead from './SectionHead.jsx'

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl scroll-mt-20 px-5 py-16">
      <SectionHead index="01" title="About Me" />
      <div className="prose prose-slate max-w-3xl dark:prose-invert prose-headings:font-display prose-a:text-gold-600 dark:prose-a:text-gold-400">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{about}</ReactMarkdown>
      </div>
    </section>
  )
}
