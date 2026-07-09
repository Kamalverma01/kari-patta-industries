import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const ProcessCard = ({ process, index, onLearnMore }) => {
  const Icon = process.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
      }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-2xl border border-green-100 bg-white p-5 shadow-lg transition-all duration-500 hover:border-green-500 hover:shadow-[0_18px_45px_rgba(34,197,94,0.22)]"
    >
      {/* Step Number */}
      <span className="absolute right-5 top-5 text-4xl font-extrabold text-green-100 transition group-hover:text-green-200">
        {process.step}
      </span>

      {/* Icon */}
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-2xl text-green-700 transition-all duration-500 group-hover:scale-110 group-hover:bg-green-700 group-hover:text-white">
        <Icon />
      </div>

      {/* Title */}
      <h3 className="mt-5 text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-green-700">
        {process.title}
      </h3>

      {/* Description */}
      <p className="mt-3 text-sm leading-6 text-gray-600">
        {process.description}
      </p>

      {/* Learn More */}
    <button
  onClick={onLearnMore}
  className="mt-5 flex items-center gap-2 text-sm font-semibold text-green-700 transition-all duration-300 group-hover:gap-4"
>
  Learn More
  <FaArrowRight />
</button>

      {/* Decorative Glow */}
      <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-green-200 opacity-0 blur-3xl transition duration-500 group-hover:opacity-40"></div>
    </motion.div>
  );
};

export default ProcessCard;
