import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import products from "./productsData";
import ProductCard from "./ProductCard";
import ProductFilter from "./ProductFilter";
import ProductModal from "./ProductModal";
import SectionHeader from "../UI/Section/SectionHeader/SectionHeader";

const Products = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All") {
      return products;
    }

    return products.filter(
      (product) => product.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <section className="bg-[#F8FBF6] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          badge="Our Products"
          title="Premium Curry Leaf Products"
          description="We manufacture and export premium quality curry leaf products using modern processing technology while maintaining freshness, aroma and international quality standards."
        />

        <ProductFilter
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3"
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={() =>
                  setSelectedProduct(product)
                }
              />
            ))}
          </motion.div>
        </AnimatePresence>

        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      </div>
    </section>
  );
};

export default Products;