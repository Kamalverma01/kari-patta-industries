import { motion } from "framer-motion";
import {
  FaUsers,
  FaGlobeAsia,
  FaLeaf,
} from "react-icons/fa";

const stats = [
  {
    number: "500+",
    title: "Happy Clients",
    icon: <FaUsers />,
  },
  {
    number: "25+",
    title: "Countries Exported",
    icon: <FaGlobeAsia />,
  },
  {
    number: "100%",
    title: "Natural Products",
    icon: <FaLeaf />,
  },
];

const HeroStats = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.8,
        duration: 0.8,
      }}
      className="mt-6 grid w-full grid-cols-1 gap-3 sm:grid-cols-3"
    >
      {stats.map((item, index) => (
        <motion.div
          key={index}
          whileHover={{
            y: -8,
            scale: 1.03,
          }}
          transition={{
            duration: 0.3,
          }}
          className="group relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-xl"
        >
          {/* Glow */}
          <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-green-400/10 blur-3xl transition-all duration-500 group-hover:bg-green-400/20"></div>

          {/* Icon */}
          <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/20 text-xl text-green-300">
            {item.icon}
          </div>

          {/* Number */}
          <h2 className="bg-gradient-to-r from-green-300 via-lime-200 to-white bg-clip-text text-2xl font-extrabold text-transparent">
            {item.number}
          </h2>

          {/* Title */}
          <p className="mt-1 text-xs tracking-wide text-gray-300">
            {item.title}
          </p>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default HeroStats;
