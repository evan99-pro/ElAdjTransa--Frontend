import { createContext, useContext, useEffect, useState, useRef, useCallback } from "react";
import { useAuth } from "./AuthContext";
import apiFetch from "../utils/api";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export default function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  const { access } = useAuth();
  const isFetching = useRef(false);

  //  FETCH PANIER
  const fetchCart = useCallback(async () => {
    if (!access) {
      setCart([]);
      setCount(0);
      setTotal(0);
      return;
    }

    if (isFetching.current) return;
    isFetching.current = true;

    try {
      const res = await apiFetch('/api/cart/');

      if (!res.ok) {
        setCart([]);
        return;
      }

      const data = await res.json();

      if (!data.items) {
        setCart([]);
        return;
      }

      const formatted = data.items.map((item) => ({
        id: item.id,
        product: item.product,
        name: item.product?.name || "Produit",
        image: item.product?.image
          ? item.product.image.startsWith("http")
            ? item.product.image
            : `https://eladjtransa-backend.onrender.com${item.product.image}`
          : null,
        price: Number(item.unit_price || 0),
        quantity: item.quantity || 1,
      }));

      setCart(formatted);

      // Compteur et total
      const totalItems = formatted.reduce((sum, item) => sum + item.quantity, 0);
      const totalPrice = formatted.reduce((sum, item) => sum + item.price * item.quantity, 0);
      setCount(totalItems);
      setTotal(totalPrice);
    } catch (err) {
      console.error("Erreur fetch cart:", err);
    } finally {
      isFetching.current = false;
    }
  }, [access]);

  // LOAD AU DEMARRAGE
  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  //  AJOUTER AU PANIER
  const addToCart = async (product) => {
    if (!access) {
      alert("Connecte-toi pour ajouter au panier");
      window.location.href = "/login";
      return;
    }

    const itemInCart = cart.find((item) => item.product?.id === product.id);
    if (itemInCart && itemInCart.quantity >= product.stock) {
      alert("Désolé, la limite de stock disponible pour ce produit est atteinte.");
      return;
    }

    try {
      const res = await apiFetch('/api/cart/add/', {
        method: "POST",
        body: JSON.stringify({
          product_id: product.id,
          quantity: 1,
        }),
      });

      if (res.ok) {
        await fetchCart();
      }
    } catch (err) {
      console.error("Erreur add cart:", err);
    }
  };

  //  DIMINUER QUANTITÉ
  const decrease = async (itemId, currentQty) => {
    if (!access) return;

    if (currentQty - 1 <= 0) {
      removeItem(itemId);
      return;
    }

    try {
      const res = await apiFetch('/api/cart/update_item/', {
        method: "POST",
        body: JSON.stringify({
          item_id: itemId,
          quantity: currentQty - 1,
        }),
      });

      if (res.ok) {
        await fetchCart();
      }
    } catch (err) {
      console.error("Erreur decrease:", err);
    }
  };

  //  AUGMENTER
  const increase = async (itemId, currentQty) => {
    if (!access) return;

    const itemInCart = cart.find((item) => item.id === itemId);

    if (itemInCart && itemInCart.product) {
      if (currentQty >= itemInCart.product.stock) {
        alert("Action impossible : Stock maximal atteint !");
        return;
      }
    }

    try {
      const res = await apiFetch('/api/cart/update_item/', {
        method: "POST",
        body: JSON.stringify({
          item_id: itemId,
          quantity: currentQty + 1,
        }),
      });

      if (res.ok) {
        await fetchCart();
      }
    } catch (err) {
      console.error("Erreur increase:", err);
    }
  };

  //  SUPPRIMER ITEM
  const removeItem = async (itemId) => {
    if (!access) return;

    try {
      const res = await apiFetch('/api/cart/remove/', {
        method: "POST",
        body: JSON.stringify({ item_id: itemId }),
      });

      if (res.ok) {
        await fetchCart();
      }
    } catch (err) {
      console.error("Erreur remove:", err);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        count,
        total,
        addToCart,
        increase,
        decrease,
        removeItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}