import { motion, useScroll, useSpring } from "framer-motion";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Background Line */}

      <div className="fixed left-0 top-0 z-[9998] h-1 w-full bg-black/10 backdrop-blur-md" />

      {/* Progress Line */}

      <motion.div
        style={{ scaleX }}
        className="fixed left-0 top-0 z-[9999] h-1 w-full origin-left bg-gradient-to-r from-green-400 via-green-500 to-lime-400 shadow-[0_0_20px_rgba(34,197,94,.7)]"
      />
    </>
  );
};

export default ScrollProgress;