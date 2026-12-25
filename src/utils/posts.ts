export interface PostEntry {
  id: string
  data: {
    title: string
    date?: Date | null
    description?: string | null
    keywords?: string | null
    tags?: string[] | null
    blog: boolean
  }
}

export function formatPostDate(date?: Date | null): string | undefined {
  if (!date) return undefined
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(date)
}

export function getBlogPosts<T extends PostEntry>(posts: T[]): T[] {
  return posts
    .filter(post => post.data.blog)
    .sort((a, b) => {
      const timeA = a.data.date ? a.data.date.getTime() : 0
      const timeB = b.data.date ? b.data.date.getTime() : 0
      return timeB - timeA
    })
}

export interface TagCount {
  tag: string
  totalCount: number
}

export function getTagCounts(posts: PostEntry[]): TagCount[] {
  const counts = new Map<string, number>()

  for (const post of posts) {
    const tags = post.data.tags
    if (!tags?.length) continue
    for (const rawTag of tags) {
      const tag = rawTag.trim()
      if (!tag) continue
      counts.set(tag, (counts.get(tag) ?? 0) + 1)
    }
  }

  return Array.from(counts.entries())
    .map(([tag, totalCount]) => ({ tag, totalCount }))
    .sort((a, b) => a.tag.localeCompare(b.tag))
}

export function getAllUniqueTags(posts: PostEntry[]): string[] {
  const tags = new Set<string>()

  for (const post of posts) {
    if (!post.data.tags?.length) continue
    for (const rawTag of post.data.tags) {
      const tag = rawTag.trim()
      if (tag) tags.add(tag)
    }
  }

  return Array.from(tags).sort((a, b) => a.localeCompare(b))
}

export function getPostsByTag<T extends PostEntry>(posts: T[], tag: string): T[] {
  const normalizedTag = tag.trim()
  return getBlogPosts(posts).filter(post =>
    post.data.tags?.some(t => t.trim() === normalizedTag)
  )
}
