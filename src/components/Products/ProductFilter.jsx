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

const categories = [
  { name: "All", icon: <FaThLarge /> },
  { name: "Fresh", icon: <FaLeaf /> },
  { name: "Powder", icon: <FaSpa /> },
  { name: "Dry", icon: <FaBoxOpen /> },
  { name: "Seeds", icon: <FaSeedling /> },
  { name: "Plant", icon: <FaAppleAlt /> },
  { name: "Export", icon: <FaTruck /> },
];

const ProductFilter = ({ activeCategory, setActiveCategory }) => {
  return (
    <div className="mb-14 flex flex-wrap justify-center gap-4">
      {categories.map((category) => (
        <motion.button
          key={category.name}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveCategory(category.name)}
          className={`group flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${
            activeCategory === category.name
              ? "bg-green-700 text-white shadow-xl shadow-green-200"
              : "border border-green-200 bg-white text-green-700 hover:bg-green-50 hover:border-green-400"
          }`}
        >
          <span
            className={`text-lg transition ${
              activeCategory === category.name
                ? "text-white"
                : "text-green-600 group-hover:text-green-700"
            }`}
          >
            {category.icon}
          </span>

          {category.name}
        </motion.button>
      ))}
    </div>
  );
};

export default ProductFilter;