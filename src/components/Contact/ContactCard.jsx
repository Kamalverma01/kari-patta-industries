import { motion } from "framer-motion";

const ContactCard = ({ item, index }) => {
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
        y: -10,
        scale: 1.02,
      }}
      className="group relative overflow-hidden rounded-3xl border border-green-100 bg-white p-6 shadow-lg transition-all duration-500 hover:border-green-500 hover:shadow-[0_25px_70px_rgba(34,197,94,0.25)]"
    >
      {/* Background Glow */}
      <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-green-300/20 opacity-0 blur-3xl transition-all duration-500 group-hover:opacity-100"></div>

      {/* Icon */}
      <motion.div
        whileHover={{
          rotate: 10,
          scale: 1.15,
        }}
        className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-green-600 to-green-500 text-3xl text-white shadow-lg"
      >
        <Icon />
      </motion.div>

      {/* Title */}
      <h3 className="text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-green-700">
        {item.title}
      </h3>

      {/* Value */}
      <p className="mt-3 text-lg font-semibold text-green-700 break-words">
        {item.value}
      </p>

      {/* Description */}
      <p className="mt-3 leading-7 text-gray-600">
        {item.description}
      </p>

      {/* Bottom Border */}
      <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-green-500 to-lime-400 transition-all duration-700 group-hover:w-full"></div>
    </motion.div>
  );
};

export default ContactCard;