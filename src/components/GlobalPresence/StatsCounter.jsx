import { motion } from "framer-motion";
import CountUp from "react-countup";

const StatsCounter = ({
  icon: Icon,
  value = 0,
  suffix = "",
  title = "",
  description = "",
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      whileHover={{
        y: -12,
        scale: 1.03,
      }}
      transition={{
        duration: 0.5,
      }}
      className="
      group
      relative
      overflow-hidden
      rounded-[30px]
      border
      border-green-100
      bg-white
      p-8
      shadow-lg
      transition-all
      duration-500
      hover:border-green-500
      hover:shadow-[0_25px_70px_rgba(34,197,94,.22)]
      "
    >

      {/* Glow */}
      <div
        className="
        absolute
        -right-14
        -top-14
        h-40
        w-40
        rounded-full
        bg-green-400/10
        blur-3xl
        opacity-0
        transition
        duration-500
        group-hover:opacity-100
        "
      />

      {/* Icon */}
      <motion.div
        whileHover={{
          rotate: 12,
          scale: 1.12,
        }}
        className="
        relative
        flex
        h-16
        w-16
        items-center
        justify-center
        rounded-2xl
        bg-gradient-to-br
        from-green-600
        via-green-500
        to-lime-400
        text-3xl
        text-white
        shadow-xl
        "
      >
        {Icon ? <Icon /> : "🌍"}
      </motion.div>


      {/* Number */}
   <h2
  className="
  mt-6
  text-5xl
  font-extrabold
  tracking-tight
  text-gray-900
  "
>
  {value}

  <span className="text-green-600">
    {suffix}
  </span>
</h2>


      {/* Title */}
      <h3
        className="
        mt-3
        text-xl
        font-bold
        text-gray-800
        "
      >
        {title}
      </h3>


      {/* Description */}
      <p
        className="
        mt-3
        leading-7
        text-gray-600
        "
      >
        {description}
      </p>


      {/* Bottom Line */}
      <motion.div
        initial={{
          width: 0,
        }}
        whileHover={{
          width: "100%",
        }}
        transition={{
          duration: 0.4,
        }}
        className="
        absolute
        bottom-0
        left-0
        h-1
        bg-gradient-to-r
        from-green-500
        via-lime-400
        to-green-600
        "
      />


      {/* Floating Dot */}
      <motion.div
        animate={{
          y: [0, -6, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="
        absolute
        right-6
        top-6
        h-3
        w-3
        rounded-full
        bg-lime-400
        shadow-[0_0_15px_rgba(163,230,53,.9)]
        "
      />

    </motion.div>
  );
};

export default StatsCounter;