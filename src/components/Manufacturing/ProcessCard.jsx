import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const ProcessCard = ({ process, index, onLearnMore }) => {
  const Icon = process.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
      }}
      whileHover={{ y: -8 }}
      className="
        group
        relative
        overflow-hidden
        rounded-[24px]
        border
        border-green-100
        bg-white
        shadow-lg
        transition-all
        duration-500
        hover:border-green-500
        hover:shadow-[0_20px_50px_rgba(34,197,94,.18)]
      "
    >


      {/* Image */}
      <div className="relative h-36 overflow-hidden bg-[#F7FBF5]">

        <motion.img
          src={process.image}
          alt={process.title}
          whileHover={{
            scale: 1.06,
          }}
          transition={{
            duration: 0.5,
          }}
          className="h-full w-full object-cover"
        />


        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />


        {/* Step Badge */}
        <span
          className="
            absolute
            right-4
            top-4
            rounded-full
            bg-green-600
            px-4
            py-1
            text-xs
            font-semibold
            text-white
            shadow
          "
        >
          Step {process.step}
        </span>


      </div>




      {/* Content */}
      <div className="p-4">


        {/* Icon */}

        <div
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-2xl
            bg-green-100
            text-2xl
            text-green-700
            transition-all
            duration-500
            group-hover:scale-110
            group-hover:bg-green-700
            group-hover:text-white
          "
        >
          <Icon />
        </div>




        {/* Title */}

        <h3
          className="
            mt-3
            text-lg
            font-bold
            text-gray-900
            transition-colors
            duration-300
            group-hover:text-green-700
          "
        >
          {process.title}
        </h3>




        {/* Description */}

        <p
          className="
            mt-2
            line-clamp-2
            text-sm
            leading-6
            text-gray-600
          "
        >
          {process.description}
        </p>




        {/* Button */}

        <button
          onClick={onLearnMore}
          className="
            mt-4
            flex
            items-center
            gap-2
            rounded-full
            bg-gradient-to-r
            from-green-600
            to-green-700
            px-5
            py-3
            text-sm
            font-semibold
            text-white
            shadow-lg
            transition-all
            duration-300
            hover:shadow-green-300
          "
        >
          Learn More
          <FaArrowRight />
        </button>


      </div>




      {/* Bottom Animation */}

      <span
        className="
          absolute
          bottom-0
          left-0
          h-1
          w-0
          bg-gradient-to-r
          from-green-500
          to-lime-400
          transition-all
          duration-500
          group-hover:w-full
        "
      />


    </motion.div>
  );
};

export default ProcessCard;