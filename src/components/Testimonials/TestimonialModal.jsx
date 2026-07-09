import { AnimatePresence, motion } from "framer-motion";
import {
  FaBuilding,
  FaGlobeAsia,
  FaQuoteLeft,
  FaStar,
  FaTimes,
} from "react-icons/fa";

const TestimonialModal = ({ testimonial, onClose }) => {
  if (!testimonial) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 overflow-y-auto bg-black/70 p-4 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="flex min-h-screen items-center justify-center py-8">

          <motion.div
            initial={{
              scale: 0.85,
              opacity: 0,
              y: 40,
            }}
            animate={{
              scale: 1,
              opacity: 1,
              y: 0,
            }}
            exit={{
              scale: 0.85,
              opacity: 0,
              y: 40,
            }}
            transition={{ duration: 0.35 }}
            className="modal-scroll relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[32px] bg-white shadow-[0_40px_100px_rgba(0,0,0,.35)]"
          >

            {/* Close */}

            <button
              onClick={onClose}
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-all duration-300 hover:rotate-90 hover:bg-red-500"
            >
              <FaTimes />
            </button>

            {/* Header */}

            <div className="relative overflow-hidden bg-gradient-to-br from-green-800 via-green-700 to-lime-600 p-10 text-white">

              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-3xl"></div>

              <div className="absolute -left-10 bottom-0 h-36 w-36 rounded-full bg-lime-300/20 blur-3xl"></div>

              <motion.img
                whileHover={{
                  scale: 1.08,
                }}
                src={testimonial.image}
                alt={testimonial.name}
                className="relative z-10 mb-6 h-24 w-24 rounded-full border-4 border-white object-cover shadow-xl"
              />

              <h2 className="relative z-10 text-3xl font-bold">
                {testimonial.name}
              </h2>

              <p className="mt-2 text-green-100">
                {testimonial.company}
              </p>

              <div className="mt-4 flex items-center gap-2 text-green-100">
                <FaGlobeAsia />
                {testimonial.country}
              </div>

            </div>

            {/* Body */}

            <div className="space-y-8 p-10">

              {/* Rating */}

              <div className="flex justify-center gap-2">

                {[...Array(testimonial.rating)].map((_, index) => (
                  <FaStar
                    key={index}
                    className="text-2xl text-yellow-400"
                  />
                ))}

              </div>

              {/* Quote */}

              <div className="rounded-3xl bg-green-50 p-8">

                <FaQuoteLeft className="mb-4 text-4xl text-green-600" />

                <p className="text-lg leading-9 text-gray-700 italic">
                  "{testimonial.quote}"
                </p>

              </div>

              {/* Details */}

              <div className="grid gap-5 md:grid-cols-2">

                <div className="rounded-2xl border border-green-100 bg-green-50 p-5">

                  <FaBuilding className="mb-3 text-3xl text-green-700" />

                  <h4 className="font-bold text-gray-900">
                    Company
                  </h4>

                  <p className="mt-2 text-gray-600">
                    {testimonial.company}
                  </p>

                </div>

                <div className="rounded-2xl border border-green-100 bg-green-50 p-5">

                  <FaGlobeAsia className="mb-3 text-3xl text-green-700" />

                  <h4 className="font-bold text-gray-900">
                    Country
                  </h4>

                  <p className="mt-2 text-gray-600">
                    {testimonial.country}
                  </p>

                </div>

              </div>

              {/* Bottom Quote */}

              <div className="rounded-2xl border-l-4 border-green-600 bg-green-50 p-6">

                <p className="italic leading-8 text-gray-700">
                  "Customer satisfaction is the foundation of our business.
                  Every review motivates us to deliver even better quality,
                  packaging and service across the globe."
                </p>

              </div>

              {/* Close */}

              <button
                onClick={onClose}
                className="w-full rounded-2xl bg-gradient-to-r from-green-600 to-green-700 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(22,163,74,.35)]"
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