import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  function isActive(path) {
    return location.pathname === path ? "nav-link active-link" : "nav-link";
  }

  return (
    <nav className="navbar">
      <div className="nav-brand">FirstDraft</div>

      <div className="nav-links">
        <Link to="/" className={isActive("/")}>
          Home
        </Link>
        <Link to="/review" className={isActive("/review")}>
          Review
        </Link>
        <Link to="/tips" className={isActive("/tips")}>
          Tips
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;