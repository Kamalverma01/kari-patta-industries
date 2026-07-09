import { motion, useMotionValue, useTransform } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const ProductCard = ({ product, onViewDetails }) => {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const shadowX = useTransform(rotateY, [-15, 15], [-20, 20]);
  const shadowY = useTransform(rotateX, [-15, 15], [20, -20]);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;

    const rect = card.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateYValue = ((x - width / 2) / (width / 2)) * 10;
    const rotateXValue = -((y - height / 2) / (height / 2)) * 10;

    rotateX.set(rotateXValue);
    rotateY.set(rotateYValue);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="group relative overflow-hidden rounded-[30px] border border-green-100 bg-white shadow-xl"
    >
      {/* Glow */}
      <motion.div
        style={{
          x: shadowX,
          y: shadowY,
        }}
        className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-green-400/20 blur-[80px]"
      />

      {/* Shine */}
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-all duration-1000 group-hover:translate-x-full"></div>

      {/* Image */}
      <div className="relative h-72 overflow-hidden">
        <motion.img
          whileHover={{
            scale: 1.12,
          }}
          transition={{ duration: 0.7 }}
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100"></div>

        <span className="absolute left-5 top-5 rounded-full bg-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-black backdrop-blur-xl">
          {product.category}
        </span>

        {product.tag && (
          <span className="absolute right-0 top-6 rounded-l-full bg-orange-500 px-5 py-2 text-xs font-bold uppercase tracking-widest text-white">
            {product.tag}
          </span>
        )}
      </div>

      {/* Content */}
      <div
        className="relative p-7"
        style={{
          transform: "translateZ(40px)",
        }}
      >
        <h3 className="text-2xl font-bold text-gray-900 transition group-hover:text-green-700">
          {product.name}
        </h3>

        <p className="mt-4 leading-7 text-gray-600">
          {product.description}
        </p>

        <motion.button
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
          onClick={onViewDetails}
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-green-600 to-green-700 px-6 py-3 font-semibold text-white shadow-lg"
        >
          View Details

          <motion.span
            animate={{
              x: [0, 5, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
            }}
          >
            <FaArrowRight />
          </motion.span>
        </motion.button>
      </div>

      <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-green-500 to-lime-400 transition-all duration-700 group-hover:w-full"></div>
    </motion.div>
  );
};

export default ProductCard;