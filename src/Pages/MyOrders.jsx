import { useEffect, useState } from "react";
import "./MyOrders.css";
import { useNavigate } from "react-router-dom";
import apiFetch from "../utils/api";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

 
  const fetchOrders = async () => {
    try {
      const res = await apiFetch('/api/orders/');
      const data = await res.json();
      setOrders(data.results || data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const getStatusClass = (status) => {
    switch (status) {
      case "Brouillon":
        return "status-draft";
      case "En attente":
        return "status-pending";
      case "Confirmee":
        return "status-confirmed";
      case "En preparation":
        return "status-preparing";
      case "Expediee":
        return "status-shipped";
      case "Livree":
        return "status-delivered";
      case "Annulee":
        return "status-cancelled";
      default:
        return "";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Livree":
        return "✓";
      case "Expediee":
        return "📦";
      case "En preparation":
        return "⚙️";
      case "Confirmee":
        return "✅";
      case "Annulee":
        return "X";
      default:
        return "⏳";
    }
  };

  if (loading) {
    return (
      <div className="orders-loading">
        <div className="loading-spinner"></div>
        <p>Chargement de vos commandes...</p>
      </div>
    );
  }

  return (
    <>
      <div className="orders-page">
        <div className="orders-container">
          <div className="orders-header">
            <h1 className="orders-title">Mes commandes</h1>
            <p className="orders-subtitle">
              {orders.length} commande{orders.length > 1 ? "s" : ""}
            </p>
          </div>

          {orders.length === 0 ? (
            <div className="empty-orders">
              <div className="empty-orders-icon">📦</div>
              <h2>Vous n'avez aucune commande</h2>
              <p>Découvrez nos produits et passez votre première commande</p>
              <button className="shop-now-btn" onClick={() => { navigate("/") }}>
                Découvrir nos offres
              </button>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map((order) => (
                <div className="order-card" key={order.id}>
                  <div className="order-header">
                    <div className="order-header-item">
                      <span className="label">COMMANDE PASSÉE</span>
                      <p className="value">
                        {new Date(order.created_at).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                    </div>

                    <div className="order-header-item">
                      <span className="label">TOTAL</span>
                      <p className="value amount">
                        {Number(order.total_price).toLocaleString()} FCFA
                      </p>
                    </div>

                    <div className="order-header-item">
                      <span className="label">LIVRAISON</span>
                      <p className="value">
                        {Number(order.delivery_price).toLocaleString()} FCFA
                      </p>
                    </div>

                    <div className="order-header-item">
                      <span className="label">COMMANDE N°</span>
                      <p className="value order-number">{order.order_ID}</p>
                    </div>
                  </div>

                  <div className="order-body">
                    <div className="order-status-section">
                      <div className={`status-badge ${getStatusClass(order.status)}`}>
                        <span className="status-icon">
                          {getStatusIcon(order.status)}
                        </span>
                        <span className="status-text">
                          {order.status_display}
                        </span>
                      </div>
                    </div>

                    <div className="order-details-grid">
                      <div className="info-box shipping-box">
                        <div className="info-icon">📍</div>
                        <h4>Adresse de livraison</h4>
                        <div className="info-content">
                          <p className="full-name">
                            {order.shipping_address_detail?.full_name}
                          </p>
                          <p className="phone">
                            📞 {order.shipping_address_detail?.phone_number}
                          </p>
                          <p className="address">
                            {order.shipping_address_detail?.address}
                          </p>
                          <p className="city">{order.city_name}</p>
                        </div>
                      </div>

                      <div className="info-box payment-box">
                        <div className="info-icon">💳</div>
                        <h4>Paiement</h4>
                        <div className="info-content">
                          <div className={`payment-status ${order.is_paid ? "paid" : "pending"}`}>
                            <span className="payment-icon">
                              {order.is_paid ? "✓" : "⏰"}
                            </span>
                            <span>
                              {order.is_paid ? "Paiement effectué" : "Paiement en attente"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="order-actions">
                      <button className="action-btn secondary">
                        Voir les détails
                      </button>
                      {order.status !== "Livree" && order.status !== "Annulee" && (
                        <button className="action-btn primary">
                          Suivre ma commande
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}