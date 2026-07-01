
import React, { useState, useEffect } from "react";
import {
  FaMapMarkerAlt,
  FaPlus,
  FaEdit,
  FaTrash,
  FaHome,
  FaSpinner,
  FaTimes,
} from "react-icons/fa";
import apiFetch from "../../../utils/api";

const Addresses = () => {
  const [addresses, setAddresses] = useState([]);
  const [cities, setCities] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const [formData, setFormData] = useState({
    full_name: "",
    phone_number: "",
    city: "",
    address: "",
    comment: "",
  });

  useEffect(() => {
    fetchAddresses();
    fetchCities();
  }, []);

  //  Récupérer adresses
  const fetchAddresses = async () => {
    try {
      const res = await apiFetch('/api/shipping-addresses/');
      const data = await res.json();
      setAddresses(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      console.error("Erreur chargement adresses:", err);
    } finally {
      setLoading(false);
    }
  };

  // Récupérer villes (publique, fetch normal)
  const fetchCities = async () => {
    try {
      const res = await fetch(`https://eladjtransa-backend.onrender.com/api/cities/`);
      const data = await res.json();
      setCities(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      console.error("Erreur chargement villes:", err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddNew = () => {
    setFormData({ full_name: "", phone_number: "", city: "", address: "", comment: "" });
    setEditingId(null);
    setShowForm(true);
    setMessage({ type: "", text: "" });
    setTimeout(() => {
      document.getElementById("address-form")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleEdit = (addr) => {
    setFormData({
      full_name: addr.full_name || "",
      phone_number: addr.phone_number || "",
      city: addr.city || "",
      address: addr.address || "",
      comment: addr.comment || "",
    });
    setEditingId(addr.id);
    setShowForm(true);
    setMessage({ type: "", text: "" });
    setTimeout(() => {
      document.getElementById("address-form")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  //  Créer/Modifier adresse
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage({ type: "", text: "" });

    const url = editingId
      ? `/api/shipping-addresses/${editingId}/`
      : '/api/shipping-addresses/';
    const method = editingId ? "PATCH" : "POST";

    const payload = {
      full_name: formData.full_name,
      phone_number: formData.phone_number,
      city: formData.city ? parseInt(formData.city) : null,
      address: formData.address,
      comment: formData.comment || "",
    };

    try {
      const res = await apiFetch(url, {
        method,
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage({
          type: "success",
          text: editingId ? " Adresse modifiée avec succès !" : " Adresse ajoutée avec succès !",
        });
        await fetchAddresses();
        setTimeout(() => {
          setShowForm(false);
          setEditingId(null);
          setMessage({ type: "", text: "" });
        }, 1000);
      } else {
        let errorMsg = "Erreur lors de l'enregistrement";
        if (data.full_name) errorMsg = data.full_name;
        else if (data.phone_number) errorMsg = data.phone_number;
        else if (data.city) errorMsg = "Veuillez sélectionner une ville";
        else if (data.address) errorMsg = data.address;
        else if (data.detail) errorMsg = data.detail;
        setMessage({ type: "error", text: `❌ ${errorMsg}` });
      }
    } catch (err) {
      console.error("Erreur:", err);
      setMessage({ type: "error", text: "❌ Erreur de connexion au serveur" });
    } finally {
      setSubmitting(false);
    }
  };

  //  Supprimer adresse
  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cette adresse ?")) return;

    try {
      const res = await apiFetch(`/api/shipping-addresses/${id}/`, {
        method: "DELETE",
      });

      if (res.ok || res.status === 204) {
        setMessage({ type: "success", text: "✅ Adresse supprimée" });
        await fetchAddresses();
        setTimeout(() => setMessage({ type: "", text: "" }), 3000);
      } else {
        setMessage({ type: "error", text: "❌ Erreur lors de la suppression" });
      }
    } catch (err) {
      console.error("Erreur suppression:", err);
      setMessage({ type: "error", text: "❌ Erreur serveur" });
    }
  };

  const getCityName = (cityId) => {
    const city = cities.find((c) => c.id === cityId);
    return city ? city.name : "Ville inconnue";
  };

  const getDeliveryPrice = (cityId) => {
    const city = cities.find((c) => c.id === cityId);
    return city ? city.delivery_price : null;
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: 40 }}>
        <FaSpinner className="spin-icon" style={{ fontSize: 30, color: "#ff6b00" }} />
        <p>Chargement des adresses...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="section-header">
        <h3>
          <FaMapMarkerAlt /> Mes adresses de livraison
        </h3>
        <p>Gérez vos adresses de livraison</p>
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

      {/* Bouton Ajouter */}
      {!showForm && (
        <button
          onClick={handleAddNew}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "linear-gradient(135deg, #ff6b00, #ff8c42)",
            color: "white",
            border: "none",
            padding: "12px 25px",
            borderRadius: "10px",
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer",
            marginBottom: "20px",
            transition: "all 0.3s ease",
          }}
        >
          <FaPlus /> Ajouter une adresse
        </button>
      )}

      {/* Formulaire */}
      {showForm && (
        <form
          id="address-form"
          onSubmit={handleSubmit}
          style={{
            background: "#fafafa",
            padding: "25px",
            borderRadius: "15px",
            border: "1px solid #e0e0e0",
            marginBottom: "25px",
            animation: "slideDown 0.3s ease",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <h4 style={{ margin: 0, color: "#333" }}>
              {editingId ? "✏️ Modifier l'adresse" : "➕ Nouvelle adresse"}
            </h4>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
                setMessage({ type: "", text: "" });
              }}
              style={{
                background: "none",
                border: "none",
                fontSize: "20px",
                cursor: "pointer",
                color: "#999",
                padding: "5px",
              }}
            >
              <FaTimes />
            </button>
          </div>

          {/* Nom complet + Téléphone */}
          <div className="form-row-address">
            <div className="form-group-address">
              <label htmlFor="full_name">Nom complet *</label>
              <input
                id="full_name"
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                placeholder="Ex: Jean Dupont"
                required
              />
            </div>
            <div className="form-group-address">
              <label htmlFor="phone_number">Téléphone *</label>
              <input
                id="phone_number"
                type="tel"
                name="phone_number"
                value={formData.phone_number}
                onChange={handleChange}
                placeholder="+228 90 00 00 00"
                required
              />
            </div>
          </div>

          {/* Ville (select) + Adresse */}
          <div className="form-row-address">
            <div className="form-group-address">
              <label htmlFor="city">Ville *</label>
              <select
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "12px 15px",
                  border: "2px solid #e0e0e0",
                  borderRadius: "10px",
                  fontSize: "14px",
                  outline: "none",
                  background: "white",
                  cursor: "pointer",
                }}
              >
                <option value="">-- Sélectionnez une ville --</option>
                {cities.map((city) => (
                  <option key={city.id} value={city.id}>
                    {city.name} {city.delivery_price ? `(Livraison: ${city.delivery_price} FCFA)` : ""}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group-address">
              <label htmlFor="address">Adresse détaillée *</label>
              <input
                id="address"
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Rue, quartier, point de repère..."
                required
              />
            </div>
          </div>

          {/* Commentaire */}
          <div className="form-group-address">
            <label htmlFor="comment">Commentaire (optionnel)</label>
            <textarea
              id="comment"
              name="comment"
              value={formData.comment}
              onChange={handleChange}
              placeholder="Instructions supplémentaires pour la livraison..."
              rows="3"
              style={{
                width: "100%",
                padding: "12px 15px",
                border: "2px solid #e0e0e0",
                borderRadius: "10px",
                fontSize: "14px",
                outline: "none",
                resize: "vertical",
                fontFamily: "inherit",
              }}
            />
          </div>

          {/* Prix de livraison estimé */}
          {formData.city && getDeliveryPrice(parseInt(formData.city)) && (
            <div
              style={{
                background: "#fff8e1",
                padding: "10px 15px",
                borderRadius: "8px",
                marginBottom: "20px",
                fontSize: "13px",
                color: "#795548",
              }}
            >
              🚚 Prix de livraison estimé : <strong>{getDeliveryPrice(parseInt(formData.city))} FCFA</strong>
            </div>
          )}

          {/* Boutons */}
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              type="submit"
              disabled={submitting}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                background: "linear-gradient(135deg, #ff6b00, #ff8c42)",
                color: "white",
                border: "none",
                padding: "12px 25px",
                borderRadius: "10px",
                fontSize: "14px",
                fontWeight: 600,
                cursor: submitting ? "not-allowed" : "pointer",
                opacity: submitting ? 0.6 : 1,
              }}
            >
              {submitting ? (
                <>
                  <FaSpinner className="spin-icon" /> Enregistrement...
                </>
              ) : editingId ? (
                <>
                  <FaEdit /> Modifier
                </>
              ) : (
                <>
                  <FaPlus /> Ajouter
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
                setMessage({ type: "", text: "" });
              }}
              style={{
                background: "#f0f0f0",
                color: "#333",
                border: "none",
                padding: "12px 25px",
                borderRadius: "10px",
                fontSize: "14px",
                cursor: "pointer",
              }}
            >
              Annuler
            </button>
          </div>
        </form>
      )}

      {/* Liste des adresses */}
      {!showForm && (
        <div className="addresses-list">
          {addresses.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px 20px", color: "#999" }}>
              <FaMapMarkerAlt style={{ fontSize: 50, marginBottom: 15, color: "#ddd" }} />
              <h4 style={{ color: "#666", margin: "0 0 10px" }}>Aucune adresse</h4>
              <p style={{ margin: "0 0 20px", fontSize: "14px" }}>
                Vous n'avez pas encore enregistré d'adresse de livraison
              </p>
            </div>
          ) : (
            addresses.map((addr) => (
              <div key={addr.id} className="address-card">
                <div className="address-icon-addr">
                  <FaHome />
                </div>
                <div className="address-details-addr">
                  <strong>{addr.full_name}</strong>
                  <p>📞 {addr.phone_number}</p>
                  <p>📍 {addr.address}</p>
                  <p>
                    🏙️ {addr.city_name || getCityName(addr.city)}
                    {addr.delivery_price && ` - Livraison: ${addr.delivery_price} FCFA`}
                  </p>
                  {addr.comment && (
                    <p style={{ fontStyle: "italic", color: "#999", fontSize: "12px" }}>
                      💬 {addr.comment}
                    </p>
                  )}
                </div>
                <div className="address-actions-addr">
                  <button onClick={() => handleEdit(addr)} title="Modifier">
                    <FaEdit />
                  </button>
                  <button onClick={() => handleDelete(addr.id)} title="Supprimer">
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* STYLES */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .spin-icon {
          animation: spin 1s linear infinite;
        }
        
        .form-row-address {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
          margin-bottom: 15px;
        }
        
        .form-group-address {
          display: flex;
          flex-direction: column;
        }
        
        .form-group-address label {
          margin-bottom: 5px;
          font-weight: 500;
          font-size: 13px;
          color: #333;
        }
        
        .form-group-address input,
        .form-group-address select,
        .form-group-address textarea {
          padding: 10px 14px;
          border: 2px solid #e0e0e0;
          border-radius: 10px;
          font-size: 14px;
          outline: none;
          transition: border-color 0.3s ease;
          background: white;
        }
        
        .form-group-address input:focus,
        .form-group-address select:focus,
        .form-group-address textarea:focus {
          border-color: #ff6b00;
          box-shadow: 0 0 0 3px rgba(255, 107, 0, 0.1);
        }
        
        .addresses-list {
          display: grid;
          gap: 15px;
        }
        
        .address-card {
          display: flex;
          gap: 15px;
          padding: 20px;
          border: 1px solid #e0e0e0;
          border-radius: 12px;
          align-items: flex-start;
          transition: all 0.3s ease;
          background: white;
        }
        
        .address-card:hover {
          border-color: #ff6b00;
          box-shadow: 0 4px 15px rgba(0,0,0,0.05);
        }
        
        .address-icon-addr {
          width: 45px;
          height: 45px;
          min-width: 45px;
          border-radius: 12px;
          background: #fff5f0;
          color: #ff6b00;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
        }
        
        .address-details-addr {
          flex: 1;
          min-width: 0;
        }
        
        .address-details-addr strong {
          display: block;
          margin-bottom: 5px;
          color: #333;
          font-size: 15px;
        }
        
        .address-details-addr p {
          margin: 2px 0;
          font-size: 13px;
          color: #666;
        }
        
        .address-actions-addr {
          display: flex;
          gap: 8px;
          flex-shrink: 0;
        }
        
        .address-actions-addr button {
          background: none;
          border: 1px solid #ddd;
          border-radius: 8px;
          padding: 8px 12px;
          cursor: pointer;
          color: #666;
          transition: all 0.3s ease;
          font-size: 14px;
        }
        
        .address-actions-addr button:hover {
          border-color: #ff6b00;
          color: #ff6b00;
        }
        
        @media (max-width: 768px) {
          .form-row-address {
            grid-template-columns: 1fr;
          }
          
          .address-card {
            flex-direction: column;
          }
          
          .address-actions-addr {
            align-self: flex-end;
          }
        }
      `}</style>
    </div>
  );
};

export default Addresses;