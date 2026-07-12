import { motion } from "framer-motion";
import {
  FaAward,
  FaBoxes,
  FaGlobeAsia,
} from "react-icons/fa";

import HeroProduct from "./HeroProduct";
import FloatingCard from "./FloatingCard";

const HeroRight = () => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: 80,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: 1,
        delay: 0.3,
      }}
      className="
        relative
        hidden
        min-h-[700px]
        lg:flex
        items-center
        justify-center
      "
    >
      {/* ================= Product Area ================= */}

      <div
        className="
          absolute
          inset-0
          flex
          items-center
          justify-center
          -translate-x-20
          -translate-y-8
        "
      >
        {/* ================= Main Glow ================= */}

        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.18, 0.35, 0.18],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            h-[760px]
            w-[760px]
            rounded-full
            bg-green-300/20
            blur-[170px]
          "
        />

        {/* ================= Circle 1 ================= */}

        <div
          className="
            absolute
            h-[580px]
            w-[580px]
            rounded-full
            border
            border-green-300/40
          "
        />

        {/* ================= Circle 2 ================= */}

        <div
          className="
            absolute
            h-[760px]
            w-[760px]
            rounded-full
            border
            border-green-200/25
          "
        />

        {/* ================= Product ================= */}

        <motion.div
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative z-20"
        >
          <HeroProduct />
        </motion.div>
      </div>
<FloatingCard
  icon={FaGlobeAsia}
  title="25+"
  subtitle="Export Countries"
  top="8%"
  right="0px"
  translateX="-20px"
  delay={0}
/>

<FloatingCard
  icon={FaBoxes}
  title="500+"
  subtitle="Successful Shipments"
  top="31%"
  right="0px"
  small
  translateX="-10px"
  delay={0.4}
/>

<FloatingCard
  icon={FaAward}
  title="Premium"
  subtitle="Quality Assured"
  top="50%"
  right="0px"
  small
  translateX="-10px"
  delay={0.8}
/>


      {/* ================= Decorative Glow ================= */}

      <div
        className="
          absolute
          top-[30px]
          right-[70px]
          h-32
          w-32
          rounded-full
          bg-green-400/20
          blur-[70px]
        "
      />

      <div
        className="
          absolute
          bottom-[20px]
          left-[0px]
          h-40
          w-40
          rounded-full
          bg-lime-300/20
          blur-[80px]
        "
      />

      {/* ================= Floating Dots ================= */}

      <motion.div
        animate={{
          y: [0, -18, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
        className="
          absolute
          left-12
          top-24
          h-5
          w-5
          rounded-full
          bg-green-500
          shadow-lg
        "
      />

      <motion.div
        animate={{
          y: [0, 18, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="
          absolute
          bottom-16
          right-20
          h-4
          w-4
          rounded-full
          bg-lime-500
          shadow-lg
        "
      />

      <motion.div
        animate={{
          x: [0, 10, 0],
          y: [0, -8, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="
          absolute
          right-40
          top-32
          h-3
          w-3
          rounded-full
          bg-green-600
        "
      />
    </motion.div>
  );
};

export default HeroRight;