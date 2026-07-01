import React, { useState } from "react";
import { FaLock, FaSave, FaSpinner } from "react-icons/fa";
import apiFetch from "../../../utils/api";

const ChangePassword = () => {
  const [formData, setFormData] = useState({
    old_password: "",
    new_password: "",
    new_password2: "",
  });
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.new_password !== formData.new_password2) {
      setMessage({
        type: "error",
        text: "❌ Les nouveaux mots de passe ne correspondent pas"
      });
      return;
    }

    if (formData.new_password.length < 8) {
      setMessage({
        type: "error",
        text: "❌ Le mot de passe doit contenir au moins 8 caractères"
      });
      return;
    }

    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      // ✅ Plus besoin de récupérer le token manuellement
      const res = await apiFetch('/api/auth/change-password/', {
        method: "POST",
        body: JSON.stringify({
          old_password: formData.old_password,
          new_password: formData.new_password,
          new_password2: formData.new_password2,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage({
          type: "success",
          text: "✅ Mot de passe changé avec succès !"
        });
        setFormData({ old_password: "", new_password: "", new_password2: "" });
        setTimeout(() => setMessage({ type: "", text: "" }), 3000);
      } else {
        const errors = data.errors || data;
        let errorMsg = "";

        if (errors.old_password) {
          errorMsg = errors.old_password;
        } else if (errors.new_password) {
          errorMsg = Array.isArray(errors.new_password)
            ? errors.new_password.join(", ")
            : errors.new_password;
        } else if (errors.detail) {
          errorMsg = errors.detail;
        } else if (typeof errors === "string") {
          errorMsg = errors;
        } else {
          errorMsg = "Erreur lors du changement de mot de passe";
        }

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

  return (
    <div>
      <div className="section-header">
        <h3>
          <FaLock /> Changer le mot de passe
        </h3>
        <p>Modifiez votre mot de passe de connexion</p>
      </div>

      {/* Message succès/erreur */}
      {message.text && (
        <div 
          style={{
            background: message.type === "success" ? "#e8f5e9" : "#fff5f5",
            color: message.type === "success" ? "#2e7d32" : "#c62828",
            border: `1px solid ${message.type === "success" ? "#c8e6c9" : "#ffcdd2"}`,
            padding: "15px 20px",
            borderRadius: "10px",
            marginBottom: "20px",
            fontSize: "14px",
            animation: "fadeIn 0.3s ease",
          }}
        >
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* ANCIEN MOT DE PASSE */}
        <div className="form-group">
          <label htmlFor="old_password">Mot de passe actuel</label>
          <input
            id="old_password"
            type="password"
            name="old_password"
            value={formData.old_password}
            onChange={handleChange}
            placeholder="••••••••"
            required
            autoComplete="current-password"
          />
        </div>

        {/* NOUVEAU MOT DE PASSE */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="new_password">Nouveau mot de passe</label>
            <input
              id="new_password"
              type="password"
              name="new_password"
              value={formData.new_password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              minLength={8}
              autoComplete="new-password"
            />
            <small style={{ color: "#999", fontSize: "11px" }}>
              Minimum 8 caractères
            </small>
          </div>

          {/* CONFIRMATION - CORRIGÉ */}
          <div className="form-group">
            <label htmlFor="new_password2">Confirmer le mot de passe</label>
            <input
              id="new_password2"
              type="password"
              name="new_password2"  
              value={formData.new_password2}
              onChange={handleChange}
              placeholder="••••••••"
              required
              autoComplete="new-password"
            />
            {/* Indicateur visuel de correspondance */}
            {formData.new_password && formData.new_password2 && (
              <small style={{
                color: formData.new_password === formData.new_password2 ? "#4caf50" : "#f44336",
                fontSize: "11px",
              }}>
                {formData.new_password === formData.new_password2 
                  ? "✅ Les mots de passe correspondent" 
                  : "❌ Les mots de passe ne correspondent pas"
                }
              </small>
            )}
          </div>
        </div>

        {/* RÈGLES DE SÉCURITÉ */}
        <div style={{
          background: "#f5f5f5",
          borderRadius: "10px",
          padding: "15px 20px",
          marginBottom: "20px",
          fontSize: "12px",
          color: "#666",
        }}>
          <p style={{ margin: "0 0 8px", fontWeight: 600 }}>🔐 Votre mot de passe doit :</p>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            <li style={{ 
              color: formData.new_password.length >= 8 ? "#4caf50" : "#666" 
            }}>
              Contenir au moins 8 caractères
            </li>
            <li style={{ 
              color: /[A-Z]/.test(formData.new_password) ? "#4caf50" : "#666" 
            }}>
              Contenir une majuscule (recommandé)
            </li>
            <li style={{ 
              color: /[0-9]/.test(formData.new_password) ? "#4caf50" : "#666" 
            }}>
              Contenir un chiffre (recommandé)
            </li>
          </ul>
        </div>

        {/* BOUTON */}
        <button 
          type="submit" 
          className="btn-primary" 
          disabled={loading}
          style={{ display: "flex", alignItems: "center", gap: "8px" }}
        >
          {loading ? (
            <>
              <FaSpinner className="spin-icon" /> Changement en cours...
            </>
          ) : (
            <>
              <FaSave /> Changer le mot de passe
            </>
          )}
        </button>
      </form>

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

export default ChangePassword;



