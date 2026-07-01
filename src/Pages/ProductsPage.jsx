// Pages/ProductsPage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FaChevronLeft, FaChevronRight, FaSpinner, FaSearch, FaFilter } from "react-icons/fa";
import Header from "../components/Header/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import "./ProductsPage.css";

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
 // const [sortBy, setSortBy] = useState("default");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  const PAGE_SIZE = 12;

  // Lire la page depuis l'URL
  useEffect(() => {
    const pageParam = searchParams.get("page");
    if (pageParam) {
      setCurrentPage(parseInt(pageParam));
    }
  }, [searchParams]);

  // Charger les produits
  useEffect(() => {
    fetchProducts();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage /*, sortBy*/]);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);

    let url = `${import.meta.env.VITE_API_URL}/api/products/?page=${currentPage}&page_size=${PAGE_SIZE}`;
/*
    if (sortBy === "price_asc") url += "&ordering=final_price";
    else if (sortBy === "price_desc") url += "&ordering=-final_price";
    else if (sortBy === "name") url += "&ordering=name";
    else if (sortBy === "newest") url += "&ordering=-created_at";
*/
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Erreur chargement produits");
      const data = await res.json();

      setProducts(data.results || []);
      setTotalPages(Math.ceil((data.count || 0) / PAGE_SIZE));
      setTotalProducts(data.count || 0);
    } catch (err) {
      setError(err.message);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    setSearchParams({ page: page.toString() });
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);
    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <>
      <Header />
      <div className="products-page">
        {/* Bannière */}
        <div className="products-hero">
          <div className="container">
            <h1 className="products-hero-title">🛍️ Tous nos produits</h1>
            <p className="products-hero-subtitle">
              Découvrez notre catalogue complet d'outils et matériaux de qualité
            </p>
          </div>
        </div>

        <div className="container products-container">
          {/* Barre d'outils */}
          <div className="products-toolbar">
            <div className="toolbar-left">
              <span className="toolbar-count">
                <strong>Plus de {totalProducts}</strong> produit{totalProducts > 1 ? "s" : ""}
              </span>
            </div>
            <div className="toolbar-right">
              {/*
              <select
                className="sort-select"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="default"> Par défaut</option>
                <option value="price_asc"> Prix croissant</option>
                <option value="price_desc"> Prix décroissant</option>
                <option value="name"> Nom (A-Z)</option>
                <option value="newest"> Plus récents</option>
              </select>
              */}
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="products-loading">
              <FaSpinner className="loading-spinner" />
              <p>Chargement des produits...</p>
            </div>
          )}

          {/* Erreur */}
          {error && !loading && (
            <div className="products-error">
              <p> {error}</p>
              <button onClick={fetchProducts} className="retry-btn">
                Réessayer
              </button>
            </div>
          )}

          {/* Grille de produits */}
          {!loading && !error && (
            <>
              {products.length > 0 ? (
                <div className="products-grid">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="products-empty">
                  <FaSearch className="empty-icon" />
                  <h3>Aucun produit trouvé</h3>
                  <p>Essayez de modifier vos critères</p>
                  <button onClick={() => navigate("/")} className="back-home-btn">
                    Retour à l'accueil
                  </button>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <>
                  <div className="pagination-wrapper">
                    <button
                      className="page-btn prev"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      <FaChevronLeft /> Précédent
                    </button>
{/*
                    <div className="page-numbers">
                      {currentPage > 2 && (
                        <>
                          <button className="page-num" onClick={() => handlePageChange(1)}>1</button>
                          {currentPage > 3 && <span className="page-dots">...</span>}
                        </>
                      )}
                      
                      {getPageNumbers().map((page) => (
                        <button
                          key={page}
                          className={`page-num ${page === currentPage ? "active" : ""}`}
                          onClick={() => handlePageChange(page)}
                        >
                          {page}
                        </button>
                      ))}

                      {currentPage < totalPages - 1 && (
                        <>
                          {currentPage < totalPages - 2 && <span className="page-dots">...</span>}
                          <button className="page-num" onClick={() => handlePageChange(totalPages)}>
                            {totalPages}
                          </button>
                        </>
                      )}
                    </div>

                    
*/}                 
                  <div className="pagination-info">
                    Page {currentPage} sur {totalPages} • {totalProducts} produit{totalProducts > 1 ? "s" : ""}
                  </div>

                    <button
                      className="page-btn next"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      Suivant <FaChevronRight />
                    </button>
                  </div> 

                  
                </>
              )}
            </>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ProductsPage;