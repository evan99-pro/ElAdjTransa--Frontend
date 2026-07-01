import "./SearchProductItem.css";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function SearchProductItem({ product }) {
  const BASE_URL = "https://eladjtransa-backend.onrender.com";

  const getImageUrl = (img) => {
    if (!img) return "/placeholder.png";
    if (img.startsWith("http")) return img;
    return BASE_URL + img;
  };

  // Cette fonction empêche le clic de rediriger vers la page produit
  const handleAction = (e, callback) => {
    e.preventDefault(); // Empêche les comportements bizarres du lien
    e.stopPropagation(); // Bloque la propagation vers le Link parent
    callback();
  };

  const { cart, addToCart, increase, decrease } = useCart();

  // Gestion des stocks et du panier
  const itemInCart = cart.find((item) => item.product.id === product.id);
  const quantityInCart = itemInCart ? itemInCart.quantity : 0;
  const isLimitReached = product.stock === 0 || quantityInCart >= product.stock;

  const discount = product.is_promo_active
    ? Math.round(((product.price - product.final_price) / product.price) * 100)
    : 0;

  return (
    <>
      <Link 
        to={`/product/${product.id}`} 
        className="text-decoration-none"
        style={{ flex: "0 0 auto" }}
      >
        <div className="search-item">
          {/* IMAGE GAUCHE */}
          <img
            src={getImageUrl(product.image)}
            alt={product.name}
            className="search-image"
          />

          {/* INFOS DROITE */}
          <div className="search-info">
            <h5 className="search-title text-black">{product.name}</h5>

            <p className="search-desc">{product.description?.slice(0, 120)}...</p>

            <div className="search-bottom">
              <span className="search-price">
                {product.is_promo_active ? (
                  <>
                    <span style={{ textDecoration: "line-through", color: "gray" }}>
                      {product.price} FCFA
                    </span>
                    <br />
                    <span
                      style={{
                        color: "red",
                        fontWeight: "bold",
                        marginLeft: "10px",
                      }}
                    >
                      {product.final_price} FCFA
                    </span>
                    <span className="badge bg-danger d-block wid">-{discount}%</span>
                  </>
                ) : (
                  <span>{product.final_price} FCFA</span>
                )}
              </span>

              {itemInCart ? (
                <div className="qty">
                  
                  <button 
                    onClick={(e) => handleAction(e, () => decrease(itemInCart.id, itemInCart.quantity))} 
                    className="specialbouton"
                  >
                    −
                  </button>

                  <span className="text-black mx-2 fw-bold">{itemInCart.quantity}</span>

                  {/* BOUTON PLUS : Désactivé si la quantité dans le panier atteint le stock */}
                  <button 
                    onClick={(e) => handleAction(e, () => increase(itemInCart.id, itemInCart.quantity))} 
                    className={`specialbouton ${quantityInCart >= product.stock ? 'btn-disabled' : ''}`}
                    disabled={quantityInCart >= product.stock}
                  >
                    +
                  </button>
                  
                  {quantityInCart >= product.stock && (
                        <span className="text-danger mt-1" style={{ fontSize: "11px" }}>
                          Stock maximum atteint
                        </span>
                      )}
                </div>
              ) : (
                
                <button 
                  onClick={(e) => handleAction(e, () => addToCart(product))} 
                  className={`search-btn ${isLimitReached ? 'btn-disabled' : ''}`}
                  disabled={isLimitReached}
                >
                  {product.stock === 0 ? "Rupture de stock" : "Ajouter au panier"}
                </button>
              )}
            </div>
          </div>
        </div>
      </Link>
    </>
  );
}