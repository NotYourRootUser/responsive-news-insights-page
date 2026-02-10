import "./ArticleCard.css";

const ArticleCard = ({ title, excerpt, image }) => {
  return (
    <div className="article-card">
      <img
        className="article-image"
        src={image} alt={title} />

      <div className="article-content">
        <h3>{title}</h3>
        <p>{excerpt}</p>
      </div>
    </div>
  );
};

export default ArticleCard;
