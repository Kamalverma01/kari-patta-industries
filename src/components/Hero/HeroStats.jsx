import { motion } from "framer-motion";
import { heroStats } from "./heroData";

const HeroStats = () => {
  return (
    <div
      className="
      absolute
      right-0
      top-1/2
      hidden
      -translate-y-1/2
      xl:flex
      xl:flex-col
      xl:gap-6
      "
    >
      {heroStats.map((item, index) => {
        const Icon = item.icon;

        return (
          <motion.div
            key={item.id}
            initial={{
              opacity: 0,
              x: 80,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              delay: 0.5 + index * 0.25,
              duration: 0.8,
            }}
            whileHover={{
              y: -8,
              scale: 1.04,
            }}
            className="
            group
            relative
            overflow-hidden
            rounded-[26px]
            border
            border-white/30
            bg-white/75
            px-6
            py-5
            shadow-[0_20px_60px_rgba(0,0,0,.12)]
            backdrop-blur-2xl
            "
          >
            {/* Glow */}

            <div
              className="
              absolute
              -right-10
              -top-10
              h-28
              w-28
              rounded-full
              bg-green-400/20
              blur-3xl
              transition-all
              duration-500
              group-hover:scale-125
              "
            />

            {/* Icon */}

            <div
              className="
              mb-4
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-2xl
              bg-gradient-to-br
              from-green-700
              to-green-500
              text-2xl
              text-white
              shadow-lg
              "
            >
              <Icon />
            </div>

            {/* Number */}

            <h2
              className="
              text-3xl
              font-black
              text-green-700
              "
            >
              {item.number}
            </h2>

            {/* Title */}

            <p
              className="
              mt-1
              text-sm
              font-medium
              text-gray-600
              "
            >
              {item.title}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
};

export default HeroStats;