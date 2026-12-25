import React from "react"
import { Link } from "gatsby"

const TagsList = ({ tags }) => {
  if (!tags?.length) {
    return null
  }

  return (
    <div className="tags">
      <ul className="flat">
        {tags.map(tagName => (
          <li key={tagName}>
            <Link to={`/tags/${tagName}`}>{tagName}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TagsList
