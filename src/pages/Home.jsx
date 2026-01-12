import { Link } from "react-router-dom";
import "./Home.css"; 

function Home() {
  return (
    <div className="home-container">
      <h1 className="home-title">💳 Bienvenue dans CreditApp</h1>
      <p className="home-subtitle">
        Gérez vos dettes et gardez une trace claire de l'argent prêté.
      </p>
      <Link to="/add"className="add-debt-link">
        ➕ Ajouter une dette
      </Link>
    </div>
  );
}

export default Home;