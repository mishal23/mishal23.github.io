const path = require("path")
const { createFilePath } = require("gatsby-source-filesystem")
const { onCreateNode, createPages } = require("../gatsby-node")

jest.mock("gatsby-source-filesystem", () => ({
  createFilePath: jest.fn(),
}))

describe("gatsby-node", () => {
  afterEach(() => {
    jest.clearAllMocks()
  })

  describe("onCreateNode", () => {
    it("creates a cleaned slug field for MarkdownRemark nodes", () => {
      createFilePath.mockReturnValue("/posts/my-first-post/")
      const createNodeField = jest.fn()
      const node = { internal: { type: "MarkdownRemark" } }
      const getNode = jest.fn()

      onCreateNode({ node, actions: { createNodeField }, getNode })

      expect(createNodeField).toHaveBeenCalledWith({
        name: "slug",
        node,
        value: "my-first-post",
      })
    })

    it("ignores non-MarkdownRemark nodes", () => {
      const createNodeField = jest.fn()
      onCreateNode({
        node: { internal: { type: "File" } },
        actions: { createNodeField },
        getNode: jest.fn(),
      })

      expect(createNodeField).not.toHaveBeenCalled()
    })
  })

  describe("createPages", () => {
    it("creates post pages and deduplicated trimmed tag pages", async () => {
      const createPage = jest.fn()
      const reporter = { panicOnBuild: jest.fn() }
      const graphql = jest.fn().mockResolvedValue({
        data: {
          allMarkdownRemark: {
            edges: [
              {
                node: {
                  fields: { slug: "/post-one" },
                  frontmatter: {
                    title: "Post One",
                    tags: ["gatsby", " react "],
                  },
                },
              },
              {
                node: {
                  fields: { slug: "/post-two" },
                  frontmatter: {
                    title: "Post Two",
                    tags: ["react"],
                  },
                },
              },
              {
                node: {
                  fields: { slug: "/about" },
                  frontmatter: {
                    title: "About",
                    tags: null,
                  },
                },
              },
            ],
          },
        },
      })

      await createPages({ graphql, actions: { createPage }, reporter })

      expect(reporter.panicOnBuild).not.toHaveBeenCalled()

      const tagCalls = createPage.mock.calls.filter(([arg]) =>
        arg.path.startsWith("tags/")
      )
      expect(tagCalls).toHaveLength(2)
      expect(tagCalls.map(([arg]) => arg.path)).toEqual([
        "tags/gatsby",
        "tags/react",
      ])
      expect(tagCalls[0][0].component).toBe(
        path.resolve("./src/components/tagsPage.js")
      )

      const postCalls = createPage.mock.calls.filter(
        ([arg]) => !arg.path.startsWith("tags/")
      )
      expect(postCalls).toHaveLength(3)
      expect(postCalls.map(([arg]) => arg.path)).toEqual([
        "/post-one",
        "/post-two",
        "/about",
      ])
    })

    it("calls reporter.panicOnBuild when GraphQL returns errors", async () => {
      const createPage = jest.fn()
      const reporter = { panicOnBuild: jest.fn() }
      const errors = [new Error("GraphQL failure")]
      const graphql = jest.fn().mockResolvedValue({ errors })

      await createPages({ graphql, actions: { createPage }, reporter })

      expect(reporter.panicOnBuild).toHaveBeenCalledWith(
        "There was an error loading your blog posts",
        errors
      )
      expect(createPage).not.toHaveBeenCalled()
    })
  })
})
