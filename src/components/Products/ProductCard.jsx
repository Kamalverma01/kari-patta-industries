import { motion } from "framer-motion";
import { FaArrowRight, FaStar } from "react-icons/fa";

const ProductCard = ({ product, onViewDetails }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -10 }}
      className="
        group
        relative
        flex
        h-full
        flex-col
        overflow-hidden
        rounded-[28px]
        border
        border-green-100
        bg-white
        shadow-md
        transition-all
        duration-500
        hover:border-green-300
        hover:shadow-[0_30px_60px_rgba(34,197,94,.18)]
      "
    >
      {/* Decorative Glow */}
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-green-100/40 blur-3xl" />

      {/* ================= IMAGE SECTION ================= */}

     <div
  className="
    relative
    flex
    h-[170px]
    items-center
    justify-center
    overflow-hidden
    rounded-t-[22px]
    bg-[#F8FBF6]
    p-5
  "
>
        {/* Background Circle */}
        <div className="absolute h-64 w-64 rounded-full bg-green-100/60 blur-2xl" />

        {/* Product Image */}
        <motion.img
          src={product.image}
          alt={product.name}
          whileHover={{
            scale: 1.08,
            rotate: 2,
          }}
          transition={{
            duration: 0.45,
          }}
    className="
relative
z-10
h-[155px]
w-[155px]
object-contain
transition-all
duration-500
group-hover:scale-110
drop-shadow-xl
"
        />

        {/* Top Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />

        {/* Product Tag */}
        <div className="absolute right-4 top-4">
          <span className="rounded-full bg-gradient-to-r from-green-600 to-green-700 px-4 py-1.5 text-xs font-semibold text-white shadow-lg">
            {product.tag}
          </span>
        </div>
      </div>

           {/* ================= CONTENT ================= */}

      <div className="flex flex-1 flex-col px-4 py-4">

        {/* Category + Rating */}

        <div className="mb-4 flex items-center justify-between">

          <span
            className="
              rounded-full
              border
              border-green-200
              bg-green-50
              px-3
              py-1
              text-xs
              font-semibold
              text-green-700
            "
          >
            {product.category}
          </span>

          <div
            className="
              flex
              items-center
              gap-1
              rounded-full
              bg-amber-50
              px-3
              py-1
              text-sm
              font-semibold
              text-amber-600
            "
          >
            <FaStar className="text-xs" />
            {product.rating}
          </div>

        </div>

        {/* Product Name */}

        <h3
          className="
            text-lg
            font-bold
            leading-tight
            text-gray-900
            transition-colors
            duration-300
            group-hover:text-green-700
          "
        >
          {product.name}
        </h3>

        {/* Description */}

        <p
          className="
            mt-3
            line-clamp-2
            text-sm
           leading-5
            text-gray-600
          "
        >
          {product.description}
        </p>

        {/* Origin Card */}

        <div className="mt-3 space-y-1.5 text-sm">

  <div className="flex justify-between">

    <span className="text-gray-400">
      Origin
    </span>

    <span className="font-semibold text-gray-700">
      {product.origin}
    </span>

  </div>

  <div className="flex justify-between">

    <span className="text-gray-400">
      Pack
    </span>

    <span className="font-bold text-green-700">
      {product.weight}
    </span>

  </div>

</div>

                {/* Bottom */}

       <div className="mt-4 border-t border-gray-100 pt-4">

  <motion.button
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.96 }}
    onClick={onViewDetails}
    className="
      w-full
      flex
      items-center
      justify-center
      gap-2
      rounded-xl
      bg-gradient-to-r
      from-green-600
      to-green-700
      py-2.5
      text-sm
      font-semibold
      text-white
      shadow-lg
      transition-all
      duration-300
      hover:from-green-700
      hover:to-green-800
    "
  >
    View Details

    <motion.span
      animate={{ x: [0, 4, 0] }}
      transition={{ duration: 1.2, repeat: Infinity }}
    >
      <FaArrowRight />
    </motion.span>

  </motion.button>

</div>

      </div>

      {/* Bottom Hover Line */}

      <motion.span
        className="
          absolute
          bottom-0
          left-0
          h-[4px]
          bg-gradient-to-r
          from-green-500
          via-lime-400
          to-green-600
        "
        initial={{
          width: 0,
        }}
        whileHover={{
          width: "100%",
        }}
        transition={{
          duration: 0.35,
        }}
      />

    </motion.div>
  );
};

export default ProductCard;