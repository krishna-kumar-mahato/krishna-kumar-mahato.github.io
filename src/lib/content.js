import matter from 'gray-matter'

import aboutRaw from '/content/about.md?raw'
import education from '/content/education.json'
import profile from '/content/profile.json'
import skills from '/content/skills.json'

// Auto-discover every markdown file in /content/projects.
// Dropping a new .md file there adds it to the site — no code changes.
const projectFiles = import.meta.glob('/content/projects/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

function toDate(value) {
  // Frontmatter dates may arrive as YAML Date objects or strings like "2025-06"
  return value instanceof Date ? value : new Date(String(value))
}

export const projects = Object.entries(projectFiles)
  .map(([path, raw]) => {
    const { data, content } = matter(raw)
    const slug = path.split('/').pop().replace(/\.md$/, '')
    return {
      slug,
      title: data.title || slug,
      category: data.category || 'Other',
      date: toDate(data.date),
      summary: data.summary || '',
      metric: Number(data.metric ?? 50),
      tags: data.tags || [],
      content,
    }
  })
  .sort((a, b) => b.date - a.date)

export const categories = [...new Set(projects.map((p) => p.category))]

export function getProject(slug) {
  return projects.find((p) => p.slug === slug)
}

export const about = aboutRaw
export { education, profile, skills }
