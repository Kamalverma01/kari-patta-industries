import { motion } from "framer-motion";

const QualityProcess = ({ item, index, isLast }) => {
  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.55,
        delay: index * 0.12,
      }}
      className="group relative"
    >
      <div className="flex gap-6">
        {/* LEFT TIMELINE */}
        <div className="flex flex-col items-center">
          {/* Step Number */}
          <span className="mb-3 text-xs font-bold tracking-[4px] text-green-600">
            {String(index + 1).padStart(2, "0")}
          </span>

          {/* Icon */}
          <motion.div
            whileHover={{
              scale: 1.08,
              rotate: 10,
            }}
            transition={{ duration: 0.3 }}
            className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-green-600 to-lime-400 text-xl text-white shadow-[0_10px_30px_rgba(34,197,94,0.35)]"
          >
            <Icon />

            {/* Pulse */}
            <span className="absolute inset-0 rounded-full border-2 border-green-400 opacity-0 transition duration-500 group-hover:scale-125 group-hover:opacity-100"></span>
          </motion.div>

          {/* Timeline */}
          {!isLast && (
            <div className="mt-3 h-20 w-[2px] bg-green-200">
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: "100%" }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                }}
                className="w-full bg-gradient-to-b from-green-600 to-lime-400"
              />
            </div>
          )}
        </div>

        {/* CONTENT */}
        <motion.div
          whileHover={{
            x: 8,
          }}
          className="relative flex-1 overflow-hidden rounded-2xl border border-green-100 bg-white/70 p-6 backdrop-blur-sm transition-all duration-300 group-hover:border-green-500 group-hover:bg-green-50/70 group-hover:shadow-[0_18px_45px_rgba(34,197,94,0.15)]"
        >
          {/* Left Accent */}
          <div className="absolute left-0 top-0 h-full w-1 bg-green-600 scale-y-0 transition-transform duration-300 origin-top group-hover:scale-y-100" />

          <h3 className="text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-green-700">
            {item.title}
          </h3>

          <p className="mt-2 text-[15px] leading-7 text-gray-600">
            {item.description}
          </p>

          {/* Bottom Line */}
          <div className="mt-5 h-[2px] w-12 rounded-full bg-gradient-to-r from-green-600 to-lime-400 transition-all duration-300 group-hover:w-24" />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default QualityProcess;