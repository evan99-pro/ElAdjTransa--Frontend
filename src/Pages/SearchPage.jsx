import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import SearchProductItem from "../components/SearchProductItem";
import Header from "../components/Header/Header";
import DeliverySection from "../components/Home/DeliverySection"
import Footer from "../components/Footer";
export default function SearchPage() {
  const [products, setProducts] = useState([]);
  const [nextPage, setNextPage] = useState(null);
  const [totalCount, setTotalCount] = useState(0);

  const location = useLocation();
  const query = new URLSearchParams(location.search).get("q");

  //  RECHERCHE INITIALE
  useEffect(() => {
    if (!query) return;

    fetch(`${import.meta.env.VITE_API_URL}/api/products/?search=${query}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.results); 
        setNextPage(data.next); 
        setTotalCount(data.count); 
      })
      .catch((err) => console.error("Erreur fetch:", err)); 
  }, [query]);

  //  CHARGER PLUS
  const loadMore = () => {
    if (!nextPage) return;

    fetch(nextPage)
      .then((res) => res.json())
      .then((data) => {
        setProducts((prev) => [...prev, ...data.results]);
        setNextPage(data.next);
      });
  };

  return (
    <>
      <Header />
      <div >
        <div className="row">
          <div className="col-lg-6 offset-lg-3 col-md-8 offset-md-2">
            
            
            <h4>Résultats pour : "{query}"</h4>
            <p className="text-muted">{totalCount} résultat(s) trouvé(s)</p>

            {totalCount === 0 ? (
              <div className="text-center py-5">
                <h5>Aucun résultat trouvé </h5>
              </div>
            ) : (
              <>
                <div className="search-list">
                  {products.map((p) => (
                    <SearchProductItem key={p.id} product={p} />
                  ))}
                </div>

                {nextPage && (
                  <div className="text-center mt-3 mb-5">
                    <button className="btn btn-primary" onClick={loadMore}>
                      Charger plus
                    </button>
                  </div>
                )}
              </>
            )} 
            
          </div>
        </div>
      </div>
      <DeliverySection/>
      <Footer/>
      
    </>
  );
}