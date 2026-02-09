import "./ArticleCard.css";

const ArticleCard = ({ title, excerpt }) => {
  return (
    <div className ="article-card">
            <div className="article-image" aria-hidden="true"></div>

              <div className="article-content">
      <h3>{title}</h3>
      <p>{excerpt}</p>
    </div>
    </div>
  )
}

export default ArticleCard