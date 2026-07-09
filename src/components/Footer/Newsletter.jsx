import { motion } from "framer-motion";
import { FaPaperPlane } from "react-icons/fa";

const Newsletter = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
    >
      {/* Glow */}

      <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-green-500/20 blur-3xl"></div>

      <div className="absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-lime-400/20 blur-3xl"></div>

      <div className="relative z-10">

        <span className="inline-block rounded-full bg-green-600/20 px-5 py-2 text-sm font-semibold uppercase tracking-wider text-green-300">
          Newsletter
        </span>

        <h2 className="mt-5 text-3xl font-bold text-white">
          Stay Updated
        </h2>

        <p className="mt-4 leading-8 text-gray-300">
          Subscribe to receive the latest product updates,
          export news and exclusive offers directly in your inbox.
        </p>

        <form className="mt-8 flex flex-col gap-4 sm:flex-row">

          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 rounded-2xl border border-white/20 bg-white/10 px-5 py-4 text-white placeholder:text-gray-400 outline-none transition-all duration-300 focus:border-green-500 focus:ring-4 focus:ring-green-500/20"
          />

          <motion.button
            whileHover={{
              scale: 1.05,
              y: -2,
            }}
            whileTap={{
              scale: 0.96,
            }}
            className="flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-green-600 to-green-500 px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-[0_20px_40px_rgba(34,197,94,.35)]"
          >
            Subscribe

            <motion.span
              animate={{
                x: [0, 5, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
              }}
            >
              <FaPaperPlane />
            </motion.span>
          </motion.button>

        </form>

      </div>
    </motion.div>
  );
};

export default Newsletter;