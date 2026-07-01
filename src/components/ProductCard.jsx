import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { FaPlus, FaMinus, FaShoppingCart, FaStar, FaFire, FaEye ,FaSpinner} from "react-icons/fa";
import "./ProductCard.css";
import { useState } from "react";
export default function ProductCard({ product }) {
    const [loading, setLoading] = useState(false);
  const BASE_URL = "https://eladjtransa-backend.onrender.com";

  const getImageUrl = (img) => {
    if (!img) return "/placeholder.png";
    if (img.startsWith("http")) return img;
    return BASE_URL + img;
  };

  const { cart, addToCart, increase, decrease } = useCart();
  const itemInCart = cart.find((item) => item.product?.id === product.id);
  const quantityInCart = itemInCart ? itemInCart.quantity : 0;
  const isLimitReached = product.stock === 0 || quantityInCart >= product.stock;
  const isOutOfStock = product.stock === 0;

  const discount = product.is_promo_active

    ? Math.round(((product.price - product.final_price) / product.price) * 100)
    : 0;

    const handleAddToCart = async () => {
    setLoading(true);
    await addToCart(product);
    setLoading(false);
  };

  const handleIncrease = async (itemId, qty) => {
    setLoading(true);
    await increase(itemId, qty);
    setLoading(false);
  };

  const handleDecrease = async (itemId, qty) => {
    setLoading(true);
    await decrease(itemId, qty);
    setLoading(false);
  };


  return (
    <div className={`product-card ${isOutOfStock ? "out-of-stock" : ""}`}>
      
      {product.is_promo_active && (
        <div className="promo-badge-card">
          <FaFire className="promo-icon" />
          <span>-{discount}%</span>
        </div>
      )}

      
      {isOutOfStock && (
        <div className="stock-badge">Rupture</div>
      )}

  
      <Link to={`/product/${product.id}`} className="product-image-link">
        <div className="product-image-wrapper">
          <img
            src={getImageUrl(product.image)}
            alt={product.name}
            className="product-image"
          />
        
          <div className="image-overlay">
            <FaEye className="overlay-icon" />
            <span>Voir le produit</span>
          </div>
        </div>
      </Link>


      <div className="product-info">
        
        {product.category && (
          <span className="product-category">{product.category.name || product.category}</span>
        )}


        <Link to={`/product/${product.id}`} className="product-name-link">
          <h3 className="product-name">{product.name}</h3>
        </Link>

        

        
        <div className="product-price-section">
          {product.is_promo_active ? (
            <>
              <span className="price-old">{Number(product.price).toLocaleString("fr-FR")} FCFA</span>
              <span className="price-new">{Number(product.final_price).toLocaleString("fr-FR")} FCFA</span>
            </>
          ) : (
            <span className="price-regular">{Number(product.final_price).toLocaleString("fr-FR")} FCFA</span>
          )}
        </div>

        {/* Stock */}
        {!isOutOfStock && (
          <div className="stock-info">
            <div className={`stock-indicator ${product.stock <= 5 ? "low" : "available"}`}></div>
            <span>{product.stock <= 5 ? `Plus que ${product.stock} !` : "En stock"}</span>
          </div>
        )}
      </div>

     
          <div className="product-actions">
      {itemInCart ? (
        <div className="quantity-controls d-flex">
          <button onClick={() => handleDecrease(itemInCart.id, itemInCart.quantity)} className="qty-btn" disabled={loading}>
            {loading ? <FaSpinner className="spin-icon" /> : <FaMinus />}
          </button>
          <span className="qty-display">{itemInCart.quantity}</span>
          <button onClick={() => handleIncrease(itemInCart.id, itemInCart.quantity)} className="qty-btn" disabled={loading || quantityInCart >= product.stock}>
            {loading ? <FaSpinner className="spin-icon" /> : <FaPlus />}
          </button>
        </div>
      ) : (
        <button onClick={handleAddToCart} className="add-to-cart-btn" disabled={loading}>
          {loading ? <FaSpinner className="spin-icon" /> : <FaShoppingCart />}
          <span>{loading ? "..." : "Ajouter au panier"}</span>
        </button>
      )}
    </div>

      {/* Message limite atteinte */}
      {quantityInCart >= product.stock && !isOutOfStock && (
        <div className="limit-message">Stock maximum atteint</div>
      )}
    </div>
  );
}