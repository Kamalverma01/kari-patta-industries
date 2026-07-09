import { motion } from "framer-motion";
import first from "../../assets/videos/first.mp4";
import HeroContent from "./HeroContent";
import FloatingLeaves from "./FloatingLeaves";

const Hero = () => {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">

      {/* ================= Video ================= */}

      <motion.video
        autoPlay
        muted
        loop
        playsInline
        initial={{ scale: 1 }}
        animate={{
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={first} type="video/mp4" />
      </motion.video>

      {/* ================= Overlay ================= */}

      <div className="absolute inset-0 bg-black/55"></div>

      {/* ================= Gradient ================= */}

      <div className="absolute inset-0 bg-gradient-to-r from-[#0B3D0B]/90 via-[#1B5E20]/50 to-black/20"></div>

      {/* ================= Decorative Glow ================= */}

      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.25, 0.45, 0.25],
        }}
        transition={{
          repeat: Infinity,
          duration: 8,
        }}
        className="absolute -left-20 top-20 h-80 w-80 rounded-full bg-green-500 blur-[140px]"
      />

      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.18, 0.35, 0.18],
        }}
        transition={{
          repeat: Infinity,
          duration: 10,
        }}
        className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-lime-400 blur-[170px]"
      />

          {/* ================= Grid Pattern ================= */}

      <div className="absolute inset-0 opacity-[0.05]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* ================= Floating Leaves ================= */}

      <FloatingLeaves />

      {/* ================= Content ================= */}

      <div className="relative z-10 w-full px-0">
        <HeroContent />
      </div>

      
    </section>
  );
};

export default Hero;
