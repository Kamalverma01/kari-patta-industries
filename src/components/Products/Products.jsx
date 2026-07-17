import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import SectionHeader from "../UI/Section/SectionHeader/SectionHeader";
import ProductListingCard from "./ProductListingCard";
import ProductGrid from "./ProductGrid";
import { catalogProducts, filterOptions, sortCatalogProducts } from "./productCatalog";

const Products = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = filterOptions.categories;

  const visibleProducts = useMemo(() => {
    const categoryProducts =
      activeCategory === "All"
        ? catalogProducts
        : catalogProducts.filter((product) => product.category === activeCategory);

    return sortCatalogProducts(categoryProducts, "featured").slice(0, 8);
  }, [activeCategory]);

  return (
    <section className="overflow-hidden bg-[#f8fbf6] py-8">
      <div className="mx-auto w-full max-w-[1700px] px-6 lg:px-12">
        <SectionHeader
          badge="Our Products"
          title="Premium Curry Leaf Products"
          description="Browse our featured products by category. Use the quick filters and explore more from the complete catalog."
          align="left"
        />

        <div className="rounded-[30px] border border-green-100 bg-white p-5 shadow-[0_20px_60px_rgba(22,163,74,0.06)] md:p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="text-xl font-bold text-gray-900">Featured Products</h3>
            <button
              type="button"
              onClick={() => navigate("/products")}
              className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-4 py-2 text-sm font-semibold text-green-700 transition hover:bg-green-50"
            >
              View All <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2 border-b border-green-50 pb-4 md:gap-3">
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    isActive
                      ? "bg-green-700 text-white shadow-lg shadow-green-100"
                      : "border border-green-200 bg-white text-green-700 hover:border-green-300 hover:bg-green-50"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <ProductGrid
            className="mt-5"
            products={visibleProducts}
            renderItem={(product) => <ProductListingCard key={`${activeCategory}-${product.id}`} product={product} />}
          />

          {visibleProducts.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-green-200 bg-green-50/70 p-8 text-center text-sm text-gray-600">
              No products are available in this category right now.
            </div>
          ) : null}

          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => navigate("/products")}
              className="inline-flex items-center gap-2 rounded-full bg-green-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
            >
              View More <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
