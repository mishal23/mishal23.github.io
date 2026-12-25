import React from "react"

const Post = ({ title, date, children }) => {
  return (
    <div className="post">
      <div className="post-header">
        <h1 className="title">{title}</h1>
        {date && <div className="date">{date}</div>}
      </div>
      <div className="content">{children}</div>
    </div>
  )
}

export default Post
