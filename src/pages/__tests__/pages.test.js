import React from "react"
import { render, screen } from "@testing-library/react"
import { useStaticQuery } from "gatsby"
import ContactPage, { Head as ContactHead } from "../contact"
import NotFoundPage, { Head as NotFoundHead } from "../404"
import NewsletterPage, { Head as NewsletterHead } from "../newsletter"
import AllTagsPage, { Head as AllTagsHead } from "../tags"

const mockSiteQuery = {
  site: {
    siteMetadata: {
      title: "Mishal Shah",
      description: "Personal site",
      author: "@mishal23",
      keywords: ["mishal23"],
      social: { twitter: "@1998Mishal" },
      image: "/mishal.jpeg",
    },
  },
  allMarkdownRemark: {
    group: [{ tag: "gatsby", totalCount: 2 }],
  },
}

describe("Pages", () => {
  beforeEach(() => {
    useStaticQuery.mockReturnValue(mockSiteQuery)
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it("renders ContactPage with an external Calendly anchor and Head", () => {
    render(<ContactPage />)
    const calendlyLink = screen.getByRole("link", { name: "here" })
    expect(calendlyLink).toHaveAttribute(
      "href",
      "https://calendly.com/mishal23/30min"
    )
    expect(calendlyLink).toHaveAttribute("target", "_blank")
    expect(calendlyLink).toHaveAttribute("rel", "noopener noreferrer")

    const { container } = render(<ContactHead />)
    expect(container.querySelector("title")).toHaveTextContent(
      "Contact | Mishal Shah"
    )
  })

  it("renders NotFoundPage with home link, footer, and Head", () => {
    render(<NotFoundPage />)
    expect(screen.getByRole("heading", { name: "404 Page" })).toBeVisible()
    expect(screen.getByRole("link", { name: "home page." })).toHaveAttribute(
      "href",
      "/"
    )
    expect(screen.getByRole("contentinfo")).toBeVisible()

    const { container } = render(<NotFoundHead />)
    expect(container.querySelector("title")).toHaveTextContent(
      "404: Page Not Found | Mishal Shah"
    )
  })

  it("renders NewsletterPage with footer and Head", () => {
    render(<NewsletterPage />)
    expect(screen.getByRole("heading", { name: /Newsletter/ })).toBeVisible()
    expect(screen.getByRole("contentinfo")).toBeVisible()

    const { container } = render(<NewsletterHead />)
    expect(container.querySelector("title")).toHaveTextContent(
      "Newsletter | Mishal Shah"
    )
  })

  it("renders AllTagsPage with Tags Head title", () => {
    render(<AllTagsPage />)
    expect(screen.getByRole("heading", { name: "Tags" })).toBeVisible()

    const { container } = render(<AllTagsHead />)
    expect(container.querySelector("title")).toHaveTextContent(
      "Tags | Mishal Shah"
    )
  })
})
