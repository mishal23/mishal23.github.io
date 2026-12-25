/**
 * Implement Gatsby's Node APIs in this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-node/
 */

const path = require(`path`)
const { createFilePath } = require(`gatsby-source-filesystem`)

exports.onCreateNode = ({ node, actions, getNode }) => {
  const { createNodeField } = actions

  if (node.internal.type === `MarkdownRemark`) {
    const value = createFilePath({ node, getNode })
    const slug = value.replace(`/posts/`, ``).replace(/\/$/, ``)

    createNodeField({
      name: `slug`,
      node,
      value: slug,
    })
  }
}

exports.createPages = async ({ graphql, actions, reporter }) => {
  const { createPage } = actions
  const blogLayout = path.resolve(`./src/components/blogPost.js`)
  const tagsPage = path.resolve(`./src/components/tagsPage.js`)

  const result = await graphql(`
    query blogPosts {
      allMarkdownRemark(sort: { frontmatter: { date: DESC } }) {
        edges {
          node {
            fields {
              slug
            }
            frontmatter {
              title
              date
              description
              keywords
              tags
            }
          }
        }
      }
    }
  `)

  if (result.errors) {
    reporter.panicOnBuild(
      `There was an error loading your blog posts`,
      result.errors
    )
    return
  }

  const posts = result.data.allMarkdownRemark.edges

  const tags = new Set()
  posts.forEach(post => {
    const tagArray = post.node.frontmatter.tags
    if (tagArray?.length > 0) {
      tagArray.forEach(tag => {
        tags.add(tag.trim())
      })
    }
  })

  tags.forEach(tag => {
    createPage({
      path: `tags/${tag}`,
      component: tagsPage,
      context: {
        tag,
      },
    })
  })

  posts.forEach(post => {
    createPage({
      path: post.node.fields.slug,
      component: blogLayout,
      context: {
        slug: post.node.fields.slug,
      },
    })
  })
}
