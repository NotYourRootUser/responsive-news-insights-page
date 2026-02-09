import "./Hero.css"

const Hero = () => {
  return (
  <section className="hero">
      <div className="hero-left">
        <h1 className="hero-title">Latest marketing news and insights</h1>

        <div className="hero-search">
          <input
            className="hero-input"
            type="text"
            placeholder="Search articles, topics, or keywords"
          />
          <button className="hero-button">Search</button>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-image" aria-hidden="true"></div>
      </div>
    </section>  )
}

export default Hero