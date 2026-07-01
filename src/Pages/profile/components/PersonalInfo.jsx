import React, { useState, useEffect } from "react";
import { FaUser, FaSave, FaSpinner } from "react-icons/fa";
import apiFetch from "../../../utils/api";

const PersonalInfo = ({ user, setUser }) => {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    phone: "",
  });
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        first_name: user.first_name || "",
        last_name: user.last_name || "",
        phone: user.phone || "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  //  Plus besoin de récupérer le token manuellement
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      const res = await apiFetch('/api/auth/me/', {
        method: "PATCH",
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        const updatedUser = data.user || data;

        if (setUser) {
          setUser(updatedUser);
        }

        localStorage.setItem("user", JSON.stringify(updatedUser));

        setMessage({
          type: "success",
          text: " Profil mis à jour avec succès !"
        });

        setTimeout(() => setMessage({ type: "", text: "" }), 3000);
      } else {
        const errorMsg = data.errors
          ? Object.values(data.errors).flat().join(", ")
          : data.error || "Erreur lors de la mise à jour";

        setMessage({ type: "error", text: `❌ ${errorMsg}` });
      }
    } catch (err) {
      console.error("Erreur:", err);
      setMessage({
        type: "error",
        text: "❌ Erreur de connexion au serveur"
      });
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div>
      <div className="section-header">
        <h3>
          <FaUser /> Informations personnelles
        </h3>
        <p>Gérez vos informations de profil</p>
      </div>

      {/* MESSAGE DE SUCCÈS/ERREUR */}
      {message.text && (
        <div 
          className="alert" 
          style={{
            background: message.type === "success" ? "#e8f5e9" : "#fff5f5",
            color: message.type === "success" ? "#2e7d32" : "#c62828",
            border: `1px solid ${message.type === "success" ? "#c8e6c9" : "#ffcdd2"}`,
            padding: "15px 20px",
            borderRadius: "10px",
            marginBottom: "20px",
            fontSize: "14px",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            animation: "fadeIn 0.3s ease",
          }}
        >
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* LIGNE 1 : PRÉNOM + NOM */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="first_name">Prénom</label>
            <input
              id="first_name"
              type="text"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              placeholder="Votre prénom"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="last_name">Nom</label>
            <input
              id="last_name"
              type="text"
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              placeholder="Votre nom"
              required
            />
          </div>
        </div>

        {/* EMAIL (LECTURE SEULE) */}
        <div className="form-group">
          <label htmlFor="email">Adresse email</label>
          <input
            id="email"
            type="email"
            value={user?.email || ""}
            disabled
            style={{
              background: "#f5f5f5",
              cursor: "not-allowed",
              opacity: 0.7,
            }}
          />
          <small style={{ color: "#999", fontSize: "12px" }}>
            🔒 L'adresse email ne peut pas être modifiée
          </small>
        </div>

        {/* TÉLÉPHONE */}
        <div className="form-group">
          <label htmlFor="phone">Téléphone</label>
          <input
            id="phone"
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+228 90 00 00 00"
          />
        </div>

        {/* INFOS LECTURE SEULE */}
        <div
          style={{
            background: "#fafafa",
            borderRadius: "10px",
            padding: "15px 20px",
            marginBottom: "20px",
            fontSize: "13px",
            color: "#666",
          }}
        >
          <p style={{ margin: "0 0 5px" }}>
            <strong> Membre depuis :</strong> {formatDate(user?.date_joined)}
          </p>
          
        </div>

        {/* BOUTON SAUVEGARDE */}
        <button 
          type="submit" 
          className="btn-primary" 
          disabled={loading}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          {loading ? (
            <>
              <FaSpinner className="spin-icon" /> Enregistrement...
            </>
          ) : (
            <>
              <FaSave /> Enregistrer les modifications
            </>
          )}
        </button>
      </form>

      {/* STYLES INLINE */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .spin-icon {
          animation: spin 1s linear infinite;
        }
        
        .disabled-input {
          background: #f5f5f5 !important;
          cursor: not-allowed !important;
          opacity: 0.7;
        }
        
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        
        .form-group {
          margin-bottom: 20px;
        }
        
        .form-group label {
          display: block;
          margin-bottom: 6px;
          font-weight: 500;
          font-size: 14px;
          color: #333;
        }
        
        .form-group input {
          width: 100%;
          padding: 12px 15px;
          border: 2px solid #e0e0e0;
          border-radius: 10px;
          font-size: 14px;
          transition: all 0.3s ease;
          outline: none;
          background: #fafafa;
          box-sizing: border-box;
          color : black !important;
          font-weight : bold;
        }
        
        .form-group input:focus {
          border-color: #ff6b00;
          background: white;
          box-shadow: 0 0 0 3px rgba(255, 107, 0, 0.1);
        }
        
        .btn-primary {
          background: linear-gradient(135deg, #ff6b00, #ff8c42);
          color: white;
          border: none;
          padding: 12px 30px;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .btn-primary:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 5px 20px rgba(255, 107, 0, 0.3);
        }
        
        .btn-primary:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }
        
        @media (max-width: 768px) {
          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default PersonalInfo;

