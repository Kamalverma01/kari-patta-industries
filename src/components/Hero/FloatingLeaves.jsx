import { motion } from "framer-motion";
import { FaLeaf } from "react-icons/fa";

const leaves = [
  { left: "8%", top: "12%", size: 22, delay: 0 },
  { left: "20%", top: "70%", size: 28, delay: 1 },
  { left: "35%", top: "20%", size: 18, delay: 2 },
  { left: "48%", top: "82%", size: 24, delay: 1.5 },
  { left: "62%", top: "15%", size: 30, delay: 3 },
  { left: "78%", top: "60%", size: 22, delay: 2.5 },
  { left: "90%", top: "28%", size: 20, delay: 4 },
  { left: "70%", top: "40%", size: 26, delay: 0.8 },
];

const FloatingLeaves = () => {
  return (
    <>
      {leaves.map((leaf, index) => (
        <motion.div
          key={index}
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: [0.2, 0.8, 0.2],
            y: [0, -35, 0],
            rotate: [0, 15, -15, 0],
            x: [0, 12, -12, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            delay: leaf.delay,
            ease: "easeInOut",
          }}
          className="absolute text-green-300/30"
          style={{
            left: leaf.left,
            top: leaf.top,
            fontSize: `${leaf.size}px`,
          }}
        >
          <FaLeaf />
        </motion.div>
      ))}
    </>
  );
};

export default FloatingLeaves;