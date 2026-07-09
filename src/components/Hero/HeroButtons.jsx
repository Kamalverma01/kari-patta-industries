import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const HeroButtons = () => {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {/* Primary Button */}
      <motion.a
        href="#products"
        whileHover={{ scale: 1.05, y: -3 }}
        whileTap={{ scale: 0.96 }}
        className="group relative inline-flex items-center overflow-hidden rounded-full bg-gradient-to-r from-green-600 to-green-700 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_15px_35px_rgba(34,197,94,0.45)] transition-all duration-300"
      >
        {/* Shine Effect */}
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>

        <span className="relative z-10 flex items-center gap-3">
          Explore Products
          <motion.span
            animate={{ x: [0, 5, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
          >
            <FaArrowRight />
          </motion.span>
        </span>
      </motion.a>

      {/* Secondary Button */}
      <motion.a
        href="#contact"
        whileHover={{ scale: 1.05, y: -3 }}
        whileTap={{ scale: 0.96 }}
        className="group inline-flex items-center rounded-full border border-white/25 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:border-green-400 hover:bg-white/15"
      >
        Request Quote

        <motion.span
          className="ml-3"
          animate={{ x: [0, 4, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
        >
          →
        </motion.span>
      </motion.a>
    </div>
  );
};

export default HeroButtons;
