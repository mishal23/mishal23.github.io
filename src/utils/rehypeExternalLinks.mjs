function visit(node, visitor) {
  visitor(node)
  if (Array.isArray(node.children)) {
    for (const child of node.children) {
      visit(child, visitor)
    }
  }
}

export function rehypeExternalLinks() {
  return tree => {
    visit(tree, node => {
      if (node.type === "element" && node.tagName === "a") {
        const href = node.properties?.href
        if (typeof href === "string" && /^https?:\/\//i.test(href)) {
          node.properties.target = "_blank"
          node.properties.rel = "nofollow noopener noreferrer"
        }
      }
    })
  }
}
