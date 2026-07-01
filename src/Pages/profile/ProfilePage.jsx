
import React, { useState, useEffect } from "react";
import { useNavigate , useSearchParams} from "react-router-dom";
import {
  FaUser,
  FaBox,
  FaLock,
  FaMapMarkerAlt,
  FaCreditCard,
  FaHeadset,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaChevronRight,
} from "react-icons/fa";
import MyOrders from "../../Pages/MyOrders";
import PersonalInfo from "./components/PersonalInfo";
import ChangePassword from "./components/ChangePassword";
import Addresses from "./components/Addresses";
import PaymentHistory from "./components/PaymentHistory";
import Support from "./components/Support";
import "./ProfilePage.css";
import Top from "../../components/Header/Top";
import Middle from "../../components/Header/Middle";
import Footer from "../../components/Footer";   

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState("orders");
  const [user, setUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams()

  useEffect(() => {
    const tabParam = searchParams.get("tab");
    if (tabParam && menuItems.find(item => item.id === tabParam)) {
      setActiveTab(tabParam);
    }
  }, [searchParams]) //permet de detecter la tab lors des redirections

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user") || "null");
    if (!userData) {
      navigate("/login");
      return;
    }
    setUser(userData);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/login");
    window.location.reload();
  };

  const menuItems = [
    {
      id: "orders",
      label: "Mes commandes",
      icon: <FaBox />,
      component: <MyOrders />,
    },
    {
      id: "info",
      label: "Informations personnelles",
      icon: <FaUser />,
      component: <PersonalInfo user={user} setUser={setUser} />,
    },
    {
      id: "password",
      label: "Mot de passe",
      icon: <FaLock />,
      component: <ChangePassword />,
    },
    {
      id: "addresses",
      label: "Adresses de livraison",
      icon: <FaMapMarkerAlt />,
      component: <Addresses />,
    },
    {
      id: "payments",
      label: "Historique des paiements",
      icon: <FaCreditCard />,
      component: <PaymentHistory />,
    },
    {
      id: "support",
      label: "Contacter le support",
      icon: <FaHeadset />,
      component: <Support />,
    },
  ];

  if (!user) {
    return (
      <div className="profile-loading">
        <div className="spinner"></div>
        <p>Chargement...</p>
      </div>
    );
  }

  return (
    <>
    <Top />
    <Middle />
    
    <div className="profile-page">
      <p  onClick={ () => navigate(-1)} style={{width: "100px",marginTop:"15px",marginLeft:"15px",fontWeight:"bold",cursor:"pointer"}}>← Retour</p>
      {/* HEADER */}
      <div className="profile-header">
        <div className="container">
          <div className="profile-header-content">
            <div className="profile-avatar-section">
              <div className="profile-avatar">
                {user.first_name?.[0] || user.email[0].toUpperCase()}
              </div>
              <div className="profile-header-info">
                <h2>
                  Bonjour, {user.first_name || user.last_name || "Utilisateur"}
                </h2>
                <p>{user.email}</p>
              </div>
            </div>
            <button
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      <div className="container profile-container">
        <div className="profile-layout">
          {/* SIDEBAR */}
          <aside className={`profile-sidebar ${mobileMenuOpen ? "open" : ""}`}>
            <nav className="profile-nav">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  className={`profile-nav-item ${
                    activeTab === item.id ? "active" : ""
                  }`}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                    navigate(`/profil?tab=${item.id}`, { replace: true });
                  }}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-label">{item.label}</span>
                  <FaChevronRight className="nav-chevron" />
                </button>
              ))}
              <div className="profile-nav-divider"></div>
              <button className="profile-nav-item logout" onClick={handleLogout}>
                <span className="nav-icon">
                  <FaSignOutAlt />
                </span>
                <span className="nav-label">Déconnexion</span>
              </button>
            </nav>
          </aside>

          {/* OVERLAY MOBILE */}
          {mobileMenuOpen && (
            <div
              className="sidebar-overlay"
              onClick={() => setMobileMenuOpen(false)}
            ></div>
          )}

          {/* CONTENT */}
          <main className="profile-content">
            <div className="profile-content-card">
              {menuItems.find((item) => item.id === activeTab)?.component}
            </div>
          </main>
        </div>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default ProfilePage;
