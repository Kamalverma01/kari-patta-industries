import { motion, AnimatePresence } from "framer-motion";
import { FaPlus } from "react-icons/fa";

const FAQItem = ({ item, isOpen, onClick }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`overflow-hidden rounded-3xl border transition-all duration-300 ${
        isOpen
          ? "border-green-600 bg-green-50 shadow-xl"
          : "border-gray-200 bg-white hover:border-green-400 hover:shadow-lg"
      }`}
    >
      {/* Question */}

      <button
        onClick={onClick}
        className="flex w-full items-center justify-between p-7 text-left"
      >
        <h3 className="pr-6 text-xl font-semibold text-gray-900">
          {item.question}
        </h3>

        <motion.div
          animate={{
            rotate: isOpen ? 45 : 0,
          }}
          transition={{
            duration: 0.25,
          }}
          className={`flex h-12 w-12 items-center justify-center rounded-full transition-all ${
            isOpen
              ? "bg-green-600 text-white"
              : "bg-green-100 text-green-700"
          }`}
        >
          <FaPlus />
        </motion.div>
      </button>

      {/* Answer */}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            transition={{
              duration: 0.35,
            }}
          >
            <div className="border-t border-green-100 px-7 pb-7 pt-5">
              <p className="leading-8 text-gray-600">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default FAQItem;