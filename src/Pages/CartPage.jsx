import { useCart } from "../context/CartContext";
import Header from "../components/Header/Header";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";


export default function CartPage() {
  const { cart, addToCart,increase, decrease } = useCart();
  const navigate = useNavigate();
  const total = cart.reduce((sum, item) => {
  const price = item.final_price ?? item.price;
  return sum + Number(price || 0) * Number(item.quantity || 0);
}, 0);



  return (
    <>
      <Header />

      <div className="container my-4">
        <h3 className="mb-4">🛒 Mon panier</h3>

        {cart.length === 0 ? (
          <p>Aucun produit dans le panier</p>
        ) : (
          <div className="row">

            {/* LISTE PRODUITS */}
            <div className="col-lg-8">
              {cart.map((item) => (
                <div key={item.id} className="cart-row d-flex align-items-center gap-3 mb-3">

                  <img
                    src={item.product.image || item.image}
                    alt={item.product.name}
                    style={{ width: "80px", height: "80px", objectFit: "cover"}}
                  />

                  <div className="info flex-grow-1 text-black">
                    <h6>{item.product.name}</h6>
                    <p className="text-black">{item.product.final_price} FCFA</p>

                    <div className="qty d-flex align-items-center gap-2">
                      <button onClick={() => decrease(item.id,item.quantity)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => addToCart(item.product)}>+</button>
                    </div>
                  </div>

                  <div className="subtotal fw-bold">
                    {item.quantity * item.product.final_price} FCFA
                  </div>

                </div>
              ))}
            </div>

            {/* RÉSUMÉ */}
            <div className="col-lg-4">
              <div className="summary p-3 border rounded">

                <h5>Résumé</h5>

                <p>
                  Total: <strong>{total} FCFA</strong>
                </p>

                <button className="btn btn-warning w-100" onClick={() => { navigate('/checkout')}}>
                  Passer au paiement
                </button>

              </div>
            </div>

          </div>
        )}
      </div>
      <div className="a mettre en bas" >
      <Footer/>
        </div>
    </>
  );
}
