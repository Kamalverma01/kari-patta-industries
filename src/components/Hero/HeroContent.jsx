import { motion } from "framer-motion";
import HeroButtons from "./HeroButtons";
import HeroStats from "./HeroStats";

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
      duration: 0.8,
    },
  },
};

const HeroContent = () => {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className="relative -mt-24 mx-auto w-full max-w-[49rem] overflow-hidden rounded-[36px] border-r border-white/15 bg-white/5 p-4 shadow-[0_25px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-5 lg:ml-0 lg:mr-auto"
    >
      {/* Decorative Glow */}

      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-green-500/10 blur-[120px]" />

      <div className="absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-lime-300/10 blur-[120px]" />

      {/* Badge */}

      <motion.div variants={item}>
        <span className="inline-flex items-center rounded-full border border-green-400/40 bg-green-500/20 px-4 py-1.5 text-xs font-semibold tracking-wider text-green-100 backdrop-blur-md">
          🌿 Premium Quality Curry Leaves
        </span>
      </motion.div>

      {/* Heading */}

      <motion.h1
        variants={item}
        className="mt-4 text-4xl font-black leading-[1.05] text-green-50 md:text-6xl"
      >
        Pure Nature,
      </motion.h1>

      <motion.h1
        variants={item}
        className="mt-1 bg-gradient-to-r from-green-200 via-lime-100 to-white bg-clip-text text-4xl font-black leading-[1.05] text-transparent md:text-6xl"
      >
        Perfect Quality.
      </motion.h1>

      {/* Description */}

      <motion.p
        variants={item}
        className="mt-4 max-w-xl text-base leading-7 text-green-50/90"
      >
        We manufacture premium quality curry leaf products using
        advanced processing technology while preserving natural aroma,
        freshness, nutrition and export-grade quality for customers
        across the globe.
      </motion.p>

      {/* Buttons */}

      <motion.div variants={item}>
        <HeroButtons />
      </motion.div>

      {/* Stats */}

      <motion.div variants={item}>
        <HeroStats />
      </motion.div>
    </motion.div>
  );
};

export default HeroContent;
