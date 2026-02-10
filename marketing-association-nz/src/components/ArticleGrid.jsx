import "./ArticleGrid.css";
import ArticleCard from "./ArticleCard";
import articles from "../data/articles";

const ArticleGrid = () => {
  return (
    <section>
      <div className="article-grid">
        {articles.map((article) => (
          <ArticleCard
            key={article.id}
            title={article.title}
            excerpt={article.excerpt}
             image={article.image}
          />
        ))}
      </div>
    </section>
  );
};

export default ArticleGrid;
