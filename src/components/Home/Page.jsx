
import { useEffect, useState } from "react";
import CategorySection from "../CategorySection";
import { FaSpinner } from "react-icons/fa";
export default function Page() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    
    fetch(`${import.meta.env.VITE_API_URL}/api/categories/random-selection/`)
      .then((res) => res.json())
      .then((data) => {
        
        setCategories(data);
        setLoading(false); 
      })
      .catch((err) => {
            console.error(err);
            setLoading(false);
  });
           
  }, []);


  if (loading) {
    return (
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 20px",
        color: "#ff6b00",
      }}>
        <FaSpinner style={{
          fontSize: "40px",
          animation: "spin 0.8s linear infinite",
          marginBottom: "15px",
        }} />
        <p style={{ fontSize: "16px", color: "#666" }}>
          Chargement des produits...
        </p>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }
  
  return (
    <div className="container py-4">
      {categories.map((category) => (
        <CategorySection key={category.id} category={category} />
      ))}
    </div>
  );
}