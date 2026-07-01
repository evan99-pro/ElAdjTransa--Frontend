import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Header from "../components/Header/Header";
import styles from "./ProductDetail.module.css";
import Footer from "../components/Footer";
import { LuCheck, LuX, LuClock } from "react-icons/lu";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  //  États pour le compte à rebours
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [promoExpired, setPromoExpired] = useState(false);

  const { cart, addToCart, increase, decrease } = useCart();

  const API = "https://eladjtransa-backend.onrender.com";

  const itemInCart = cart.find((item) => item.product.id === product?.id);
  const quantityInCart = itemInCart ? itemInCart.quantity : 0;
  const isLimitReached = product?.stock === 0 || quantityInCart >= product?.stock;

  useEffect(() => {
    fetch(`https://eladjtransa-backend.onrender.com/api/products/${id}/`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Produit non trouvé");
        }
        return res.json();
      })
      .then((data) => {
        
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, [id]);


   //  Compte à rebours
  useEffect(() => {
    if (!product?.is_promo || !product?.promo_end_date) return;

    const endDate = new Date(product.promo_end_date);

    const updateTimer = () => {
      const now = new Date();
      const diff = endDate - now;

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        setPromoExpired(true);
        return;
      }

      setPromoExpired(false);
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, [product]);

  if (loading) {
    return (
      <div className={styles["detail-loading"]}>
        <div className={styles.spinner}></div>
        <p>Chargement du produit...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles["detail-error"]}>
        <h2>Erreur</h2>
        <p>{error}</p>
        <button onClick={() => navigate("/")} className={styles["btn-back"]}>
          Retour à l'accueil
        </button>
      </div>
    );
  }

  if (!product) {
    return null;
  }



  return (
    <>
      <Header />
      <div className={styles["product-detail-container"]}>
        <header className={styles["detailPage-header"]}>
          <div className={styles["header-content"]}>
            <div className={styles["header-actions"]}>
              <button onClick={() => navigate(-1)} className={styles["back-button"]}>
                ← Retour
              </button>
            </div>
          </div>
        </header>

        <div className={styles["product-content"]}>
          <div className={styles.breadcrumb}>
            <span onClick={() => navigate("/")}>Accueil</span>
            <span>›</span>
            <span onClick={() => navigate(`/category/${product.category?.id}`)}>{product.category?.name || "Produits"}</span>
            <span>›</span>
            <span className={styles.current}>{product.name}</span>
          </div>

          <div className={styles["product-main"]}>
            <div className={styles["product-gallery"]}>
              <div className={styles["main-image"]}>
                <img src={product.image} alt={product.name} />
                {product.is_promo_active && (
                  <div className={styles["promo-badge"]}>
                    <span>PROMO</span>
                  </div>
                )}
              </div>
            </div>

            <div className={styles["product-info"]}>
              <h1 className={styles["product-title"]}>{product.name}</h1>

              <div className={styles["product-meta"]}>
                {product.marque && (
                  <a href="#" className={styles["brand-link"]}>
                    Marque: {product.marque}
                  </a>
                )}
              </div>

              {/* SECTION PRIX AVEC COMPTE À REBOURS */}
          <div className={styles["price-section"]}>
            {product.is_promo_active && !promoExpired ? (
              <>
                <div className={styles["price-offer"]}>
                  <span className={styles["price-label"]}>Prix promotionnel :</span>
                  <span className={styles["price-current"]}>
                    {product.final_price?.toLocaleString()} FCFA
                  </span>
                </div>
                <div className={styles["price-original"]}>
                  <span className={styles["price-label"]}>Ancien prix :</span>
                  <span className={styles["price-strike"]}>
                    {product.price?.toLocaleString()} FCFA
                  </span>
                </div>
                <div className={styles.savings}>
                  Économisez{" "}
                  {(product.price - product.promo_price)?.toLocaleString()}{" "}
                  FCFA (-
                  {Math.round(
                    (1 - product.promo_price / product.price) * 100
                  )}
                  %)
                </div>

                {/*  COMPTE À REBOURS */}
                <div className={styles["promo-countdown"]}>
                  <div className={styles["countdown-header"]}>
                    <LuClock className={styles["countdown-icon"]} />
                    <span>L'offre expire dans :</span>
                  </div>
                  <div className={styles["countdown-timer"]}>
                    {timeLeft.days > 0 && (
                      <>
                        <div className={styles["countdown-block"]}>
                          <span className={styles["countdown-number"]}>{timeLeft.days}</span>
                          <span className={styles["countdown-label"]}>jours</span>
                        </div>
                        <span className={styles["countdown-sep"]}>:</span>
                      </>
                    )}
                    <div className={styles["countdown-block"]}>
                      <span className={styles["countdown-number"]}>
                        {String(timeLeft.hours).padStart(2, '0')}
                      </span>
                      <span className={styles["countdown-label"]}>h</span>
                    </div>
                    <span className={styles["countdown-sep"]}>:</span>
                    <div className={styles["countdown-block"]}>
                      <span className={styles["countdown-number"]}>
                        {String(timeLeft.minutes).padStart(2, '0')}
                      </span>
                      <span className={styles["countdown-label"]}>min</span>
                    </div>
                    <span className={styles["countdown-sep"]}>:</span>
                    <div className={styles["countdown-block"]}>
                      <span className={styles["countdown-number"]}>
                        {String(timeLeft.seconds).padStart(2, '0')}
                      </span>
                      <span className={styles["countdown-label"]}>sec</span>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className={styles["price-regular"]}>
                <span className={styles["price-label"]}>Prix :</span>
                <span className={styles["price-current"]}>
                  {product.price?.toLocaleString()} FCFA
                </span>
              </div>
            )}
          </div>

              <div className={styles["tax-info"]}>TTC, frais de livraison non inclus.</div>

              <div className={styles["stock-status-section"]}>
                <div
                  className={`${styles["stock-indicator"]} ${styles[`stock-${getStockClass(product.stock_status)}`]}`}
                >
                  <span className={styles["stock-icon"]}>
                    {product.stock_status === "Épuisé" ? <LuX /> : <LuCheck />}
                  </span>
                  <span className={styles["stock-text"]}>
                    {product.stock_status === "Épuisé"
                      ? "Rupture de stock"
                      : product.stock_status === "Stock faible"
                      ? "Stock faible"
                      : "En stock"}
                  </span>
                </div>
                {product.stock_status === "Stock faible" && (
                  <div className={styles["stock-warning"]}>
                    ⚠️ Plus que {product.stock} exemplaires disponibles
                  </div>
                )}
              </div>

              <div className={styles["delivery-info"]}>
                <div className={styles["delivery-row"]}>
                  <span className={styles["delivery-icon"]}>📍</span>
                  <div>
                    <strong>
                      Livraison à partir de {product.city?.name || "votre ville"}
                    </strong>
                    <div className={styles["delivery-date"]}>
                      Commandez dans les <strong>24h</strong> - Livraison estimée
                      le{" "}
                      {new Date(
                        Date.now() + 3 * 24 * 60 * 60 * 1000
                      ).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles["purchase-box"]}>
              <div className={styles["purchase-card"]}>
                <div className={styles["purchase-price"]}>
                  {product.is_promo_active ? (
                    <>
                      <div className={styles["price-large"]}>
                        {product.final_price?.toLocaleString()} FCFA
                      </div>
                      <div className={`${styles["price-small"]} ${styles.strike}`}>
                        {product.price?.toLocaleString()} FCFA
                      </div>
                    </>
                  ) : (
                    <div className={styles["price-large"]}>
                      {product.price?.toLocaleString()} FCFA
                    </div>
                  )}
                </div>

                <div className={styles["delivery-cost"]}>Commandez et faites vous livrer</div>

                <div className={styles["stock-message"]}>
                  {product.stock_status === "Épuisé" ? (
                    <div className={styles["out-of-stock"]}>Indisponible</div>
                  ) : (
                    <div className={styles["in-stock"]}>En stock</div>
                  )}
                </div>

                <div className={styles["quantity-sectionss"]}>
                  {itemInCart ? (
                    <div className="d-flex flex-column align-items-center w-100">
                      <div className={styles["qty-selector"]}>
                        <button
                          onClick={() => decrease(itemInCart.id, itemInCart.quantity)}
                          className={styles["qty-btn"]}
                        >
                          −
                        </button>
                        <span className={styles["qty-value"]}>{itemInCart.quantity}</span>
                        
                        <button
                          onClick={() => increase(itemInCart.id, itemInCart.quantity)}
                          className={`${styles["qty-btn"]} ${quantityInCart >= product.stock ? styles["btn-disabled"] : ""}`}
                          disabled={quantityInCart >= product.stock}
                        >
                          +
                        </button>
                      </div>
                      
                      <div className={`${styles["in-cart-badge"]} mt-2`}>Dans le panier</div>
                      
                      {quantityInCart >= product.stock && (
                        <span className="text-danger mt-1" style={{ fontSize: "11px" }}>
                          Stock maximum atteint
                        </span>
                      )}
                    </div>
                  ) : (
                    <button
                      onClick={() => addToCart(product)}
                      className={`${styles["add-to-cart-btn"]} ${isLimitReached ? styles["btn-disabled"] : ""}`}
                      disabled={isLimitReached}
                    >
                      {product.stock_status === "Épuisé" || product.stock === 0
                        ? "Rupture de stock"
                        : "Ajouter au panier"}
                    </button>
                  )}
                </div>

                <button 
                  className={`${styles["buy-now-btn"]} ${isLimitReached ? styles["btn-disabled"] : ""}`}
                  disabled={isLimitReached}
                >
                  Acheter maintenant
                </button>

                <button className={styles["favorite-btn"]}>♥ Ajouter à ma liste</button>
              </div>
            </div>
          </div>

          <div className={styles["product-description-section"]}>
            <div className={styles["description-header"]}>
              <h2>Description du produit</h2>
            </div>
            <div className={styles["description-content"]}>
              <p>
                {product.description ||
                  "Aucune description disponible pour ce produit."}
              </p>
            </div>
          </div>

          <div className={styles["product-details-table"]}>
            <div className={styles["details-header"]}>
              <h2>Détails du produit</h2>
            </div>
            <table className={styles["details-grid"]}>
              <tbody>
                <tr>
                  <th>Référence produit</th>
                  <td>#{product.id}</td>
                </tr>
                <tr>
                  <th>Catégorie</th>
                  <td>{product.category?.name || "Non catégorisé"}</td>
                </tr>
                <tr>
                  <th>Ville / Région</th>
                  <td>{product.city?.name || "Non spécifiée"}</td>
                </tr>
                <tr>
                  <th>Date d'ajout</th>
                  <td>
                    {new Date(product.created_at).toLocaleDateString("fr-FR", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </td>
                </tr>
                <tr>
                  <th>Disponibilité</th>
                  <td>{product.is_available ? "En stock" : "Rupture"}</td>
                </tr>
                <tr>
                  <th>Statut du stock</th>
                  <td>{product.stock_status || "Disponible"}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

function getStockClass(status) {
  switch (status) {
    case "Épuisé":
      return "out";
    case "Stock faible":
      return "low";
    default:
      return "available";
  }
}