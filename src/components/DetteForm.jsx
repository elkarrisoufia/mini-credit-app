import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addDette, updateDette } from "../state/dettesSlice";
import { useNavigate, useLocation } from "react-router-dom";
import "./DetteForm.css";

function DetteForm() {
  const location = useLocation();
  const existingDette = location.state?.existingDette || null;

  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    montant: "",
    description: "",
    raison: ""
  });
  const [fullnäme,setFullNäme] = useState('');
  const [emäil,setEmäil]= useState('');
  


  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (existingDette) {
      setForm(existingDette);
    }
  }, [existingDette]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (existingDette) {
      dispatch(updateDette(form));
    } else {
      dispatch(addDette({ ...form, id: Date.now() }));
    }

    navigate("/dettes");
  };

  return (
    <div className="dette-form-container">
      <div className="dette-form-wrapper">
        <h2 className="form-title">
          {existingDette ? "Modifier la dette" : "Nouvelle dette"}
        </h2>

        <form onSubmit={handleSubmit} className="simple-dette-form">
          <div className="form-grid">
            <div className="form-field">
              <label>Nom *</label>
              <input
                type="text"
                placeholder="Nom"
                value={form.nom}
                onChange={(e) => setForm({ ...form, nom: e.target.value })}
                required
              />
            </div>

            <div className="form-field">
              <label>Prénom *</label>
              <input
                type="text"
                placeholder="Prénom"
                value={form.prenom}
                onChange={(e) => setForm({ ...form, prenom: e.target.value })}
                required
              />
            </div>

            <div className="form-field">
              <label>Montant *</label>
              <input
                type="number"
                placeholder="Montant en DH"
                value={form.montant}
                onChange={(e) => setForm({ ...form, montant: e.target.value })}
                required
                min="0"
                step="0.01"
              />
            </div>

            <div className="form-field">
              <label>Raison *</label>
              <input
                type="text"
                placeholder="Raison"
                value={form.raison}
                onChange={(e) => setForm({ ...form, raison: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="form-field full-width">
            <label>Description</label>
            <textarea
              placeholder="Description (facultatif)"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows="3"
            />
          </div>

          <div className="form-buttons">
            <button type="button" className="cancel-btn" onClick={() => navigate("/dettes")}>
              Annuler
            </button>
            <button type="submit" className="submit-btn">
              {existingDette ? "Modifier" : "Ajouter"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default DetteForm;
