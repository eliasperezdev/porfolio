const fs = require('node:fs')
const path = require('node:path')
const matter = require('gray-matter')

const directory = path.join(process.cwd(), 'content', 'technical-posts')
const files = fs.existsSync(directory)
  ? fs.readdirSync(directory).filter((file) => file.endsWith('.mdx'))
  : []
const slugs = files.map((file) => file.replace(/\.mdx$/, ''))
const duplicates = slugs.filter((slug, index) => slugs.indexOf(slug) !== index)
const datePattern = /^\d{4}-\d{2}-\d{2}$/

if (duplicates.length) throw new Error(`Slugs duplicados: ${[...new Set(duplicates)].join(', ')}`)

for (const file of files) {
  const { data } = matter(fs.readFileSync(path.join(directory, file), 'utf8'))
  const validDate = typeof data.date === 'string' && datePattern.test(data.date) &&
    !Number.isNaN(new Date(`${data.date}T00:00:00Z`).getTime())
  const validTags = Array.isArray(data.tags) && data.tags.length > 0 &&
    data.tags.every((tag) => typeof tag === 'string' && tag.trim())
  if (typeof data.title !== 'string' || !data.title.trim() || !validDate || !validTags ||
      typeof data.excerpt !== 'string' || !data.excerpt.trim()) {
    throw new Error(`Frontmatter inválido en content/technical-posts/${file}`)
  }
}

console.log(`Validación correcta: ${files.length} post(s) técnico(s).`)