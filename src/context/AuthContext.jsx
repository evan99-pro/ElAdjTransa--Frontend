import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import apiFetch from "../utils/api"; 

const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [access, setAccess] = useState(null);
  
  const navigate = useNavigate();
  const [error, setError] = useState();
  
  // Charger depuis localStorage au démarrage
  useEffect(() => {
  const storedUser = localStorage.getItem("user");
  const storedAccess = localStorage.getItem("access");
  if (storedUser && storedAccess) {
    try {
      setUser(JSON.parse(storedUser));
    } catch (e) {
      console.log("Invalid storedUser, resetting...");
      localStorage.removeItem("user");
      setUser(null);
    }

    setAccess(storedAccess);
  }
}, []);


  //  LOGIN
  const login = async (email, password) => {
  try {
    const res = await fetch(`https://eladjtransa-backend.onrender.com/api/auth/login/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

     if (!res.ok) {
      
      if (data.errors.otp_required) {
        navigate(`/verify-otp?email=${data.errors.email}`);
        return;
      }

      setError(data.errors.error[0] || "Erreur");
      return;
    }


    if (data.success) {
      //  stocker les infos
      setUser(data.user);
      setAccess(data.access);

      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("access", data.access);
      localStorage.setItem("refresh", data.refresh);
     

      //  MERGE PANIER 

      try {
         await apiFetch("/api/cart/merge/", {
        method: "POST",
        
      });
    }catch (err) {
      console.error("Erreur merge:", err);
    }

     

      return true;
    } else {
      console.error(data.errors);
      
      return false;
    }
  } catch (err) {
    console.error("Erreur login:", err);
    
    return false;
  }
};

  //  LOGOUT
  const logout = () => {
    setUser(null);
    setAccess(null);

    localStorage.removeItem("user");
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    window.dispatchEvent(new Event("logout"));
  };

  return (
    <AuthContext.Provider value={{ user, access, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// hook
export const useAuth = () => useContext(AuthContext);
