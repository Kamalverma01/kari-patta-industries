import { motion, AnimatePresence } from "framer-motion";
import { FaLeaf } from "react-icons/fa";

const Loader = ({ loading }) => {
  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: 0.7,
            },
          }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-[#07140A] via-[#0B3D0B] to-[#14532D]"
        >
          {/* Background Glow */}

          <div className="absolute h-80 w-80 rounded-full bg-green-500/20 blur-[140px]"></div>

          <div className="absolute h-60 w-60 rounded-full bg-lime-400/20 blur-[120px]"></div>

          <div className="relative flex flex-col items-center">

            {/* Rotating Ring */}

            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute h-36 w-36 rounded-full border-2 border-green-400/20 border-t-green-400"
            />

            {/* Logo */}

            <motion.div
              initial={{
                scale: 0,
                rotate: -180,
              }}
              animate={{
                scale: 1,
                rotate: 0,
              }}
              transition={{
                duration: 0.8,
              }}
              className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-lime-400 text-5xl text-white shadow-[0_20px_60px_rgba(34,197,94,.45)]"
            >
              <FaLeaf />
            </motion.div>

            {/* Company */}

            <motion.h1
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.4,
              }}
              className="mt-10 text-4xl font-extrabold tracking-wide text-white"
            >
              Kari Patta
            </motion.h1>

            <motion.p
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 0.7,
              }}
              className="mt-2 tracking-[5px] uppercase text-green-300"
            >
              Industries Pvt. Ltd.
            </motion.p>

            {/* Loading */}

            <motion.div
              animate={{
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
              }}
              className="mt-10 text-green-200"
            >
              Loading...
            </motion.div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;