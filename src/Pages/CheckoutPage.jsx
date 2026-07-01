import { useEffect, useState } from "react";
import "./Checkout.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import Top from "../components/Header/Top";
import Middle from "../components/Header/Middle";
import { FaPlus, FaTimes, FaEdit, FaSpinner } from "react-icons/fa";
import apiFetch from "../utils/api";

export default function Checkout() {
  const [cart, setCart] = useState({});
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [cartTotal, setCartTotal] = useState(0);
  const [deliveryPrice, setDeliveryPrice] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cities, setCities] = useState([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [formSubmitting, setFormSubmitting] = useState(false);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: "",
    phone_number: "",
    city: "",
    address: "",
    comment: "",
  });

  //  Récupérer les villes (publique)
  const fetchCities = async () => {
    try {
      const res = await fetch(`https://eladjtransa-backend.onrender.com/api/cities/`);
      const data = await res.json();
      setCities(Array.isArray(data) ? data : data.results || []);
      return true;
    } catch (err) {
      console.error("Erreur villes:", err);
      return false;
    }
  };

  //  Récupérer le panier (authentifié)
  const fetchCart = async () => {
    try {
      const res = await apiFetch('/api/cart/');

      if (!res.ok) {
        if (res.status === 401) {
          localStorage.clear();
          navigate("/login");
          return false;
        }
        return false;
      }

      const data = await res.json();
      setCart(data || {});
      setCartTotal(data.total_cart_price || 0);
      return true;
    } catch (err) {
      console.error("Erreur panier:", err);
      return false;
    }
  };

  //  Récupérer les adresses (authentifié)
  const fetchAddresses = async () => {
    try {
      const res = await apiFetch('/api/shipping-addresses/');

      if (!res.ok) {
        return false;
      }

      const data = await res.json();
      const addressesList = Array.isArray(data) ? data : data.results || [];
      setAddresses(addressesList);
      setDeliveryPrice(0);
      return true;
    } catch (err) {
      console.error("Erreur adresses:", err);
      return false;
    }
  };

  //  Initialisation
  useEffect(() => {
    const init = async () => {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem("access");
      if (!token) {
        navigate("/login");
        return;
      }

      const [citiesOk, cartOk, addressesOk] = await Promise.all([
        fetchCities(),
        fetchCart(),
        fetchAddresses(),
      ]);

      if (!cartOk && !addressesOk) {
        setError("Impossible de charger vos données. Vérifiez votre connexion.");
      }

      setLoading(false);
    };

    init();
  }, []);

  const resetForm = () => {
    setFormData({ full_name: "", phone_number: "", city: "", address: "", comment: "" });
    setEditingAddress(null);
    setShowAddressForm(false);
  };

  const handleEditAddress = (addr) => {
    setFormData({
      full_name: addr.full_name || "",
      phone_number: addr.phone_number || "",
      city: addr.city || "",
      address: addr.address || "",
      comment: addr.comment || "",
    });
    setEditingAddress(addr);
    setShowAddressForm(true);
  };

  //  Sauvegarder adresse (authentifié)
  const handleSaveAddress = async (e) => {
    e.preventDefault();
    setFormSubmitting(true);

    try {
      const url = editingAddress
        ? `/api/shipping-addresses/${editingAddress.id}/`
        : '/api/shipping-addresses/';
      const method = editingAddress ? "PATCH" : "POST";

      const payload = {
        full_name: formData.full_name,
        phone_number: formData.phone_number,
        city: parseInt(formData.city),
        address: formData.address,
        comment: formData.comment,
      };

      const res = await apiFetch(url, {
        method,
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        await fetchAddresses();
        resetForm();
        alert(editingAddress ? "Adresse modifiée !" : "Adresse ajoutée !");
      } else {
        const data = await res.json();
        console.error("Erreur sauvegarde:", data);
        alert("Erreur lors de l'enregistrement");
      }
    } catch (err) {
      console.error(err);
      alert("Erreur serveur");
    } finally {
      setFormSubmitting(false);
    }
  };

  //  Supprimer adresse (authentifié)
  const handleDeleteAddress = async (id) => {
    if (!window.confirm("Supprimer cette adresse ?")) return;

    try {
      const res = await apiFetch(`/api/shipping-addresses/${id}/`, {
        method: "DELETE",
      });

      if (res.ok || res.status === 204) {
        await fetchAddresses();
        if (selectedAddress?.id === id) {
          setSelectedAddress(null);
          setDeliveryPrice(0);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddressChange = (e) => {
    const value = e.target.value;

    if (value === "") {
      setSelectedAddress(null);
      setDeliveryPrice(0);
      return;
    }

    const address = addresses.find((a) => a.id === parseInt(value));
    setSelectedAddress(address);

    let price = 0;
    if (address?.city?.delivery_price) {
      price = address.city.delivery_price;
    } else if (address?.delivery_price) {
      price = address.delivery_price;
    } else if (address?.city_price) {
      price = address.city_price;
    }

    setDeliveryPrice(price);
  };

  const total = Number(cartTotal) + Number(deliveryPrice);

  //  Créer commande (authentifié)
  const handleOrder = async () => {
    if (!selectedAddress) {
      alert("Veuillez sélectionner une adresse de livraison");
      return;
    }

    try {
      const res = await apiFetch('/api/orders/', {
        method: "POST",
        body: JSON.stringify({
          shipping_address_id: selectedAddress?.id,
          notes: "",
        }),
      });

      const data = await res.json();
      if (res.ok) {
        alert("Commande créée !");
        navigate("/profil?tab=orders");
      } else {
        
        alert("Erreur lors de la création de la commande");
      }
    } catch (err) {
      
      alert("Erreur serveur");
    }
  };

  if (loading) {
    return (
      <div className="amazon-loader">
        <FaSpinner className="loader-spinner" />
        <p>Chargement de votre commande...</p>
      </div>
    );
  }

  if (error && !cart.items) {
    return (
      <div className="amazon-loader">
        <p style={{ color: "red" }}>❌ {error}</p>
        <button
          onClick={() => window.location.reload()}
          style={{
            padding: "10px 20px", background: "#ff6b00", color: "white",
            border: "none", borderRadius: "8px", cursor: "pointer", marginTop: "15px"
          }}
        >
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div className="amazon-checkout">
      <header>
        <Top />
        <Middle />
      </header>

      <div className="checkout-container">
        <div className="two-columns">
         
          <div className="cart-section">
            <div className="cart-header">
              <h1>1. Panier</h1>
            </div>

            {cart.items && cart.items.length > 0 ? (
              <div className="cart-items">
                {cart.items.map((item, idx) => (
                  <div key={idx} className="cart-item">
                    <div className="item-image">
                      <img
                        src={item.product?.image || "/placeholder.png"}
                        alt={item.product?.name || "Produit"}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>
                    <div className="item-details">
                      <div className="item-title text-black">
                        {item.product?.name || item.name || "Produit"}
                      </div>
                      <div className="item-price">
                        {item.product?.final_price?.toLocaleString()} FCFA
                      </div>
                      <div className="item-quantity">
                        Quantité: {item.quantity || 1}
                      </div>
                    </div>
                    <div className="item-subtotal">
                      {(Number(item.product?.final_price * (item.quantity || 1)))?.toLocaleString()} FCFA
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-cart">
                <p>🛒 Votre panier est vide</p>
                <button
                  onClick={() => navigate("/products")}
                  style={{
                    padding: "10px 25px", background: "#ff6b00", color: "white",
                    border: "none", borderRadius: "8px", cursor: "pointer", marginTop: "10px",
                  }}
                >
                  Voir les produits
                </button>
              </div>
            )}
          </div>

          
          <div className="order-section">
            
            <div className="address-card">
              <div className="card-header">
                <h2>2. Adresse de livraison</h2>
                <div style={{ display: "flex", gap: "10px" }}>
                  <p onClick={() => { resetForm(); setShowAddressForm(true); }} className="edit-link cursor-pointer">
                    <FaPlus /> Nouvelle
                  </p>
                  <p onClick={() => navigate("/profil?tab=addresses")} className="edit-link cursor-pointer">
                    <FaEdit /> Gérer
                  </p>
                </div>
              </div>

              
              {showAddressForm && (
                <form onSubmit={handleSaveAddress} style={{ marginTop: "15px" }}>
                  <h4>{editingAddress ? "✏️ Modifier" : "➕ Nouvelle adresse"}</h4>

                  <div className="form-group">
                    <label>Nom complet *</label>
                    <input type="text" className="form-control" value={formData.full_name}
                      onChange={(e) => setFormData({ ...formData, full_name: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label>Téléphone *</label>
                    <input type="tel" className="form-control" value={formData.phone_number}
                      onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label>Ville *</label>
                    <select className="form-control" value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })} required>
                      <option value="">Sélectionnez une ville</option>
                      {cities.map(city => (
                        <option key={city.id} value={city.id}>
                          {city.name} - {city.delivery_price?.toLocaleString()} FCFA
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Adresse *</label>
                    <textarea className="form-control" rows="3" value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label>Commentaire</label>
                    <textarea className="form-control" rows="2" value={formData.comment}
                      onChange={(e) => setFormData({ ...formData, comment: e.target.value })} />
                  </div>

                  <div style={{ display: "flex", gap: "10px" }}>
                    <button type="submit" className="btn-add-address" disabled={formSubmitting}>
                      {formSubmitting ? "Enregistrement..." : editingAddress ? "Modifier" : "Ajouter"}
                    </button>
                    <button type="button" onClick={resetForm}
                      style={{ background: "#f0f0f0", border: "none", padding: "12px 20px", borderRadius: "8px", cursor: "pointer" }}>
                      Annuler
                    </button>
                  </div>
                </form>
              )}

              
              {!showAddressForm && addresses.length > 0 && (
                <>
                  <select className="address-select" onChange={handleAddressChange} value={selectedAddress?.id || ""}>
                    <option value="">-- Sélectionnez une adresse --</option>
                    {addresses.map(addr => (
                      <option key={addr.id} value={addr.id}>
                        {addr.full_name} - {addr.city_name || addr.city?.name}
                      </option>
                    ))}
                  </select>

                  {selectedAddress && (
                    <div className="address-details">
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                        <div>
                          <p className="address-name">{selectedAddress.full_name}</p>
                          <p className="address-phone">{selectedAddress.phone_number}</p>
                          <p className="address-full">
                            {selectedAddress.address}<br />
                            {selectedAddress.city_name || selectedAddress.city?.name}
                          </p>
                        </div>
                        <div style={{ display: "flex", gap: "8px" }}>
                          <button onClick={() => handleEditAddress(selectedAddress)}
                            style={{ background: "none", border: "1px solid #ddd", borderRadius: "6px", padding: "6px 10px", cursor: "pointer" }}>
                            <FaEdit />
                          </button>
                          <button onClick={() => handleDeleteAddress(selectedAddress.id)}
                            style={{ background: "none", border: "1px solid #ddd", borderRadius: "6px", padding: "6px 10px", cursor: "pointer", color: "#e74c3c" }}>
                            <FaTimes />
                          </button>
                        </div>
                      </div>
                      <p className="delivery-cost">🚚 Livraison: {deliveryPrice?.toLocaleString()} FCFA</p>
                    </div>
                  )}
                </>
              )}

              {!showAddressForm && addresses.length === 0 && (
                <div style={{ textAlign: "center", padding: "20px" }}>
                  <p>⚠️ Aucune adresse enregistrée</p>
                  <button onClick={() => setShowAddressForm(true)} className="btn-add-address">
                    + Ajouter une adresse
                  </button>
                </div>
              )}
            </div>

           
            <div className="summary-card">
              <div className="card-header">
                <h2>Récapitulatif</h2>
              </div>
              <div className="summary-row">
                <span>Sous-total ({cart.items?.length || 0} articles)</span>
                <span>{cartTotal?.toLocaleString()} FCFA</span>
              </div>
              <div className="summary-row">
                <span>Livraison</span>
                <span>{selectedAddress ? `${deliveryPrice?.toLocaleString()} FCFA` : "À sélectionner"}</span>
              </div>
              <div className="summary-divider"></div>
              <div className="summary-total">
                <span>Total TTC</span>
                <span className="total-price">
                  {selectedAddress ? `${total?.toLocaleString()} FCFA` : "---"}
                </span>
              </div>
              <button
                className={`btn-order ${!selectedAddress ? "btn-disabled" : ""}`}
                onClick={handleOrder}
                disabled={!selectedAddress}
              >
                Passer la commande
              </button>
              <div className="payment-secure">
                <span>🔒 Paiement 100% sécurisé</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}