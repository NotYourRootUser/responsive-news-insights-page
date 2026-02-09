import React from "react";

const ArticleCard = ({ title, excerpt }) => {
  return (
    <div>
      <h3>{title}</h3>
      <p>{excerpt}</p>
    </div>
  )
}

export default ArticleCard