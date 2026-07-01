import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FaFire, FaTag, FaArrowLeft, FaChevronLeft, FaChevronRight, FaSpinner } from "react-icons/fa";
import Header from "../components/Header/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import "./PromotionsPage.css";

const PromotionsPage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [promoProducts, setPromoProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Pagination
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
    fetchPromoProducts(currentPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const fetchPromoProducts = async (page) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/products/?is_promo=true&page=${page}&page_size=${PAGE_SIZE}`
      );
      if (!res.ok) throw new Error("Erreur chargement");
      const data = await res.json();
      setPromoProducts(data.results || []);
      setTotalPages(Math.ceil((data.count || 0) / PAGE_SIZE));
      setTotalProducts(data.count || 0);
    } catch (err) {
      setError(err.message);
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
      <div className="promotions-page">
        {/* Bannière */}
        <div className="promo-hero">
          <div className="container">
            <div className="promo-hero-content">
              <div className="promo-hero-badge">
                <FaFire className="pulse-icon" />
                <span>OFFRES SPÉCIALES</span>
              </div>
              <h1 className="promo-hero-title">
                <span className="text-gradient">Promotions</span>
              </h1>
              <p className="promo-hero-subtitle">
                Jusqu'à <strong>-50%</strong> sur une sélection de produits
              </p>
            </div>
          </div>
        </div>

        {/* Produits en promo */}
        <div className="container promo-products-container">
          {loading ? (
            <div className="promo-loading">
              <FaSpinner className="loading-spinner" />
              <p>Chargement des promotions...</p>
            </div>
          ) : error ? (
            <div className="promo-error">
              <p> {error}</p>
              <button onClick={() => fetchPromoProducts(currentPage)} className="btn-retry">
                Réessayer
              </button>
            </div>
          ) : promoProducts.length > 0 ? (
            <>
              <div className="promo-header-info">
                <span className="promo-count-badge">
                  <FaTag /> {totalProducts} produit{totalProducts > 1 ? 's' : ''} en promo
                </span>
              </div>

              <div className="promo-grid">
                {promoProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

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
                    <button
                      className="page-btn next"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      Suivant <FaChevronRight />
                    </button>
                  </div>

                  <div className="pagination-info">
                    Page {currentPage} sur {totalPages}
                  </div>
                </>
              )}
            </>
          ) : (
            <div className="promo-empty">
              <FaTag className="empty-icon" />
              <h3>Aucune promotion pour le moment</h3>
              <p>Revenez bientôt découvrir nos offres !</p>
              <button onClick={() => navigate("/products")} className="btn-all-products">
                <FaArrowLeft /> Voir tous les produits
              </button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default PromotionsPage;
