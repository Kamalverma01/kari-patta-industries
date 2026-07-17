import { motion } from "framer-motion";
import {
  FaLeaf,
  FaSeedling,
  FaBoxOpen,
  FaAppleAlt,
  FaSpa,
  FaTruck,
  FaThLarge,
} from "react-icons/fa";
import products from "./productsData";

const iconMap = {
  All: <FaThLarge />,
  Fresh: <FaLeaf />,
  Powder: <FaSpa />,
  Dry: <FaBoxOpen />,
  Seeds: <FaSeedling />,
  Plant: <FaAppleAlt />,
  Export: <FaTruck />,
};

const categories = [
  { name: "All", icon: iconMap.All },
  ...Array.from(new Set(products.map((product) => product.category))).map(
    (name) => ({ name, icon: iconMap[name] || <FaThLarge /> })
  ),
];

const ProductFilter = ({ activeCategory, setActiveCategory }) => {
  return (
    <div className="flex flex-col gap-3">
      {categories.map((category) => (
        <motion.button
          key={category.name}
          whileHover={{ scale: 1.01, y: -1 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setActiveCategory(category.name)}
          className={`group flex items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-all duration-300 ${
            activeCategory === category.name
              ? "border-green-700 bg-green-700 text-white shadow-lg shadow-green-200"
              : "border-green-100 bg-white text-green-700 hover:border-green-300 hover:bg-green-50"
          }`}
        >
          <span className="flex items-center gap-2">
            <span
              className={`text-base transition ${
                activeCategory === category.name
                  ? "text-white"
                  : "text-green-600 group-hover:text-green-700"
              }`}
            >
              {category.icon}
            </span>
            {category.name}
          </span>
          <span className={`text-xs ${activeCategory === category.name ? "text-white/80" : "text-green-600"}`}>
            {category.name === "All" ? "All" : "→"}
          </span>
        </motion.button>
      ))}
    </div>
  );
};

export default ProductFilter;