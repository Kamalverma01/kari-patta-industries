import { motion } from "framer-motion";
import { FaArrowRight, FaStar } from "react-icons/fa";

const TestimonialCard = ({ item, index, onReadMore }) => {
  const QuoteIcon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
      }}
      whileHover={{
        y: -12,
        scale: 1.02,
      }}
      className="group relative overflow-hidden rounded-3xl border border-green-100 bg-white p-8 shadow-lg transition-all duration-500 hover:border-green-500 hover:shadow-[0_25px_70px_rgba(34,197,94,0.25)]"
    >
      {/* Glow */}

      <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-green-300/20 opacity-0 blur-3xl transition-all duration-500 group-hover:opacity-100"></div>

      {/* Quote */}

      <motion.div
        whileHover={{
          rotate: 15,
          scale: 1.15,
        }}
        className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-green-600 to-green-500 text-3xl text-white shadow-lg"
      >
        <QuoteIcon />
      </motion.div>

      {/* Rating */}

      <div className="mb-5 flex gap-1">

        {[...Array(item.rating)].map((_, i) => (
          <FaStar
            key={i}
            className="text-lg text-yellow-400"
          />
        ))}

      </div>

      {/* Review */}

      <p className="leading-8 text-gray-600 italic">
        "
        {item.quote.length > 120
          ? item.quote.substring(0, 120) + "..."
          : item.quote}
        "
      </p>

      {/* User */}

      <div className="mt-8 flex items-center gap-4">

        <img
          src={item.image}
          alt={item.name}
          className="h-16 w-16 rounded-full border-4 border-green-100 object-cover"
        />

        <div>

          <h4 className="text-lg font-bold text-gray-900">
            {item.name}
          </h4>

          <p className="text-sm text-gray-500">
            {item.company}
          </p>

          <span className="text-sm font-medium text-green-700">
            {item.country}
          </span>

        </div>

      </div>

      {/* Button */}

      <button
        onClick={onReadMore}
        className="mt-8 flex items-center gap-2 font-semibold text-green-700 transition-all duration-300 group-hover:gap-4"
      >
        Read Full Review
        <FaArrowRight />
      </button>

      {/* Bottom Border */}

      <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-green-500 to-lime-400 transition-all duration-700 group-hover:w-full"></div>
    </motion.div>
  );
};

export default TestimonialCard;