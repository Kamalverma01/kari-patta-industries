import { AnimatePresence, motion } from "framer-motion";
import { FaCheckCircle, FaTimes } from "react-icons/fa";

const ProcessModal = ({ process, onClose }) => {
  if (!process) return null;

  const Icon = process.icon;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="relative w-full max-w-3xl rounded-3xl bg-white p-10 shadow-2xl"
        >
          <button
            onClick={onClose}
            className="absolute right-6 top-6 rounded-full bg-gray-100 p-3 hover:bg-red-500 hover:text-white"
          >
            <FaTimes />
          </button>

          <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-green-100 text-5xl text-green-700">
            <Icon />
          </div>

          <span className="mt-6 inline-block rounded-full bg-green-100 px-4 py-2 font-semibold text-green-700">
            Step {process.step}
          </span>

          <h2 className="mt-5 text-4xl font-bold">
            {process.title}
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            {process.description}
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-green-600" />
              Premium Quality Assurance
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-green-600" />
              Hygienic Processing
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-green-600" />
              International Export Standards
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-green-600" />
              Environment Friendly Practices
            </div>
          </div>

          <button
            onClick={onClose}
            className="mt-10 rounded-full bg-green-700 px-8 py-4 font-semibold text-white hover:bg-green-800"
          >
            Close
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProcessModal;