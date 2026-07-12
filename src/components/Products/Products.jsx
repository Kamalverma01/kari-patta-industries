import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import products from "./productsData";
import ProductCard from "./ProductCard";
import ProductFilter from "./ProductFilter";
import ProductModal from "./ProductModal";
import SectionHeader from "../UI/Section/SectionHeader/SectionHeader";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Products = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All") return products;

    return products.filter((product) => product.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="bg-[#F8FBF6] py-8 overflow-hidden">
      <div className="mx-auto w-full max-w-[1700px] px-6 lg:px-12">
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
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.6 }}
            className="mt-14"
          >
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              loop={true}
              navigation={true}
              pagination={{
                clickable: true,
              }}
              autoplay={{
                delay: 45000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              spaceBetween={25}
              breakpoints={{
                0: {
                  slidesPerView: 1,
                },
                640: {
                  slidesPerView: 2,
                },
                1024: {
                  slidesPerView: 3,
                },
                1400: {
                  slidesPerView: 4,
                },
              }}
            >
              {filteredProducts.map((product) => (
                <SwiperSlide key={product.id} className="pb-6">
                  <ProductCard
                    product={product}
                    onViewDetails={() => setSelectedProduct(product)}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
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
