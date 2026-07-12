import { motion } from "framer-motion";
import HeroButtons from "./HeroButtons";
import HeroFeatures from "./HeroFeatures";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
    },
  },
};

const HeroLeft = () => {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className="
relative
z-20
max-w-[760px]
"
    >
      {/* Premium Badge */}

      <motion.div variants={item}>
        <span
          className="
          inline-flex
          items-center
          gap-2
          rounded-full
          bg-green-50
          border
          border-green-100
          px-6
          py-3
          text-[15px]
          font-semibold
          text-green-700
          shadow-sm
          "
        >
          🌿 India's Trusted Curry Leaf Exporter
        </span>
      </motion.div>

      {/* Heading */}
<motion.h1
  variants={item}
  className="
    mt-8
    w-max
    min-w-[760px]
    text-[50px]
    leading-[1.08]
    font-black
    tracking-[-2px]
    text-gray-900
    lg:text-[64px]
  "
>
  Premium Curry Leaves
  <br />

  <span className="text-gray-900">
    for{" "}
  </span>

  <span
    className="
      bg-gradient-to-r
      from-green-700
      via-green-500
      to-lime-500
      bg-clip-text
      text-transparent
    "
  >
    Global Food Industries
  </span>
</motion.h1>

      {/* Description */}

      <motion.p
        variants={item}
        className="
        mt-8
        max-w-[560px]
        text-[20px]
        leading-9
        text-gray-600
        "
      >
        Exporting fresh, dried and powdered curry leaves
        with international quality standards, custom
        packaging and worldwide delivery.
      </motion.p>

      {/* Buttons */}

      <motion.div
        variants={item}
        className="mt-10"
      >
        <HeroButtons />
      </motion.div>

      {/* Features */}

      <motion.div
        variants={item}
        className="mt-14"
      >
        <HeroFeatures />
      </motion.div>
    </motion.div>
  );
};

export default HeroLeft;