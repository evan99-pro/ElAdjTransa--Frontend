import { useEffect, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./DeliverySection.css";
import { useNavigate } from "react-router-dom";
import LivraisonImage from "../../assets/Image/livraison2.png";
const DeliveryPremium = () => {
  
  const navigate = useNavigate()


  return (
    <section className="delivery-section py-5 position-relative overflow-hidden">

      
      

      <div className="container position-relative">

        <div className="row align-items-center">

          {/*  Animation */}
          <div className="col-12 col-lg-6 text-center mb-5 mb-lg-0">
            <img
              src={LivraisonImage}
              className="delivery-animation lottie-box"
              alt="image d'un livreur"
            />
          </div>

          
          <div className="col-12 col-lg-6 text-white">

            <span className="badge bg-warning text-dark mb-3 px-3 py-2">
               Livraison Express
            </span>

            <h1 className="fw-bold mb-4 display-5">
              Recevez vos commandes <br />
              <span className="text-warning">rapidement et en toute sécurité</span>
            </h1>

            <p className="mb-4 text-light fs-5">
              Avec Eladj Transi, profitez d’un service de livraison rapide, fiable et sécurisé, partout dans le pays.
            </p>

          
            <div className="row mb-4">

              <div className="col-6 mb-3">
                <div className="feature-card">
                   Livraison en 24-48h
                </div>
              </div>

              <div className="col-6 mb-3">
                <div className="feature-card">
                   Suivi en temps réel
                </div>
              </div>

              <div className="col-6 mb-3">
                <div className="feature-card">
                   Emballage sécurisé
                </div>
              </div>

              <div className="col-6 mb-3">
                <div className="feature-card">
                   Support 7j/7
                </div>
              </div>

            </div>

           
            <div className="d-flex flex-wrap gap-3">
              <button className="btn btn-warning btn-lg px-4" onClick={() => {navigate("/my-orders")}}>
                 Suivre ma commande
              </button>

              <button className="btn btn-outline-light btn-lg px-4">
                En savoir plus
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default DeliveryPremium;