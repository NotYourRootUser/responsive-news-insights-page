import "./Navbar.css";

const Navbar = () => {
  return (
      <nav className="navbar">
      <div className="navbar-brand">
        <img
          src="/images/logo.png"
          alt="Logo"
          className="navbar-logo-img"
        />
        <span className="navbar-logo-text">Marketing Association NZ</span>
      </div>
      <div className="navbar-links">
        <a href="#">News</a>
        <a href="#">Insights</a>
        <a href="#">Events</a>
        <button className="login-btn">Login</button>
      </div>

      <div className="navbar-menu">☰</div>
    </nav>
  );
};

export default Navbar;
