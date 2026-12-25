import { describe, expect, it } from "vitest"
import {
  formatPostDate,
  getAllUniqueTags,
  getBlogPosts,
  getPostsByTag,
  getTagCounts,
  type PostEntry,
} from "../posts"
import { rehypeExternalLinks } from "../rehypeExternalLinks.mjs"

const samplePosts: PostEntry[] = [
  {
    id: "about",
    data: {
      title: "About",
      blog: false,
      tags: null,
    },
  },
  {
    id: "older-post",
    data: {
      title: "Older Post",
      date: new Date("2021-01-09T00:00:00Z"),
      blog: true,
      tags: ["software", " python "],
    },
  },
  {
    id: "newer-post",
    data: {
      title: "Newer Post",
      date: new Date("2024-03-30T00:00:00Z"),
      blog: true,
      tags: ["python", "life"],
    },
  },
  {
    id: "non-blog-tagged",
    data: {
      title: "Non-blog Tagged",
      blog: false,
      tags: ["life"],
    },
  },
]

describe("post utilities", () => {
  it("formats dates as MMMM DD, YYYY and returns undefined for missing dates", () => {
    expect(formatPostDate(new Date("2024-03-30T14:30:00Z"))).toBe(
      "March 30, 2024"
    )
    expect(formatPostDate(null)).toBeUndefined()
    expect(formatPostDate(undefined)).toBeUndefined()
  })

  it("filters to blog posts and sorts newest first", () => {
    const blogPosts = getBlogPosts(samplePosts)
    expect(blogPosts.map(p => p.id)).toEqual(["newer-post", "older-post"])
  })

  it("aggregates trimmed tag counts across posts sorted alphabetically", () => {
    expect(getTagCounts(samplePosts)).toEqual([
      { tag: "life", totalCount: 2 },
      { tag: "python", totalCount: 2 },
      { tag: "software", totalCount: 1 },
    ])
  })

  it("returns unique trimmed tags", () => {
    expect(getAllUniqueTags(samplePosts)).toEqual(["life", "python", "software"])
  })

  it("filters blog posts by tag", () => {
    const lifePosts = getPostsByTag(samplePosts, "life")
    expect(lifePosts.map(p => p.id)).toEqual(["newer-post"])

    const pythonPosts = getPostsByTag(samplePosts, "python")
    expect(pythonPosts.map(p => p.id)).toEqual(["newer-post", "older-post"])
  })
})

describe("rehypeExternalLinks", () => {
  it("adds target and rel attributes to external links only", () => {
    const tree = {
      type: "root",
      children: [
        {
          type: "element",
          tagName: "a",
          properties: { href: "https://example.com" },
          children: [],
        },
        {
          type: "element",
          tagName: "a",
          properties: { href: "/about" },
          children: [],
        },
      ],
    }

    rehypeExternalLinks()(tree)

    expect(tree.children[0].properties).toEqual({
      href: "https://example.com",
      target: "_blank",
      rel: "nofollow noopener noreferrer",
    })
    expect(tree.children[1].properties).toEqual({
      href: "/about",
    })
  })
})
