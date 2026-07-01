import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import SearchProductItem from "../components/SearchProductItem";
import Header from "../components/Header/Header";
import DeliverySection from "../components/Home/DeliverySection";
import Footer from "../components/Footer";
export default function CategoryPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [products, setProducts] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const PAGE_SIZE = 12; // corresponds à la PAGE_SIZE de Django

  useEffect(() => {
    setLoading(true);
    setError(null);

    
    fetch(`${import.meta.env.VITE_API_URL}/api/products/?category=${id}&page=${currentPage}`)
      .then((res) => {
        if (!res.ok) throw new Error("Erreur lors du chargement des produits.");
        return res.json();
      })
      .then((data) => {
        
        setProducts(data.results || []);
        // Calcul du nombre total de pages
        setTotalPages(Math.ceil(data.count / PAGE_SIZE));
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });

    // 2. On récupère rapidement le nom de la catégorie pour le titre
    fetch(`${import.meta.env.VITE_API_URL}/api/categories/${id}/`)
      .then(res => res.json())
      .then(catData => setCategoryName(catData.name))
      .catch(() => setCategoryName("Catégorie"));

  }, [id, currentPage]); // Se recharge si l'ID change OU si on change de page

  // Reset de la page à 1 si l'utilisateur clique sur une autre catégorie dans la navbar
  useEffect(() => {
    setCurrentPage(1);
  }, [id]);

  if (loading) {
    return (
      <div className="container text-center my-5 py-5">
        <div className="spinner-border text-warning" role="status"></div>
      </div>
    );
  }

  return (
    <>
    <Header />
    <div className="container my-4" style={{ minHeight: "60vh" }}>
      <h2 className="fw-bold mb-4 border-bottom pb-2">
        Catégorie : <span style={{ color: "#ff6b00" }}>{categoryName}</span>
      </h2>

      <div className="d-flex flex-column gap-3">
        {products.length > 0 ? (
          products.map((product) => (
            <SearchProductItem key={product.id} product={product} />
          ))
        ) : (
          <p className="text-muted text-center py-5">Aucun produit dans cette catégorie.</p>
        )}
      </div>

      
      {totalPages > 1 && (
        <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
          <button 
            className="btn btn-outline-warning"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
          >
            Précédent
          </button>
          
          <span className="fw-bold">
            Page {currentPage} sur {totalPages}
          </span>

          <button 
            className="btn btn-outline-warning"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => prev + 1)}
          >
            Suivant
          </button>
        </div>
      )}
    </div>
    <DeliverySection />
    <Footer />
    </>
  );
}