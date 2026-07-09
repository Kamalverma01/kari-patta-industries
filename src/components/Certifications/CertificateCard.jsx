import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const CertificateCard = ({ item, index, onLearnMore }) => {
  const Icon = item.icon;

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

      {/* Badge */}
      <span className="absolute right-5 top-5 rounded-full bg-gradient-to-r from-green-600 to-green-500 px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
        {item.badge}
      </span>

      {/* Icon */}
      <motion.div
        whileHover={{
          rotate: 10,
          scale: 1.15,
        }}
        className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-green-600 to-green-500 text-3xl text-white shadow-lg"
      >
        <Icon />
      </motion.div>

      {/* Title */}
      <h3 className="text-2xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-green-700">
        {item.title}
      </h3>

      {/* Description */}
      <p className="mt-4 leading-7 text-gray-600">
        {item.description}
      </p>

      {/* Learn More */}
      <button
        onClick={onLearnMore}
        className="mt-8 flex items-center gap-2 font-semibold text-green-700 transition-all duration-300 hover:text-green-800 group-hover:gap-4"
      >
        Learn More
        <FaArrowRight />
      </button>

      {/* Bottom Line */}
      <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-green-500 to-lime-400 transition-all duration-700 group-hover:w-full"></div>
    </motion.div>
  );
};

export default CertificateCard;