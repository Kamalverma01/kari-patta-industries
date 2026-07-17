import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaPhoneAlt,
} from "react-icons/fa";

const HeroButtons = () => {
  return (
    <div
      className="
      mt-10
      flex
      flex-wrap
      items-center
      gap-5
      "
    >

      {/* ================= Primary Button ================= */}

      <motion.a
        href="/products"
        whileHover={{
          y: -4,
          scale: 1.03,
        }}
        whileTap={{
          scale: 0.97,
        }}
        className="
        group
        relative
        overflow-hidden
        rounded-2xl
        bg-gradient-to-r
        from-green-700
        to-green-600
        px-8
        py-4
        text-white
        shadow-[0_18px_45px_rgba(22,163,74,.35)]
        transition-all
        duration-500
        "
      >

        {/* Shine */}

        <span
          className="
          absolute
          inset-0
          -translate-x-full
          bg-gradient-to-r
          from-transparent
          via-white/30
          to-transparent
          transition-transform
          duration-1000
          group-hover:translate-x-full
          "
        />

        <span
          className="
          relative
          z-10
          flex
          items-center
          gap-3
          text-base
          font-semibold
          "
        >
          Explore Products

          <motion.span
            animate={{
              x: [0, 5, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
            }}
          >
            <FaArrowRight />
          </motion.span>

        </span>

      </motion.a>

      {/* ================= Secondary Button ================= */}

      <motion.a
        href="/contact"
        whileHover={{
          y: -4,
          scale: 1.03,
        }}
        whileTap={{
          scale: 0.97,
        }}
        className="
        group
        flex
        items-center
        gap-3
        rounded-2xl
        border-2
        border-green-600
        bg-white/80
        px-8
        py-4
        text-green-700
        backdrop-blur-xl
        transition-all
        duration-500
        hover:bg-green-600
        hover:text-white
        "
      >

        <motion.div
          animate={{
            rotate: [0, 12, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
        >
          <FaPhoneAlt />
        </motion.div>

        <span className="font-semibold">
          Contact Us
        </span>

      </motion.a>

    </div>
  );
};

export default HeroButtons;