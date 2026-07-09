import { AnimatePresence, motion } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";
import { useEffect, useState } from "react";

const BackToTop = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 350);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          onClick={scrollToTop}
          initial={{
            opacity: 0,
            scale: 0.5,
            y: 30,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.5,
            y: 30,
          }}
          transition={{
            duration: 0.35,
          }}
          whileHover={{
            scale: 1.08,
            y: -4,
          }}
          whileTap={{
            scale: 0.95,
          }}
          className="group fixed bottom-8 right-8 z-[999] flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-green-600 to-green-500 text-white shadow-[0_15px_35px_rgba(34,197,94,.35)] backdrop-blur-xl transition-all duration-300 hover:shadow-[0_25px_50px_rgba(34,197,94,.5)]"
        >
          <motion.div
            animate={{
              y: [0, -3, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
            }}
          >
            <FaArrowUp className="text-lg" />
          </motion.div>

          {/* Glow */}
          <div className="absolute inset-0 rounded-2xl bg-green-400/20 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"></div>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;