import { motion } from "framer-motion";

const WhyChooseCard = ({ item, index }) => {
  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.45,
        delay: index * 0.08,
      }}
      whileHover={{
        y: -6,
        scale: 1.03,
      }}
      className="group relative overflow-hidden rounded-2xl border border-green-100 bg-white px-4 py-4 shadow-md transition-all duration-500 hover:border-green-500 hover:shadow-xl"
    >
      {/* Number */}
      <span className="absolute right-4 top-3 text-3xl font-extrabold text-green-100 transition group-hover:text-green-200">
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Top Row */}
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-green-600 to-lime-400 text-lg text-white shadow-md">
          <Icon />
        </div>

        <h3 className="pr-8 text-[18px] font-bold leading-6 text-gray-900 transition-colors group-hover:text-green-700">
          {item.title}
        </h3>
      </div>

      {/* Description */}
      <p className="mt-2 text-sm leading-5 text-gray-600 line-clamp-2">
  {item.description}
</p>

      {/* Bottom Line */}
      <div className="mt-3 h-[3px] w-10 rounded-full bg-gradient-to-r from-green-600 to-lime-400 transition-all duration-500 group-hover:w-20"></div>
    </motion.div>
  );
};

export default WhyChooseCard;