// pages/Profile/components/Support.jsx
import React, { useState } from "react";
import { FaHeadset, FaPaperPlane } from "react-icons/fa";

const Support = () => {
  const [formData, setFormData] = useState({
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setFormData({ subject: "", message: "" });
  };

  return (
    <div>
      <h1>PAS FONCTIONNEL POUR LE MOMENT </h1>
      <div className="section-header">
        <h3><FaHeadset /> Contacter le support</h3>
        <p>Une question ? Notre équipe est là pour vous aider</p>
      </div>

      {sent && (
        <div className="alert alert-success">
           Votre message a été envoyé ! Nous vous répondrons dans les 24h.
        </div>
      )}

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
        <button type="submit" className="btn-primary">
          <FaPaperPlane /> Envoyer
        </button>
      </form>
    </div>
  );
};

export default Support;