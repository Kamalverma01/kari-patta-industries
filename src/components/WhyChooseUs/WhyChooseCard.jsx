import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const WhyChooseCard = ({ item, index }) => {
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
        y: -8,
      }}
      className="group relative overflow-hidden rounded-2xl border border-green-100 bg-white p-5 shadow-lg transition-all duration-500 hover:border-green-500 hover:shadow-[0_18px_45px_rgba(34,197,94,0.22)]"
    >
      {/* Background Glow */}
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-green-200 opacity-0 blur-3xl transition-all duration-500 group-hover:opacity-60"></div>

      {/* Icon */}
      <motion.div
        whileHover={{
          rotate: 10,
          scale: 1.15,
        }}
        className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-2xl text-green-700 transition-all duration-300 group-hover:bg-green-600 group-hover:text-white"
      >
        <Icon />
      </motion.div>

      {/* Title */}
      <h3 className="text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-green-700">
        {item.title}
      </h3>

      {/* Description */}
      <p className="mt-3 text-sm leading-6 text-gray-600">
        {item.description}
      </p>

      {/* Learn More */}
      <button className="mt-5 flex items-center gap-2 text-sm font-semibold text-green-700 transition-all duration-300 group-hover:gap-4">
        Learn More
        <FaArrowRight />
      </button>

      {/* Bottom Line */}
      <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-green-500 to-lime-400 transition-all duration-500 group-hover:w-full"></div>
    </motion.div>
  );
};

export default WhyChooseCard;
