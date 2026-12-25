import React from "react"
import { render } from "@testing-library/react"
import { useStaticQuery } from "gatsby"
import { Seo } from "../seo"

const mockSiteMetadata = {
  site: {
    siteMetadata: {
      title: "Mishal Shah",
      description: "Default site description",
      author: "@mishal23",
      keywords: ["mishal23", "software", "engineering"],
      social: {
        twitter: "@1998Mishal",
      },
      image: "/mishal.jpeg",
    },
  },
}

describe("Seo", () => {
  beforeEach(() => {
    useStaticQuery.mockReturnValue(mockSiteMetadata)
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it("renders title with site title template and default metadata", () => {
    const { container } = render(<Seo title="About" />)

    const title = container.querySelector("title")
    expect(title).toHaveTextContent("About | Mishal Shah")

    const description = container.querySelector('meta[name="description"]')
    expect(description).toHaveAttribute("content", "Default site description")

    const keywords = container.querySelector('meta[name="keywords"]')
    expect(keywords).toHaveAttribute(
      "content",
      "mishal23, software, engineering"
    )

    const twitterCreator = container.querySelector(
      'meta[name="twitter:creator"]'
    )
    expect(twitterCreator).toHaveAttribute("content", "@1998Mishal")
  })

  it("overrides description, keywords, and supports custom meta tags", () => {
    const { container } = render(
      <Seo
        title="Custom Post"
        description="Custom post summary"
        keywords="gatsby, testing"
        meta={[{ name: "robots", content: "noindex" }]}
      />
    )

    expect(container.querySelector("title")).toHaveTextContent(
      "Custom Post | Mishal Shah"
    )
    expect(container.querySelector('meta[name="description"]')).toHaveAttribute(
      "content",
      "Custom post summary"
    )
    expect(container.querySelector('meta[name="keywords"]')).toHaveAttribute(
      "content",
      "gatsby, testing"
    )
    expect(container.querySelector('meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex"
    )
  })
})
