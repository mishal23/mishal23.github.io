import React from "react"
import { Seo } from "../components/seo"
import Default from "../components/default"
import BlogList from "../components/blogList"
import Footer from "../components/footer"

const IndexPage = () => {
  return (
    <>
      <section className="container wrap">
        <Default />
        <BlogList />
      </section>
      <Footer />
    </>
  )
}

export const Head = () => <Seo title="mishal23" />

export default IndexPage
