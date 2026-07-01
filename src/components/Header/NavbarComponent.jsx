import React, { useState, useRef, useEffect } from "react";
import {
  FaSearch,
  FaShoppingCart,
  FaUser,
  FaBars,
  FaTimes,
  FaChevronCircleRight,
  FaShieldAlt,
  FaBox,
  FaStar,
  FaCheck,
  FaShopify,
} from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import CartDrawer from "../CartDrawer";
import "./NavbarComponent.css";

const NavbarComponent = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const [open, setOpen] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [ouverture, setOuverture] = useState(false);
  const searchRef = useRef(null);
  const categoriesRef = useRef(null);
  const profileRef = useRef(null);

  const navigate = useNavigate();
  const { count } = useCart();
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch (e) {
    user = null;
  }

  const checkUser = () => {
    if (!user) {
      navigate("/login");
    }
  };
  // CLICK OUTSIDE GLOBAL
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSuggestions([]);
      }

      if (
        categoriesRef.current &&
        !categoriesRef.current.contains(event.target)
      ) {
        setShowCategories(false);
      }

      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setOuverture(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  //  FETCH CATEGORIES
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/categories/`)
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error(err));
  }, []);

  // SUGGESTIONS (debounce)
  useEffect(() => {
    if (searchTerm.length < 2) {
      setSuggestions([]);
      return;
    }

    const timeout = setTimeout(() => {
      fetch(`${import.meta.env.VITE_API_URL}/api/products/suggestions/?q=${searchTerm}`)
        .then((res) => res.json())
        .then((data) => setSuggestions(data));
    }, 300);

    return () => clearTimeout(timeout);
  }, [searchTerm]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    navigate(`/search?q=${searchTerm}`);
    setSuggestions([]);
  };


  return (
    <>
      <nav className="navbar navbar-expand-lg bg-white shadow-sm py-2">
        <div className="container-fluid">
         
          <a
            className="navbar-brand fw-bold fs-3"
            href="/"
            style={{ color: "#ff6b00" }}
          >
            <FaShopify /> ElAdj Transa
          </a>

          
          <div
            className="d-none d-md-block mx-auto position-relative"
            style={{ maxWidth: "800px", width: "100%" }}
            ref={searchRef}
          >
            <form onSubmit={handleSearch}>
              <div className="input-group">
                <input
                  type="search"
                  className="form-control border-round"
                  placeholder="Je recherche un outil..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button className="btn btn-warning border-round" type="submit">
                  <FaSearch />
                </button>
              </div>
            </form>

            {/* SUGGESTIONS */}
            <div
              className={`suggestions-box ${suggestions.length ? "active" : ""}`}
            >
              {suggestions.map((item) => (
                <div
                  key={item.id}
                  className="suggestion-item"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    e.stopPropagation();

                    navigate(`/search?q=${encodeURIComponent(item.name)}`);
                    setSearchTerm("");
                    setSuggestions([]);
                  }}
                >
                  <img src={item.image} alt="" />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* MENU */}
          <div
            className={`collapse navbar-collapse ${mobileMenuOpen ? "show" : ""}`}
          >
            <ul className="navbar-nav me-auto">
              <li className="nav-item dropdown" ref={categoriesRef}>
                <button
                  className="nav-link dropdown-toggle"
                  onClick={() => setShowCategories(!showCategories)}
                >
                  Catégories
                </button>

                {showCategories && (
                  <ul
                    className="dropdown-menu show "
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "5px",
                      minWidth: "350px",
                      padding: "10px",
                      borderRadius: "25px",
                    }}
                  >
                    {categories.map((cat) => (
                      <li key={cat.id}>
                        <button
                          className="dropdown-item"
                          onClick={() => {
                            setShowCategories(false); // Ferme le dropdown
                            setMobileMenuOpen(false); // Ferme le menu mobile
                            navigate(`/category/${cat.id}`); // Redirige vers la page de la catégorie
                          }}
                        >
                          <FaChevronCircleRight
                            style={{
                              marginRight: "8px",
                              color: "#ff6b00",
                              fontSize: "14px",
                            }}
                          />
                          {cat.name}
                        </button>
                      </li>
                    ))}
                    {categories.length === 0 && (
                      <li>
                        <span className="dropdown-item text-muted small">
                          Aucune catégorie disponible
                        </span>
                      </li>
                    )}
                  </ul>
                )}
              </li>

              <li className="nav-item">
                <span className="nav-link text-danger text-start">Promos</span>
              </li>
            </ul>
          </div>

          {/* partie droite */}
          <div className="d-flex align-items-center  justify-content-end gap-2 w-100">
            {/* Panier */}
            <button
              className="btn position-relative cart-btn-nav"
              onClick={() => setOpen(true)}
            >
              <FaShoppingCart />
              {count > 0 && (
                <span className="badge bg-danger position-absolute top-0 start-100 translate-middle cart-badge-nav">
                  {count}
                </span>
              )}
            </button>

            {/* COMPTE */}
            <div className="profile-wrapper-nav" ref={profileRef}>
              {user ? (
                <>
                  <button
                    className="btn profile-btn-nav"
                    onClick={() => setOuverture(!ouverture)}
                  >
                    <div className="profile-avatar-nav">
                      {user.first_name?.[0] ||
                        user.email?.[0]?.toUpperCase() ||
                        "U"}
                    </div>
                    <div className="profile-info-nav d-none d-md-flex">
                      <span className="profile-greeting-nav">Bonjour,</span>
                      <span className="profile-name-nav">
                        {user.first_name || user.last_name || "Utilisateur"}
                      </span>
                    </div>
                    <svg
                      className={`profile-chevron-nav ${ouverture ? "rotated" : ""}`}
                      width="10"
                      height="6"
                      viewBox="0 0 10 6"
                    >
                      <path
                        d="M1 1L5 5L9 1"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        fill="none"
                      />
                    </svg>
                  </button>

                  {ouverture && (
                    <div className="profile-dropdown-nav">
                      <div className="profile-dropdown-header-nav">
                        <div className="profile-avatar-large-nav">
                          {user.first_name?.[0] || "U"}
                        </div>
                        <div>
                          <div className="profile-fullname-nav">
                            {user.first_name} {user.last_name}
                          </div>
                          <div className="profile-email-nav">{user.email}</div>
                        </div>
                      </div>
                      <div className="profile-dropdown-divider-nav"></div>
                      <button
                        className="profile-dropdown-item-nav"
                        onClick={() => {
                          navigate("/profil");
                          setOuverture(false);
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                        Mon profil
                      </button>
                      <button
                        className="profile-dropdown-item-nav"
                        onClick={() => {
                          navigate("/profil?tab=orders");
                          setOuverture(false);
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <polyline points="14 2 14 8 20 8" />
                          <line x1="16" y1="13" x2="8" y2="13" />
                          <line x1="16" y1="17" x2="8" y2="17" />
                        </svg>
                        Mes commandes
                      </button>
                      <button
                        className="profile-dropdown-item-nav"
                        onClick={() => {
                          navigate("/profil?tab=addresses");
                          setOuverture(false);
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        Mes adresses
                      </button>
                      <div className="profile-dropdown-divider-nav"></div>
                      <button
                        className="profile-dropdown-item-nav logout-btn-nav"
                        onClick={() => {
                          localStorage.removeItem("user");
                          localStorage.removeItem("access");
                          localStorage.removeItem("refresh");
                          window.location.href = "/";
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                          <polyline points="16 17 21 12 16 7" />
                          <line x1="21" y1="12" x2="9" y2="12" />
                        </svg>
                        Déconnexion
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <button className="btn login-btn-nav" onClick={checkUser}>
                  <FaUser />
                  <span className="d-none d-md-inline">Connexion</span>
                </button>
              )}
            </div>

            {/* bouton burger pour les mobiles*/}
            <button
              className="navbar-toggler"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </nav>

      {/*  barr de recherche mobile */}
      <div className="d-md-none p-2 position-relative bg-white" ref={searchRef}>
        <form onSubmit={handleSearch}>
          <div className="input-group  ">
            <input
              className="form-control border-round"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="btn btn-warning border-profil border-round">
              <FaSearch />
            </button>
          </div>
        </form>

        <div
          className={`suggestions-box ${suggestions.length ? "active" : ""}`}
        >
          {suggestions.map((item) => (
            <div
              key={item.id}
              className="suggestion-item"
              onClick={() => {
                navigate(`/search?q=${item.name}`);
              }}
            >
              {item.name}
            </div>
          ))}
        </div>
      </div>
      {/* Barre de confiance */}
      <div className="bg-light py-2 border-bottom ">
        <div className="container">
          <div className="row text-center small">
            <div className="col-md-3 d-none d-md-block">
              <FaCheck color="#ff6b00" /> Livraison offerte dès 50000f
            </div>
            <div className="col-md-3 d-none d-md-block">
              <FaShieldAlt color="#ff6b00" /> Paiement sécurisé
            </div>
            <div className="col-md-3 d-none d-md-block">
              <FaBox color="#ff6b00" /> Retour gratuit 30 jours
            </div>
            <div className="col-md-3 d-none d-md-block">
              <FaStar color="#ff6b00" /> Service client 7j/7
            </div>
            <div className="d-sm-none py-1"></div>
          </div>
        </div>
      </div>
      {/* CART */}
      <CartDrawer open={open} onClose={() => setOpen(false)} />

      {/* CSS */}
      <style>{`
        .suggestions-box {
          position: absolute;
          top: 100%;
          left: 0;
          width: 100%;
          background: white;
          border-radius: 10px;
          border: 1px solid #eee;
          z-index: 3000;

          opacity: 0;
          visibility: hidden;
          transform: translateY(-10px);
          transition: all 0.5s ease;
        }

        .suggestions-box.active {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .suggestion-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px;
          cursor: pointer;
        }

        .suggestion-item:hover {
          background: #f5f5f5;
        }

        .suggestion-item img {
          width: 40px;
          height: 40px;
          object-fit: cover;
        }

        .border-round{
          border-radius : 25px;
        }
        
        .border-profil {
        border-raduis : 50%;
        }
        
      `}</style>
    </>
  );
};

export default NavbarComponent;
