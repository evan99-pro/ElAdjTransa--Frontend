import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaFacebook, FaTwitter, FaInstagram, FaCcVisa, FaCcMastercard } from "react-icons/fa";
import "./Footer.css";
const Footer = () => {
  return (
    <footer className="footer bg-dark text-light pt-5">

      <div className="container">

        <div className="row">

          
          <div className="col-12 col-md-3 mb-4">
            <h5 className="fw-bold text-warning">🛒 ElAdj Transa</h5>
            <p className="small">
              Votre plateforme e-commerce de confiance pour acheter rapidement et au meilleur prix.
            </p>

            <div className="d-flex gap-3 fs-5">
              <FaFacebook />
              <FaTwitter />
              <FaInstagram />
            </div>
          </div>

          
          <div className="col-6 col-md-3 mb-4">
            <h6 className="fw-bold">Boutique</h6>
            <ul className="list-unstyled small">
              <li><a href="/products" className="footer-link">Tous les produits</a></li>
              <li><a href="/promotions" className="footer-link">Promotions</a></li>
              <li><a href="#" className="footer-link">Nouveautés</a></li>
              <li><a href="#" className="footer-link">Vendre sur notre site</a></li>
            </ul>
          </div>

          
          <div className="col-6 col-md-3 mb-4">
            <h6 className="fw-bold">Support</h6>
            <ul className="list-unstyled small ">
              <li><a href="#" className="footer-link">Aide & FAQ</a></li>
              <li><a href="/my-orders" className="footer-link">Suivre ma commande</a></li>
              <li><a href="#" className="footer-link">Retours</a></li>
              <li><a href="#" className="footer-link">Livraison</a></li>
              <li><a href="#" className="footer-link">Contact</a></li>
            </ul>
          </div>

         
          <div className="col-6 col-md-3 mb-4">
            <h6 className="fw-bold">Entreprise</h6>
            <ul className="list-unstyled small ">
              <li><a href="#" className="footer-link">À propos</a></li>
              <li><a href="#" className="footer-link">Carrières</a></li>
              <li><a href="#" className="footer-link">Partenaires</a></li>
              <li><a href="#" className="footer-link">Conditions</a></li>
              <li><a href="#" className="footer-link">Confidentialité</a></li>
            </ul>
          </div>

        </div>

        
        <div className="row border-top pt-4 mt-4">
          <div className="col-12 col-md-6 mb-3">
            <h6 className="fw-bold">📩 Newsletter</h6>
            <p className="small">Recevez les meilleures offres directement.</p>
          </div>

          <div className="col-12 col-md-6">
            <div className="input-group">
              <input type="email" className="form-control" placeholder="Votre email" />
              <button className="btn btn-warning text-white">S’inscrire</button>
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center mt-4 flex-wrap gap-3 pb-5">

          

          <small className="mx-auto">
            © {new Date().getFullYear()} Eladj Transi — Tous droits réservés
          </small>

        </div>

      </div>

    </footer>
  );
};

export default Footer;