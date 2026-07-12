import { motion } from "framer-motion";

const QualityTimeline = ({ item, index, isLast }) => {
  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
      }}
      className="relative flex gap-6"
    >
      {/* Timeline */}

      <div className="flex flex-col items-center">

        {/* Circle */}

        <motion.div
          whileHover={{
            scale: 1.12,
            rotate: 8,
          }}
          className="z-10 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-green-600 to-lime-400 text-2xl text-white shadow-xl"
        >
          <Icon />
        </motion.div>

        {/* Line */}

        {!isLast && (
          <div className="mt-2 h-24 w-[3px] rounded-full bg-green-200">
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
              }}
              className="w-full rounded-full bg-gradient-to-b from-green-600 to-lime-400"
            />
          </div>
        )}
      </div>

      {/* Content */}

      <motion.div
        whileHover={{
          x: 8,
        }}
        className="flex-1 rounded-3xl border border-green-100 bg-white p-6 shadow-lg transition-all duration-500 hover:border-green-500 hover:shadow-[0_20px_45px_rgba(34,197,94,0.18)]"
      >
        <span className="text-sm font-semibold uppercase tracking-wider text-green-600">
          Step {String(index + 1).padStart(2, "0")}
        </span>

        <h3 className="mt-2 text-2xl font-bold text-gray-900">
          {item.title}
        </h3>

        <p className="mt-3 leading-7 text-gray-600">
          {item.description}
        </p>
      </motion.div>
    </motion.div>
  );
};

export default QualityTimeline;