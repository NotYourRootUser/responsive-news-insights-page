import "./Navbar.css";

const Navbar = () => {
  return (
       <nav className="navbar">
      <div className="navbar-logo">Marketing Association NZ</div>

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
