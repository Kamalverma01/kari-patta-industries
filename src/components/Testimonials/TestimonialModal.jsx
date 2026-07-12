import { AnimatePresence, motion } from "framer-motion";
import {
  FaTimes,
  FaStar,
  FaQuoteLeft,
  FaBuilding,
  FaGlobeAsia,
  FaCheckCircle,
  FaCalendarAlt,
} from "react-icons/fa";

const TestimonialModal = ({ testimonial, onClose }) => {
  if (!testimonial) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="
fixed
inset-0
z-[999]
overflow-y-auto
bg-black/70
p-6
backdrop-blur-md
"
      >

      <div className="flex min-h-screen items-center justify-center">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9,
            y: 40,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.9,
            y: 40,
          }}
          transition={{
            duration: 0.35,
          }}
         className="
relative
w-full
max-w-2xl
max-h-[90vh]
overflow-y-auto
rounded-[32px]
bg-white
shadow-[0_35px_100px_rgba(0,0,0,.35)]
"
        >
          {/* Close */}

          <button
            onClick={onClose}
            className="
            absolute
            right-5
            top-5
            z-20
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            bg-white/20
            text-white
            backdrop-blur-lg
            transition
            duration-300
            hover:rotate-90
            hover:bg-red-500
            "
          >
            <FaTimes />
          </button>

          {/* Header */}

          <div
            className="
            relative
            overflow-hidden
            bg-gradient-to-br
            from-green-900
            via-green-700
            to-lime-600
            px-10
            py-12
            text-white
            "
          >
            {/* Glow */}

            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

            <div className="absolute -left-20 bottom-0 h-48 w-48 rounded-full bg-lime-300/20 blur-3xl" />

            <div className="relative z-10 flex flex-col items-center text-center">
              <motion.img
                whileHover={{
                  scale: 1.08,
                }}
                src={testimonial.image}
                alt={testimonial.name}
                className="
                h-28
                w-28
                rounded-full
                border-4
                border-white
                object-cover
                shadow-2xl
                "
              />

              <div className="mt-6 flex items-center gap-2">
                <h2 className="text-3xl font-bold">
                  {testimonial.name}
                </h2>

                <FaCheckCircle className="text-lime-300" />
              </div>

              <p className="mt-2 text-lg text-green-100">
                {testimonial.company}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-5 text-sm text-green-100">
                <div className="flex items-center gap-2">
                  <FaBuilding />
                  <span>{testimonial.company}</span>
                </div>

                <div className="flex items-center gap-2">
                  <FaGlobeAsia />
                  <span>{testimonial.country}</span>
                </div>

                <div className="flex items-center gap-2">
                  <FaCalendarAlt />
                  <span>Verified Client</span>
                </div>
              </div>

              {/* Rating */}

              <div className="mt-6 flex items-center gap-2">
                {[...Array(testimonial.rating)].map((_, index) => (
                  <FaStar
                    key={index}
                    className="text-yellow-300"
                  />
                ))}

                <span className="ml-2 font-medium">
                  5.0 Customer Rating
                </span>
              </div>
            </div>
          </div>

          {/* Body */}

          <div className="space-y-8 p-10">
                        {/* Customer Review */}

            <div className="rounded-3xl bg-green-50 p-8">
              <FaQuoteLeft className="mb-5 text-4xl text-green-600" />

              <p className="text-lg leading-9 text-gray-700 italic">
                "{testimonial.quote}"
              </p>
            </div>

            {/* Why Clients Trust Us */}

            <div>
              <h3 className="text-2xl font-bold text-gray-900">
                Why Clients Trust Us
              </h3>

              <p className="mt-3 leading-8 text-gray-600">
                We focus on delivering premium-quality products with
                international food safety standards, reliable export logistics,
                and long-term customer relationships. Every shipment is
                carefully inspected to ensure freshness, hygiene, and complete
                customer satisfaction.
              </p>
            </div>

            {/* Highlights */}

            <div className="grid gap-5 md:grid-cols-3">

              <div className="rounded-2xl border border-green-100 bg-green-50 p-6 text-center">
                <FaBuilding className="mx-auto text-4xl text-green-700" />

                <h4 className="mt-4 text-lg font-bold text-gray-900">
                  Trusted Partner
                </h4>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Building long-term relationships with importers worldwide.
                </p>
              </div>

              <div className="rounded-2xl border border-green-100 bg-green-50 p-6 text-center">
                <FaGlobeAsia className="mx-auto text-4xl text-green-700" />

                <h4 className="mt-4 text-lg font-bold text-gray-900">
                  Global Export
                </h4>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Delivering premium products across international markets.
                </p>
              </div>

              <div className="rounded-2xl border border-green-100 bg-green-50 p-6 text-center">
                <FaCheckCircle className="mx-auto text-4xl text-green-700" />

                <h4 className="mt-4 text-lg font-bold text-gray-900">
                  Quality Assured
                </h4>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Every shipment is quality checked before dispatch.
                </p>
              </div>

            </div>

            {/* Bottom Quote */}

            <div className="rounded-2xl border-l-4 border-green-600 bg-gradient-to-r from-green-50 to-lime-50 p-6">
              <p className="italic leading-8 text-gray-700">
                "Customer satisfaction is our greatest achievement. Every
                successful delivery strengthens our commitment to quality,
                reliability and excellence in global exports."
              </p>
            </div>

            {/* Close Button */}

            <button
              onClick={onClose}
              className="
              w-full
              rounded-2xl
              bg-gradient-to-r
              from-green-600
              to-green-700
              py-4
              text-lg
              font-semibold
              text-white
              shadow-lg
              transition-all
              duration-300
              hover:-translate-y-1
              hover:shadow-[0_20px_40px_rgba(22,163,74,.35)]
              "
            >
              Close Review
            </button>

          </div>
        </motion.div>
        </div>
      </motion.div>
      
    </AnimatePresence>
  );
};

export default TestimonialModal;
         