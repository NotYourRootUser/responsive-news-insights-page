import ArticleCard from "./ArticleCard";
import articles from "../data/articles";

const ArticleGrid = () => {
  return (
    <section>
      <h2>Article Grid</h2>

      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          title={article.title}
          excerpt={article.excerpt}
        />
      ))}
    </section>
  )
}

export default ArticleGrid