// pages/Profile/components/PaymentHistory.jsx
import React from "react";
import { FaCreditCard } from "react-icons/fa";

const PaymentHistory = () => {
  return (
    <div>
      <div className="section-header">
        <h3><FaCreditCard /> Historique des paiements</h3>
        <p>Consultez l'historique de vos transactions</p>
      </div>
      <div className="empty-state">
        <FaCreditCard className="empty-icon" />
        <h4>Aucun paiement</h4>
        <p>Vous n'avez pas encore effectué de paiement</p>
        <p style={{ fontSize: 13, color: "#999" }}>Fonctionnalité à venir</p>
      </div>
    </div>
  );
};

export default PaymentHistory;