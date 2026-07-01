import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { FaTrash, FaPlus, FaMinus, FaTimes, FaShoppingBag } from "react-icons/fa";
import "./CartDrawer.css";

export default function CartDrawer({ open, onClose }) {
  const { cart, increase, decrease, removeItem } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => {
    const price = item.product?.final_price ?? item.price ?? 0;
    return sum + Number(price) * Number(item.quantity || 1);
  }, 0);

  const formatPrice = (price) => Number(price).toLocaleString("fr-FR");

  const getImageSrc = (item) => {
  const img = item.product?.image || item.image;
  if (!img) return "/placeholder.png";
  if (img.startsWith("http")) return img;
  return `https://eladjtransa-backend.onrender.com${img}`;
};

  const handleGoToCart = () => {
    onClose();
    navigate("/cart");
  };

  if (!open) return null;
  
  return (
    <>
      <div className="cart-overlay" onClick={onClose}></div>

      <div className="cart-drawer">
        {/* Header */}
        <div className="cart-header">
          <div className="cart-header-left">
            <FaShoppingBag className="cart-header-icon" />
            <h4>Mon panier</h4>
            <span className="cart-count">{cart.length}</span>
          </div>
          <button className="cart-close-btn text-black" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        {/* Body */}
        <div className="cart-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <FaShoppingBag className="cart-empty-icon" />
              <p>Votre panier est vide</p>
              <button className="cart-continue-btn" onClick={onClose}>
                Continuer mes achats
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-image">
                  <img src={getImageSrc(item)} alt={item.name} />
                </div>

                <div className="cart-item-info">
                  <p className="cart-item-name">{item.name}</p>
                  
                  <p className="cart-item-price">
                    {item.product?.is_promo ? (
                      <>
                        <span className="price-old">{formatPrice(item.product.price || item.price)} FCFA</span>
                        <span className="price-new">{formatPrice(item.product.final_price)} FCFA</span>
                      </>
                    ) : (
                      <span>{formatPrice(item.product?.price ?? item.price)} FCFA</span>
                    )}
                  </p>

                  <div className="cart-item-actions">
                    <div className="cart-qty">
                      <button onClick={() => decrease(item.id, item.quantity)}>
                        <FaMinus size={10} />
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increase(item.id, item.quantity)}>
                        <FaPlus size={10} />
                      </button>
                    </div>
                    <button className="cart-remove-btn" onClick={() => removeItem(item.id)}>
                      <FaTrash size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total</span>
              <strong>{formatPrice(total)} FCFA</strong>
            </div>
            <button className="cart-checkout-btn" onClick={handleGoToCart}>
              Voir le panier
            </button>
          </div>
        )}
      </div>
    </>
  );
}