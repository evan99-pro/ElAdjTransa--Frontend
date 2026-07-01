import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./top.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Top = () => {
  return (
    <div className="top-bar text-white">
      <div className="top-track">

        {/* groupe 1 */}
        <div className="top-group">
          <span className="top-item">
            Bienvenue sur Eladj Transa — votre satisfaction, notre priorité.
          </span>

          <span className="top-item">
            <i className="bi bi-truck text-warning me-2"></i>
            Livraison rapide et sécurisée
          </span>

          <span className="top-item">
            <i className="bi bi-shield-lock-fill text-warning me-2"></i>
            Paiement simple et sécurisé
          </span>

          <span className="top-item">
            Cliquez. Commandez. Recevez
          </span>

          <span className="top-item">
            L’e-commerce réinventé pour vous
          </span>

          <span className="top-item">
            Profitez de nos offres exclusives et promotions limitées.
          </span>
        </div>

        {/* groupe 2 (copie exacte pour boucle fluide) */}
        <div className="top-group">
          <span className="top-item">
            Bienvenue sur Eladj Transa — votre satisfaction, notre priorité.
          </span>

          <span className="top-item">
            <i className="bi bi-truck text-warning me-2"></i>
            Livraison rapide et sécurisée
          </span>

          <span className="top-item">
            <i className="bi bi-shield-lock-fill text-warning me-2"></i>
            Paiement simple et sécurisé
          </span>

          <span className="top-item">
            Cliquez. Commandez. Recevez
          </span>

          <span className="top-item">
            L’e-commerce réinventé pour vous
          </span>

          <span className="top-item">
            Profitez de nos offres exclusives et promotions limitées.
          </span>
        </div>

      </div>
    </div>
  );
};

export default Top;
