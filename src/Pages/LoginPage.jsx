import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import './LoginPage.css'
import Top from "../components/Header/Top";
import Middle from "../components/Header/Middle"; 
import Footer from "../components/Footer"; 
import { FaSpinner } from "react-icons/fa"; 
export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error , setError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false); 

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    const success = await login(email, password);

    if (success) {
      navigate("/");
    } else {
      setError("Email ou mot de passe incorrect");
       setTimeout(() => {
      setError("");
    }, 5000);
    }

    setLoading(false);
  };

  return (
    
    <>
      <Top />
      <Middle /> 
    <p onClick={() => navigate(-1)} style={{width : "100px", marginTop : "10px", marginLeft : "10px", color : "black", cursor : "pointer"} } >
                ← Retour 
    </p>
    <div className="d-flex w-100 vh-100 justify-content-center flex-column align-items-center bg-light">
      {error && <p className="fw-bold text-danger">{error}</p>}
<div className="conteneur-form">
  
    <div className="heading">Connexion</div>
    <form  className="form" onSubmit={handleLogin}>
      <input required="True" className="input" type="email" name="email" id="email" placeholder="E-mail" onChange={(e) => setEmail(e.target.value)}/>
      <input required="True" className="input" type="password" name="password" id="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)}/>
      <span className="forgot-password cursor-pointer" onClick={() => navigate('/forgot-password')}>Mot de passe oublié ?</span>
      {/* Bouton avec loader */}
            <button className="login-button" type="submit" disabled={loading}>
              {loading ? (
                <>
                  <FaSpinner className="spin-icon" /> Connexion...
                </>
              ) : (
                "Se connecter"
              )}
            </button>
      
    </form>
    <div className="social-account-container ">
        <span className="title" onClick={() => {navigate('/register')}}>Pas de compte? inscrivez vous</span>
        
      </div>
      <span className="agreement"><a href="#">En vous inscrivant, vous acceptez nos Conditions d'utilisation, notre Politique de données et notre Politique de cookies.</a></span>
  </div> 
    
  </div>
  <Footer />
    </>
  );
}
