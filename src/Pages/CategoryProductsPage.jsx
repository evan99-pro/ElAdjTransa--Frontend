import { useEffect, useState } from "react";
import ProductGrid from "../components/Products/ProductGrid";
import Pagination from "../components/Products/Pagination";

export default function CategoryProductsPage() {
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [next, setNext] = useState(null);
  const [prev, setPrev] = useState(null);
    
 {/*JE NE PENSE PAS L'UTILISER !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!*/}
 
 const API = `${import.meta.env.VITE_API_URL}/api`;
  const MEDIA = `${import.meta.env.VITE_API_URL}`;

  // categories
  useEffect(() => {
    fetch(API + "/categories/")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  const fetchProducts = (categoryId, pageNumber) => {
    fetch(`${API}/categories/${categoryId}/products/?page=${pageNumber}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.results);
        setNext(data.next);
        setPrev(data.previous);
        setPage(pageNumber);
      });
  };

  const handleCategoryClick = (cat) => {
    setCategory(cat);
    fetchProducts(cat.id, 1);
  };

  return (
    <div className="container py-4">

      {/* CATEGORIES */}
      <div className="d-flex gap-2 flex-wrap mb-4">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryClick(cat)}
            className={`btn btn-sm ${
              category?.id === cat.id
                ? "btn-primary"
                : "btn-outline-primary"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* TITLE */}
      {category && <h2 className="mb-3">{category.name}</h2>}

      {/* GRID */}
      <ProductGrid products={products} API={API} />

      {/* PAGINATION */}
      {category && (
        <Pagination
          page={page}
          next={next}
          prev={prev}
          onNext={() => fetchProducts(category.id, page + 1)}
          onPrev={() => fetchProducts(category.id, page - 1)}
        />
      )}

    </div>
  );
}
