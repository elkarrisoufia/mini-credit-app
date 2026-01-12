import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav>
      <div className="nav-logo">💳  CreditApp</div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/add">Ajouter une dette</Link>
        <Link to="/dettes">Toutes les dettes</Link>
      </div>
    </nav>
  );
}

export default Navbar;
