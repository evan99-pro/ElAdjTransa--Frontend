// Pages/NotFoundPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { FaHome, FaSearch, FaHeadset, FaArrowLeft } from "react-icons/fa";
import { BsFillEmojiDizzyFill } from "react-icons/bs";
import Header from "../components/Header/Header";
import Footer from "../components/Footer";
import styles from "./NotFoundPage.module.css";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <>
      <Header />
      <div className={styles.container}>
        {/*}
        <div className={styles.bgShapes}>
          <div className={`${styles.shape} ${styles.shape1}`}></div>
          <div className={`${styles.shape} ${styles.shape2}`}></div>
          <div className={`${styles.shape} ${styles.shape3}`}></div>
        </div>*/}

        <div className={styles.content}>
          
          <div className={styles.errorCode}>
            <span className={styles.digit}>4</span>
            <span className={styles.digitZero}>0</span>
            <span className={styles.digit}>4</span>
          </div>

          
          <div className={styles.iconWrapper}>
            <div className={styles.iconCircle}>
              <span className={styles.iconEmoji}><BsFillEmojiDizzyFill /> </span>
            </div>
          </div>

        
          <h1 className={styles.title}>Oups ! Page introuvable</h1>
          <p className={styles.subtitle}>
            Il semblerait que cette page se soit perdue dans notre atelier...
            <br />
            Pas de panique, nos experts sont là pour vous aider à retrouver votre chemin !
          </p>

          {/* Suggestions */}
          <div className={styles.suggestions}>
            <p className={styles.suggestionsTitle}>Que souhaitez-vous faire ?</p>
            <div className={styles.buttonsGrid}>
              <button 
                className={styles.actionBtn}
                onClick={() => navigate("/")}
              >
                <FaHome className={styles.btnIcon} />
                <span>Retour à l'accueil</span>
              </button>

              <button 
                className={styles.actionBtn}
                onClick={() => navigate("/products")}
              >
                <FaSearch className={styles.btnIcon} />
                <span>Voir tous les produits</span>
              </button>

              <button 
                className={styles.actionBtn}
                onClick={() => navigate(-1)}
              >
                <FaArrowLeft className={styles.btnIcon} />
                <span>Page précédente</span>
              </button>

              <button 
                className={styles.actionBtn}
                onClick={() => navigate("/profil?tab=support")}
              >
                <FaHeadset className={styles.btnIcon} />
                <span>Contacter le support</span>
              </button>
            </div>
          </div>

         
        </div>
      </div>
      <Footer />
    </>
  );
};

export default NotFoundPage;