import React from "react"
import { render, screen, fireEvent } from "@testing-library/react"
import { useStaticQuery } from "gatsby"
import SideBar from "../sidebar"
import Footer from "../footer"
import Post from "../post"
import TagsList from "../tagsList"
import Newsletter from "../newsletter"
import BlogList from "../blogList"
import AllTagsList from "../allTagsList"

describe("UI Components", () => {
  afterEach(() => {
    jest.clearAllMocks()
  })

  describe("SideBar", () => {
    it("renders logo and navigation links", () => {
      render(<SideBar />)
      expect(screen.getByRole("link", { name: "Mishal Shah" })).toHaveAttribute(
        "href",
        "/"
      )
      expect(screen.getByRole("link", { name: "About" })).toHaveAttribute(
        "href",
        "/about"
      )
      expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute(
        "href",
        "/projects"
      )
      expect(screen.getByRole("link", { name: "Talks" })).toHaveAttribute(
        "href",
        "/talks"
      )
      expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
        "href",
        "/contact"
      )
    })
  })

  describe("Footer", () => {
    it("renders accessible social links", () => {
      render(<Footer />)
      expect(screen.getByRole("link", { name: "Email" })).toHaveAttribute(
        "href",
        "mailto:shahmishal1998@gmail.com"
      )
      expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
        "href",
        "https://github.com/mishal23"
      )
      expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
        "href",
        "https://www.linkedin.com/in/mishal23/"
      )
      expect(screen.getByRole("link", { name: "Twitter" })).toHaveAttribute(
        "href",
        "https://twitter.com/1998Mishal"
      )
      expect(screen.getByRole("link", { name: "Telegram" })).toHaveAttribute(
        "href",
        "https://t.me/mishal23"
      )
    })
  })

  describe("Post", () => {
    it("renders title, date, and children", () => {
      render(
        <Post title="Hello World" date="January 01, 2026">
          <p>Post body</p>
        </Post>
      )
      expect(screen.getByRole("heading", { name: "Hello World" })).toBeVisible()
      expect(screen.getByText("January 01, 2026")).toBeVisible()
      expect(screen.getByText("Post body")).toBeVisible()
    })

    it("omits date element when date is not provided", () => {
      const { container } = render(
        <Post title="About">
          <p>Bio</p>
        </Post>
      )
      expect(container.querySelector(".date")).toBeNull()
    })
  })

  describe("TagsList", () => {
    it("renders links for each tag", () => {
      render(<TagsList tags={["networks", "gatsby"]} />)
      expect(screen.getByRole("link", { name: "networks" })).toHaveAttribute(
        "href",
        "/tags/networks"
      )
      expect(screen.getByRole("link", { name: "gatsby" })).toHaveAttribute(
        "href",
        "/tags/gatsby"
      )
    })

    it("renders nothing when tags are empty or undefined", () => {
      const { container: empty } = render(<TagsList tags={[]} />)
      expect(empty.firstChild).toBeNull()

      const { container: undef } = render(<TagsList />)
      expect(undef.firstChild).toBeNull()
    })
  })

  describe("Newsletter", () => {
    it("renders default and custom text and opens popup on submit", () => {
      const openSpy = jest.spyOn(window, "open").mockImplementation(() => null)
      const { rerender, container } = render(<Newsletter />)

      expect(
        screen.getByText(/Sign-up to my monthly newsletter/i)
      ).toBeVisible()

      rerender(<Newsletter data="Custom invite text" />)
      expect(screen.getByText("Custom invite text")).toBeVisible()

      const form = container.querySelector("form")
      fireEvent.submit(form)
      expect(openSpy).toHaveBeenCalledWith(
        "https://buttondown.email/mishal23",
        "popupwindow"
      )
      openSpy.mockRestore()
    })
  })

  describe("BlogList", () => {
    it("renders queried blog posts", () => {
      useStaticQuery.mockReturnValue({
        allMarkdownRemark: {
          edges: [
            {
              node: {
                fields: { slug: "/first-post" },
                frontmatter: {
                  title: "First Post",
                  date: "March 10, 2024",
                  description: "Intro description",
                },
              },
            },
          ],
        },
      })

      render(<BlogList />)
      expect(screen.getByRole("link", { name: "First Post" })).toHaveAttribute(
        "href",
        "/first-post"
      )
      expect(screen.getByText("March 10, 2024")).toBeVisible()
      expect(screen.getByText(/Intro description/)).toBeVisible()
    })
  })

  describe("AllTagsList", () => {
    it("renders grouped tags with counts", () => {
      useStaticQuery.mockReturnValue({
        allMarkdownRemark: {
          group: [
            { tag: "networking", totalCount: 3 },
            { tag: "python", totalCount: 1 },
          ],
        },
      })

      render(<AllTagsList />)
      expect(
        screen.getByRole("link", { name: /networking \(3\)/ })
      ).toHaveAttribute("href", "/tags/networking")
      expect(screen.getByRole("link", { name: /python \(1\)/ })).toHaveAttribute(
        "href",
        "/tags/python"
      )
    })
  })
})
