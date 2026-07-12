import { motion } from "framer-motion";
import product from "../../assets/images/products/home.png";

const HeroProduct = () => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.9,
        x: 40,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        x: 0,
      }}
      transition={{
        duration: 1,
      }}
      className="
        relative
        flex
        items-center
        justify-center
      "
    >
      {/* ================= Product ================= */}

      <motion.img
        src={product}
        alt="Premium Curry Leaves"
        animate={{
          y: [0, -12, 0],
          rotate: [0, 1.2, -1.2, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
       className="
  relative
  z-20
  h-[760px]
  w-auto
  max-w-none
  object-contain
  -translate-x-8
  -translate-y-8
   
  drop-shadow-[0_45px_90px_rgba(0,0,0,0.35)]
"
      />
    </motion.div>
  );
};

export default HeroProduct;