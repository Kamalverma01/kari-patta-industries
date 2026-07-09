import { motion } from "framer-motion";
import { FaArrowRight, FaPhoneAlt } from "react-icons/fa";

const CTAButtons = () => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 0.7,
        delay: 0.2,
      }}
      className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row"
    >
      {/* Contact Button */}

      <motion.a
        href="#contact"
        whileHover={{
          scale: 1.05,
          y: -3,
        }}
        whileTap={{
          scale: 0.95,
        }}
        className="group flex items-center gap-3 rounded-full bg-white px-8 py-4 text-lg font-semibold text-green-700 shadow-xl transition-all duration-300 hover:shadow-[0_20px_50px_rgba(255,255,255,.25)]"
      >
        <FaPhoneAlt />

        Contact Us

        <motion.div
          animate={{
            x: [0, 5, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
        >
          <FaArrowRight />
        </motion.div>
      </motion.a>

      {/* Quote Button */}

      <motion.a
        href="#products"
        whileHover={{
          scale: 1.05,
          y: -3,
        }}
        whileTap={{
          scale: 0.95,
        }}
        className="group flex items-center gap-3 rounded-full border border-white/30 bg-white/10 px-8 py-4 text-lg font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:bg-white hover:text-green-700 hover:shadow-[0_20px_50px_rgba(255,255,255,.25)]"
      >
        Get Free Quote

        <motion.div
          animate={{
            x: [0, 5, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
        >
          <FaArrowRight />
        </motion.div>
      </motion.a>
    </motion.div>
  );
};

export default CTAButtons;