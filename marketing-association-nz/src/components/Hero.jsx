import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-inner">
        <h1 className="hero-title">Latest marketing news and insights</h1>

        <div className="hero-search-row">
          <form
            className="hero-search"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              className="hero-input"
              type="text"
              placeholder="Search articles, topics, or keywords"
            />
            <button className="hero-button">Search</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Hero;
