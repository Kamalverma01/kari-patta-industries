import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaQuoteLeft,
  FaStar,
  FaCheckCircle,
} from "react-icons/fa";

const TestimonialCard = ({ item, onReadMore }) => {
  return (
    <motion.div
      whileHover={{
        y: -10,
      }}
      transition={{
        duration: 0.35,
      }}
      className="
      group
      relative
      overflow-hidden
      rounded-[30px]
      border
      border-green-100
      bg-white
      p-4
      shadow-lg
      transition-all
      duration-500
      hover:border-green-400
      hover:shadow-[0_25px_60px_rgba(34,197,94,.18)]
      "
    >
      {/* Glow */}

      <div
        className="
        absolute
        -right-20
        -top-20
        h-44
        w-44
        rounded-full
        bg-green-300/20
        blur-3xl
        opacity-0
        transition-all
        duration-500
        group-hover:opacity-100
        "
      />

      {/* Quote Icon */}

      <div
        className="
        flex
        h-10
        w-10
        items-center
        justify-center
        rounded-2xl
        bg-gradient-to-r
        from-green-600
        to-green-500
        text-white
        shadow-lg
        "
      >
        <FaQuoteLeft className="text-lg" />
      </div>

      {/* Rating */}

      <div className="mt-6 flex items-center gap-1">
        {[...Array(item.rating)].map((_, index) => (
          <FaStar
            key={index}
            className="text-sm text-yellow-400"
          />
        ))
        }

        <span className="ml-2 text-sm font-medium text-gray-500">
          5.0 Rating
        </span>
      </div>

      {/* Review */}

      <p
        className="
        mt-4
line-clamp-4
text-sm
leading-7
        text-gray-600
        "
      >
        “{item.quote}”
      </p>

      {/* Divider */}

      <div className="my-4 h-px bg-gray-100"></div>

      {/* User */}

      <div className="flex items-center gap-4">

        <img
          src={item.image}
          alt={item.name}
          className="
          h-12
          w-12
          rounded-full
          border-4
          border-green-100
          object-cover
          "
        />

        <div className="flex-1">

          <div className="flex items-center gap-2">

            <h3 className="font-bold text-gray-900">
              {item.name}
            </h3>

            <FaCheckCircle className="text-sm text-green-600" />

          </div>

          <p className="text-sm text-gray-500">
            {item.company}
          </p>

          <span
            className="
            mt-1
            inline-block
            rounded-full
            bg-green-50
            px-3
            py-1
            text-xs
            font-medium
            text-green-700
            "
          >
            {item.country}
          </span>

        </div>

      </div>

      {/* Button */}

      <button
        onClick={onReadMore}
        className="
        mt-4
        inline-flex
        items-center
        gap-2
        font-semibold
        text-green-700
        transition-all
        duration-300
        group-hover:gap-4
        "
      >
        Read Full Story

        <FaArrowRight />

      </button>

      {/* Bottom Border */}

      <div
        className="
        absolute
        bottom-0
        left-0
        h-1
        w-0
        bg-gradient-to-r
        from-green-600
        to-lime-400
        transition-all
        duration-700
        group-hover:w-full
        "
      />
    </motion.div>
  );
};

export default TestimonialCard;