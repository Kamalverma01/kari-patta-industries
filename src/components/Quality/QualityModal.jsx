import { AnimatePresence, motion } from "framer-motion";
import { FaCheckCircle, FaTimes } from "react-icons/fa";

const QualityModal = ({ quality, onClose }) => {
  if (!quality) return null;

  const Icon = quality.icon;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 overflow-y-auto bg-black/70 p-4 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="flex min-h-screen items-center justify-center py-8">
          <motion.div
            initial={{
              scale: 0.85,
              opacity: 0,
              y: 40,
            }}
            animate={{
              scale: 1,
              opacity: 1,
              y: 0,
            }}
            exit={{
              scale: 0.85,
              opacity: 0,
              y: 40,
            }}
            transition={{
              duration: 0.4,
            }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[32px] bg-white shadow-[0_40px_100px_rgba(0,0,0,0.35)]"
          >
            {/* Close Button */}

            <button
              onClick={onClose}
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-all duration-300 hover:rotate-90 hover:bg-red-500"
            >
              <FaTimes />
            </button>

            {/* Header */}

            <div className="relative overflow-hidden bg-gradient-to-br from-green-800 via-green-700 to-lime-600 p-10 text-white">

              {/* Glow */}

              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10 blur-3xl"></div>

              <div className="absolute -left-12 bottom-0 h-32 w-32 rounded-full bg-lime-300/20 blur-3xl"></div>

              {/* Icon */}

              <motion.div
                animate={{
                  y: [0, -8, 0],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                }}
                className="relative z-10 mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-white/20 text-5xl backdrop-blur-md"
              >
                <Icon />
              </motion.div>

              <h2 className="relative z-10 text-4xl font-bold">
                {quality.title}
              </h2>

              <div className="relative z-10 mt-5 h-1 w-24 rounded-full bg-white/40"></div>

              <p className="relative z-10 mt-5 leading-8 text-green-100">
                {quality.description}
              </p>

            </div>

            {/* Body */}

            <div className="space-y-6 p-10">

              <h3 className="text-2xl font-bold text-gray-900">
                Why this matters?
              </h3>

              <p className="leading-8 text-gray-600">
                Every product passes through a strict quality assurance
                process including inspection, hygienic manufacturing,
                modern processing techniques and export-grade packaging.
                This guarantees freshness, safety, premium quality and
                complete customer satisfaction.
              </p>

              {/* Checklist */}

              <div className="grid gap-4 md:grid-cols-2">

                {[
                  "Modern Manufacturing",
                  "Export Quality",
                  "Premium Packaging",
                  "Quality Inspection",
                  "100% Natural",
                  "International Standards",
                ].map((item) => (
                  <motion.div
                    whileHover={{
                      y: -5,
                      scale: 1.02,
                    }}
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-green-100 bg-green-50 p-4 transition-all duration-300 hover:border-green-500 hover:bg-green-100"
                  >
                    <FaCheckCircle className="text-green-600" />

                    <span className="font-medium text-gray-700">
                      {item}
                    </span>
                  </motion.div>
                ))}

              </div>

              {/* Bottom Button */}

              <button
                onClick={onClose}
                className="mt-6 w-full rounded-2xl bg-gradient-to-r from-green-600 to-green-700 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(22,163,74,0.35)]"
              >
                Close
              </button>

            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default QualityModal;