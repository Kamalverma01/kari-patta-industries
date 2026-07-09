import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaCheckCircle, FaWhatsapp } from "react-icons/fa";

const ProductModal = ({ product, onClose }) => {
  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 40 }}
            transition={{ duration: 0.35 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-5 top-5 z-20 rounded-full bg-gray-100 p-3 transition hover:bg-red-500 hover:text-white"
            >
              <FaTimes />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-8 lg:p-10">
                <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                  {product.category}
                </span>

                <h2 className="mt-5 text-4xl font-bold text-gray-900">
                  {product.name}
                </h2>

                <p className="mt-5 leading-8 text-gray-600">
                  {product.description}
                </p>

                {/* Features */}
                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <FaCheckCircle className="text-green-600" />
                    <span>100% Natural</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaCheckCircle className="text-green-600" />
                    <span>Export Quality</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaCheckCircle className="text-green-600" />
                    <span>Fresh & Hygienically Packed</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaCheckCircle className="text-green-600" />
                    <span>No Artificial Chemicals</span>
                  </div>
                </div>

                {/* Packaging */}
                <div className="mt-8 rounded-2xl bg-green-50 p-6">
                  <h3 className="font-bold text-green-700">
                    Packaging Available
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <span className="rounded-full bg-white px-4 py-2 shadow">
                      250g
                    </span>

                    <span className="rounded-full bg-white px-4 py-2 shadow">
                      500g
                    </span>

                    <span className="rounded-full bg-white px-4 py-2 shadow">
                      1kg
                    </span>

                    <span className="rounded-full bg-white px-4 py-2 shadow">
                      Bulk Export
                    </span>
                  </div>
                </div>

                {/* Buttons */}
                <div className="mt-10 flex flex-wrap gap-4">
                  <button className="rounded-full bg-green-700 px-8 py-4 font-semibold text-white transition hover:bg-green-800">
                    Request Quote
                  </button>

                  <button className="flex items-center gap-2 rounded-full border border-green-700 px-8 py-4 font-semibold text-green-700 transition hover:bg-green-700 hover:text-white">
                    <FaWhatsapp />
                    WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProductModal;