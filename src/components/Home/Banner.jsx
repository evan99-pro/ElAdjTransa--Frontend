// Banner.jsx
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRight, FaFire, FaTag, FaTruck, FaShieldAlt, FaStar } from "react-icons/fa";
import "./Banner.css";
import PromoImage from "../../assets/Image/promo3.png";
const Banner = () => {
  
  const navigate = useNavigate();

  

  return (
    <div className="banner-wrapper">
      
      <div className="banner-main">
        {/* je vais dessiner des boules en bground */}
        <div className="banner-bg-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>

        <div className="container">
          <div className="row align-items-center">
           
            <div className="col-12 col-lg-5 text-center mb-4 mb-lg-0">
              <img className="lottie-container" src={PromoImage} alt="image de promotion" />
            </div>

            
            <div className="col-12 col-lg-7">
              <div className="banner-content">
                
                <div className="promo-badge">
                  <FaFire className="promo-badge-icon" />
                 
                </div>

                
                <h1 className="banner-title">
                  <span className="text-highlight">Promotions</span>{" "}
                  <span className="text-gradient">imbattables</span>
                </h1>
                <h1 className="banner-title-secondary">
                  sur vos produits préférés
                </h1>

                
                <p className="banner-description">
                  Profitez de remises exceptionnelles sur une large sélection 
                  de produits de qualité. Équipez-vous malin, payez moins cher !
                </p>

                
                <div className="banner-features">
                  <div className="feature-item">
                    <FaTag className="feature-icon" />
                    <span>Jusqu'à -40%</span>
                  </div>
                  <div className="feature-item">
                    <FaTruck className="feature-icon" />
                    <span>Livraison rapide</span>
                  </div>
                  <div className="feature-item">
                    <FaShieldAlt className="feature-icon" />
                    <span>Qualité garantie</span>
                  </div>
                </div>

            
                <div className="banner-actions">
                  <button
                    className="btn-promo-primary"
                    onClick={() => navigate("/promotions")}
                  >
                    <FaFire className="btn-icon" />
                    Voir les promos
                    <FaArrowRight className="btn-icon-arrow" />
                  </button>
                  <button
                    className="btn-promo-secondary"
                    onClick={() => navigate("/products")}
                  >
                    Tous les produits
                  </button>
                </div>

               
                <div className="banner-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="star-icon" />
                    ))}
                  </div>
                  <span className="rating-text">
                    <strong>4.8/5</strong> - +500 clients satisfaits
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

     
    </div>
  );
};

export default Banner;