import { useSelector, useDispatch } from "react-redux";
import { deleteDette } from "../state/dettesSlice";
import { useNavigate } from "react-router-dom";
import "./DettesList.css";

function DettesList() {
  const dettes = useSelector((state) => state.dettes.dettes);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  return (
<div className="app-container">
  <div className="main-content">
    <div className="dettes-container">
      <div className="dettes-header">
        <h2>Liste des dettes</h2>
        <button className="add-button" onClick={() => navigate("/add")}>
          ➕ Ajouter une dette
        </button>
      </div>
      {dettes.length === 0 ? (
        <div className="empty-message">
          <p>Aucune dette enregistrée</p>
          <button className="first-add-button" onClick={() => navigate("/add")}>
            Ajouter ma première dette
          </button>
        </div>
      ) : (
        <table className="dettes-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Montant</th>
              <th>Raison</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {dettes.map((dette) => (
              <tr key={dette.id}>
                <td>{dette.nom}</td>
                <td>{dette.prenom}</td>
                <td className="montant">{dette.montant} DH</td>
                <td>{dette.raison}</td>
                <td className="description">{dette.description || "Aucune"}</td>
                <td className="actions">
                  <button  className="edit-button"
                  onClick={() => navigate(`/add`, { state: { existingDette: dette } })}>
                    ✏️ Modifier
                  </button>
                  <button className="delete-button"
                    onClick={() => dispatch(deleteDette(dette.id))}>
                    🗑️ Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
      </div>
    </div>
  );
}

export default DettesList;