import { defineConfig } from "astro/config"
import sitemap from "@astrojs/sitemap"
import { rehypeExternalLinks } from "./src/utils/rehypeExternalLinks.mjs"

export default defineConfig({
  site: "https://mishal23.github.io",
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      theme: "github-dark",
      wrap: true,
    },
    rehypePlugins: [rehypeExternalLinks],
  },
})
