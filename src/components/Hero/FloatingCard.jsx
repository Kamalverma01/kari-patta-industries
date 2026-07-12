import { motion } from "framer-motion";

const FloatingCard = ({
  icon: Icon,
  title,
  subtitle,
  top,
  bottom,
  right,
  left,
  delay = 0,
  small = false,
  translateX = "0px",
  translateY = "0px",
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
        scale: 0.9,
      }}
      animate={{
        opacity: 1,
        y: [0, -8, 0],
        scale: 1,
      }}
      transition={{
        opacity: {
          duration: 0.6,
          delay,
        },
        y: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        },
      }}
      className={`
        absolute
        z-30
        ${small ? "w-[180px] px-3 py-3" : "w-[210px] px-4 py-3"}
        rounded-3xl
        border
        border-white/70
        bg-white/95
        shadow-[0_18px_45px_rgba(0,0,0,.12)]
        backdrop-blur-xl
      `}
      style={{
        top,
        bottom,
        left,
        right,
        transform: `translate(${translateX}, ${translateY})`,
      }}
    >
      {/* Icon */}

      <div
        className={`
          flex
          ${small ? "h-10 w-10 text-[18px]" : "h-12 w-12 text-[22px]"}
          items-center
          justify-center
          rounded-2xl
          bg-gradient-to-br
          from-green-600
          to-lime-500
          text-white
          shadow-lg
        `}
      >
        <Icon />
      </div>

      {/* Title */}

      <h3
        className={`
          font-extrabold
          leading-none
          text-green-700
          ${small ? "mt-2 text-[24px]" : "mt-3 text-[30px]"}
        `}
      >
        {title}
      </h3>

      {/* Subtitle */}

      <p
        className={`
          font-medium
          text-gray-600
          ${small ? "mt-1 text-[13px] leading-5" : "mt-1 text-[15px] leading-6"}
        `}
      >
        {subtitle}
      </p>

      {/* Glow */}

      <div
        className="
          absolute
          -right-6
          -top-6
          h-20
          w-20
          rounded-full
          bg-green-100/40
          blur-2xl
        "
      />
    </motion.div>
  );
};

export default FloatingCard;