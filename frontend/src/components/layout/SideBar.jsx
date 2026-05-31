import { Link, useLocation } from "react-router-dom";
import { FaRobot, FaImage, FaUtensils } from "react-icons/fa";

function Sidebar() {
  const location = useLocation();

  return (
    <div className="sidebar">
      <div className="logo">AI Studio</div>

      <nav>
        <Link to="/" className={location.pathname === "/" ? "nav-link active" : "nav-link"} >
          <FaRobot />Chat AI
        </Link>

        <Link to="/images" className={ location.pathname === "/images" ? "nav-link active" : "nav-link"} >
          <FaImage /> Image Generator
        </Link>

        <Link to="/recipes" className={ location.pathname === "/recipes" ? "nav-link active" : "nav-link" } >
          <FaUtensils /> Recipe Generator
        </Link>
      </nav>
    </div>
  );
}

export default Sidebar;