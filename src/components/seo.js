/**
 * Seo component for Gatsby's built-in Head API.
 *
 * See: https://www.gatsbyjs.com/docs/reference/built-in-components/gatsby-head/
 */

import React from "react"
import { useStaticQuery, graphql } from "gatsby"

function Seo({ description = ``, meta = [], title, keywords }) {
  const { site } = useStaticQuery(
    graphql`
      query {
        site {
          siteMetadata {
            title
            description
            author
            keywords
            social {
              twitter
            }
            image
          }
        }
      }
    `
  )

  const metaDescription = description || site.siteMetadata.description
  const rawKeywords = keywords || site.siteMetadata.keywords
  const metaKeywords = Array.isArray(rawKeywords)
    ? rawKeywords.join(`, `)
    : rawKeywords
  const image = site.siteMetadata.image
  const fullTitle = title
    ? `${title} | ${site.siteMetadata.title}`
    : site.siteMetadata.title

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta property="og:title" content={title} />
      <meta property="og:image" content={image} />
      <meta property="og:description" content={metaDescription} />
      {metaKeywords && <meta name="keywords" content={metaKeywords} />}
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:creator" content={site.siteMetadata.social.twitter} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={metaDescription} />
      <meta
        name="google-site-verification"
        content="wg6y8Zfr2js7siVPGbi0_lRuc4TzTiqRgb8LviprCZw"
      />
      {meta.map((item, idx) => (
        <meta key={item.name || item.property || idx} {...item} />
      ))}
    </>
  )
}

export { Seo }
