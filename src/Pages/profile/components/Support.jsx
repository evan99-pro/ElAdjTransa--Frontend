// pages/Profile/components/Support.jsx
import React, { useState, useEffect } from "react";
import { FaHeadset, FaPaperPlane } from "react-icons/fa";
import apiFetch from "../../../utils/api";

const Support = () => {
  const [formData, setFormData] = useState({ subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);

  const fetchMessages = async () => {
    try {
      const res = await apiFetch("/api/support/");
      if (res.ok) {
        const data = await res.json();
        setMessages(data.results || data);
      }
    } catch (err) {
      console.error("Erreur chargement support:", err);
    } finally {
      setLoadingHistory(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await apiFetch("/api/support/", {
        method: "POST",
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.detail || "Erreur lors de l'envoi");
      }

      setSent(true);
      setFormData({ subject: "", message: "" });
      fetchMessages();
      setTimeout(() => setSent(false), 3000);
    } catch (err) {
      setError(err.message || "Erreur lors de l'envoi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="section-header">
        <h3><FaHeadset /> Contacter le support</h3>
        <p>Une question ? Notre équipe est là pour vous aider</p>
      </div>

      {sent && (
        <div className="alert alert-success">
          Votre message a été envoyé ! Nous vous répondrons dans les 24h.
        </div>
      )}
      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Sujet</label>
          <input
            type="text"
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            placeholder="Sujet de votre demande"
            required
          />
        </div>
        <div className="form-group">
          <label>Message</label>
          <textarea
            rows="5"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Décrivez votre problème..."
            required
          />
        </div>
        <button type="submit" className="btn-primary" disabled={loading}>
          <FaPaperPlane /> {loading ? "Envoi..." : "Envoyer"}
        </button>
      </form>

      <div className="section-header" style={{ marginTop: "30px" }}>
        <h3>Mes demandes précédentes</h3>
      </div>

      {loadingHistory ? (
        <p>Chargement...</p>
      ) : messages.length === 0 ? (
        <p>Aucune demande envoyée pour le moment.</p>
      ) : (
        messages.map((msg) => (
          <div
            key={msg.id}
            className="alert"
            style={{ background: "#f9f9f9", flexDirection: "column", alignItems: "flex-start" }}
          >
            <strong>{msg.subject}</strong>
            <p style={{ margin: "5px 0" }}>{msg.message}</p>
            <small>Statut : {msg.status}</small>
            {msg.admin_reply && (
              <p style={{ marginTop: "8px" }}>
                <strong>Réponse :</strong> {msg.admin_reply}
              </p>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default Support;