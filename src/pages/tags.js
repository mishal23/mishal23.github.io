import React from "react"
import { Seo } from "../components/seo"
import Default from "../components/default"
import AllTagsList from "../components/allTagsList"
import Footer from "../components/footer"

const AllTagsPage = () => {
  return (
    <>
      <section className="container wrap">
        <Default />
        <AllTagsList />
      </section>
      <Footer />
    </>
  )
}

export const Head = () => <Seo title="Tags" />

export default AllTagsPage
