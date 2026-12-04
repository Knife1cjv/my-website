import { markdownToHtml } from '../utils/markdown'

export interface Post {
  slug: string
  title: string
  date: string
  category: string
  summary: string
  minutes: number
  pinned: boolean
  cover: string
  html: string
}

/** 每篇文章一个 .md，构建期一次性读进来，纯静态也能拿到列表 */
const files = import.meta.glob('../content/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

const covers = [
  'linear-gradient(140deg, #4d7cfe, #8a6bff)',
  'linear-gradient(140deg, #17b79a, #4d7cfe)',
  'linear-gradient(140deg, #8a6bff, #ff6ea9)',
  'linear-gradient(140deg, #ff6ea9, #ffb35c)',
  'linear-gradient(140deg, #ffd84d, #43dfc0)',
]

function parseFrontmatter(raw: string) {
  const matched = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(raw.trim())
  if (!matched) return { meta: {} as Record<string, string>, body: raw }

  const meta: Record<string, string> = {}
  for (const line of matched[1].split('\n')) {
    const idx = line.indexOf(':')
    if (idx > 0) meta[line.slice(0, idx).trim()] = line.slice(idx + 1).trim()
  }
  return { meta, body: matched[2] }
}

const collected: Post[] = Object.entries(files).map(([path, raw]) => {
  const slug = path.split('/').pop()!.replace(/\.md$/, '')
  const { meta, body } = parseFrontmatter(raw)
  const chars = body.replace(/\s/g, '').length

  return {
    slug,
    title: meta.title ?? slug,
    date: meta.date ?? '',
    category: meta.category ?? '随笔',
    summary: meta.summary ?? '',
    minutes: Math.max(1, Math.round(chars / 400)),
    pinned: meta.pinned === 'true',
    cover: covers[0],
    html: markdownToHtml(body),
  }
})

// 按日期倒序
collected.sort((a, b) => (a.date < b.date ? 1 : -1))

// 依次分配封面渐变
collected.forEach((post, index) => {
  post.cover = covers[index % covers.length]
})

export const posts: Post[] = collected

export const pinnedPost = posts.find((post) => post.pinned) ?? posts[0]

export const listPosts = posts.filter((post) => post.slug !== pinnedPost?.slug)

export function findPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug)
}

/** 上一篇 / 下一篇（按时间正序取相邻） */
export function neighbours(slug: string) {
  const ascending = [...posts].sort((a, b) => (a.date > b.date ? 1 : -1))
  const index = ascending.findIndex((post) => post.slug === slug)
  return {
    prev: index > 0 ? ascending[index - 1] : undefined,
    next: index < ascending.length - 1 ? ascending[index + 1] : undefined,
  }
}

export function formatDate(date: string) {
  return date
}
