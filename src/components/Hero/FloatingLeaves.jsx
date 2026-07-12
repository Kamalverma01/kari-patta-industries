import { motion } from "framer-motion";
import { FaLeaf } from "react-icons/fa";

const leaves = [
  { id: 1, left: "4%", top: "8%", size: 22, delay: 0 },
  { id: 2, left: "12%", top: "68%", size: 30, delay: 1.2 },
  { id: 3, left: "22%", top: "22%", size: 18, delay: 2.4 },
  { id: 4, left: "34%", top: "82%", size: 26, delay: 3.1 },
  { id: 5, left: "48%", top: "14%", size: 24, delay: 1.8 },
  { id: 6, left: "56%", top: "60%", size: 32, delay: .8 },
  { id: 7, left: "66%", top: "28%", size: 20, delay: 2.8 },
  { id: 8, left: "74%", top: "74%", size: 28, delay: 4 },
  { id: 9, left: "84%", top: "18%", size: 22, delay: 1.5 },
  { id:10, left: "92%", top: "52%", size: 18, delay: 3.5 },
  { id:11, left: "40%", top: "45%", size: 36, delay: 2 },
  { id:12, left: "8%", top: "40%", size: 16, delay: .5 },
];

const FloatingLeaves = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">

      {leaves.map((leaf) => (

        <motion.div
          key={leaf.id}
          initial={{
            opacity: 0,
            scale: .8,
          }}
          animate={{
            opacity: [.08, .28, .08],
            y: [0, -35, 0],
            x: [0, 15, -12, 0],
            rotate: [0, 18, -18, 0],
            scale: [1, 1.12, 1],
          }}
          transition={{
            duration: 8 + (leaf.id % 4),
            repeat: Infinity,
            ease: "easeInOut",
            delay: leaf.delay,
          }}
          className="
          absolute
          text-green-500
          "
          style={{
            left: leaf.left,
            top: leaf.top,
            fontSize: `${leaf.size}px`,
          }}
        >

          <FaLeaf />

        </motion.div>

      ))}

      {/* Left Glow */}

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [.15, .3, .15],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="
        absolute
        -left-32
        top-10
        h-80
        w-80
        rounded-full
        bg-green-400
        blur-[140px]
        "
      />

      {/* Right Glow */}

      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [.12, .25, .12],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="
        absolute
        -right-32
        bottom-0
        h-[420px]
        w-[420px]
        rounded-full
        bg-lime-300
        blur-[170px]
        "
      />

    </div>
  );
};

export default FloatingLeaves;