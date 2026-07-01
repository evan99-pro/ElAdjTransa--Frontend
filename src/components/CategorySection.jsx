import ProductCard from "./ProductCard";
import "./CategorySection.css";

export default function CategorySection({ category }) {

  if (!category) return null;

  const products = category.products || [];
  
   if (products.length === 0) return null;

  return (
    <div className="mb-5 border bg-white">

      {/* TITRE CATÉGORIE */}
      <h3 className="mb-3  text-start text-white fw-bold ps-2 category-title" style={{backgroundColor : "rgba(11, 92, 71, 0.74)"}}>{category.label ||category.name}</h3>

     
      <div
        className="d-flex overflow-auto pb-2 gap-3"
        style={{ scrollBehavior: "smooth" }}
      >

        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}

      </div>

    </div>
  );
}
