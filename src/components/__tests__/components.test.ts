import { experimental_AstroContainer as AstroContainer } from "astro/container"
import { beforeAll, describe, expect, it } from "vitest"
import Header from "../Header.astro"
import Footer from "../Footer.astro"
import Post from "../Post.astro"
import TagsList from "../TagsList.astro"
import Newsletter from "../Newsletter.astro"
import Disqus from "../Disqus.astro"
import BaseLayout from "../../layouts/BaseLayout.astro"

describe("Astro components", () => {
  let container: AstroContainer

  beforeAll(async () => {
    container = await AstroContainer.create()
  })

  it("renders Header with navigation links and active state", async () => {
    const html = await container.renderToString(Header, {
      request: new Request("https://mishal23.github.io/about"),
    })

    expect(html).toMatch(/<a href="\/"[^>]*>Mishal Shah<\/a>/)
    expect(html).toContain('href="/about" class="active"')
    expect(html).toContain('href="/projects"')
    expect(html).toContain('href="/talks"')
    expect(html).toContain('href="/contact"')
  })

  it("renders Footer with accessible social links", async () => {
    const html = await container.renderToString(Footer)

    expect(html).toContain('aria-label="Email"')
    expect(html).toContain('aria-label="GitHub"')
    expect(html).toContain('aria-label="LinkedIn"')
    expect(html).toContain('aria-label="Twitter"')
    expect(html).toContain('aria-label="Telegram"')
    expect(html).toContain("https://github.com/mishal23")
  })

  it("renders Post with title, optional date, and slotted content", async () => {
    const withDate = await container.renderToString(Post, {
      props: { title: "Hello Astro", date: "March 30, 2024" },
      slots: { default: "<p>Body content</p>" },
    })
    expect(withDate).toMatch(/<h1 class="title"[^>]*>Hello Astro<\/h1>/)
    expect(withDate).toMatch(/<div class="date"[^>]*>March 30, 2024<\/div>/)
    expect(withDate).toContain("<p>Body content</p>")

    const withoutDate = await container.renderToString(Post, {
      props: { title: "About" },
      slots: { default: "<p>Bio</p>" },
    })
    expect(withoutDate).not.toContain('class="date"')
  })

  it("renders TagsList links and omits markup when empty", async () => {
    const html = await container.renderToString(TagsList, {
      props: { tags: ["networks", " astro "] },
    })
    expect(html).toContain('href="/tags/networks"')
    expect(html).toContain('href="/tags/astro"')

    const emptyHtml = await container.renderToString(TagsList, {
      props: { tags: [] },
    })
    expect(emptyHtml.trim()).toBe("")
  })

  it("renders Newsletter with default or custom text", async () => {
    const defaultHtml = await container.renderToString(Newsletter)
    expect(defaultHtml).toContain("Sign-up to my monthly newsletter!")
    expect(defaultHtml).toContain(
      "https://buttondown.email/api/emails/embed-subscribe/mishal23"
    )

    const customHtml = await container.renderToString(Newsletter, {
      props: { data: "Custom newsletter pitch" },
    })
    expect(customHtml).toContain("Custom newsletter pitch")
  })

  it("renders Disqus thread container and embed configuration", async () => {
    const html = await container.renderToString(Disqus, {
      props: {
        url: "https://mishal23.github.io/test-post",
        identifier: "https://mishal23.github.io/test-post",
        title: "Test Post",
      },
    })
    expect(html).toContain('id="disqus_thread"')
    expect(html).toContain("mishal23")
    expect(html).toContain("https://mishal23.github.io/test-post")
  })

  it("renders BaseLayout with lang, title template, and SEO meta tags", async () => {
    const html = await container.renderToString(BaseLayout, {
      props: {
        title: "About",
        description: "Custom description",
        keywords: "astro, blog",
      },
      slots: { default: "<main>Hello</main>" },
    })
    expect(html).toContain('<html lang="en">')
    expect(html).toContain("<title>About | Mishal Shah</title>")
    expect(html).toContain('name="description" content="Custom description"')
    expect(html).toContain('name="keywords" content="astro, blog"')
    expect(html).toContain("<main>Hello</main>")
  })
})
