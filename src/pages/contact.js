import React from "react"
import { Seo } from "../components/seo"
import Default from "../components/default"
import Post from "../components/post"
import Footer from "../components/footer"

const ContactPage = () => (
  <>
    <section className="container wrap">
      <Default />
      <Post title="Get in touch 📝">
        <p>
          There are plenty of ways to contact me, ping me up for a chat related
          to open-source, software engineering (web), hackathons, speaking at
          events, communities, or just send a Hi
          <span role="img" aria-label="wave">
            {" "}
            👋
          </span>
          , I'll get back to you. I also love to talk about security,
          networking, DevOps, databases. Alternatively, you could also block my
          time{" "}
          <a
            href="https://calendly.com/mishal23/30min"
            target="_blank"
            rel="noopener noreferrer"
          >
            here
          </a>
        </p>
      </Post>
    </section>
    <Footer />
  </>
)

export const Head = () => <Seo title="Contact" />

export default ContactPage
