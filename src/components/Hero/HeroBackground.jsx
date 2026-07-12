import { motion } from "framer-motion";

const HeroBackground = () => {
  return (
    <>
      {/* Main Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-white via-[#F8FCF5] to-[#EDF8E9]" />

      {/* Left Glow */}

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.35, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          -left-40
          top-20
          h-[34rem]
          w-[34rem]
          rounded-full
          bg-green-300/25
          blur-[140px]
        "
      />

      {/* Right Glow */}

      <motion.div
        animate={{
          scale: [1.15, 1, 1.15],
          opacity: [0.18, 0.3, 0.18],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          -right-32
          top-0
          h-[40rem]
          w-[40rem]
          rounded-full
          bg-lime-200/40
          blur-[170px]
        "
      />

      {/* Big Circle Behind Product */}

      <div
        className="
          absolute
          right-[-8rem]
          top-1/2
          h-[46rem]
          w-[46rem]
          -translate-y-1/2
          rounded-full
          bg-gradient-to-br
          from-green-100
          to-lime-50
          opacity-80
        "
      />

      {/* Decorative Circle */}

      <div
        className="
          absolute
          right-44
          top-40
          h-80
          w-80
          rounded-full
          border
          border-green-200/50
        "
      />

      <div
        className="
          absolute
          right-32
          bottom-28
          h-56
          w-56
          rounded-full
          border
          border-lime-200/50
        "
      />

      {/* Grid */}

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(#2E7D32 1px, transparent 1px),
            linear-gradient(90deg,#2E7D32 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
    </>
  );
};

export default HeroBackground;