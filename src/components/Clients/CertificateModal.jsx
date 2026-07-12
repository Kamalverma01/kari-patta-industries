import { AnimatePresence, motion } from "framer-motion";
import {
  FaAward,
  FaCertificate,
  FaCheckCircle,
  FaGlobeAsia,
  FaShieldAlt,
  FaTimes,
} from "react-icons/fa";

const CertificateModal = ({ certificate, onClose }) => {
  if (!certificate) return null;

  const Icon = certificate.icon;

  const benefits = [
    "International Quality Standards",
    "100% Quality Assurance",
    "Export Ready Products",
    "Government Compliance",
    "Premium Manufacturing",
    "Safe & Hygienic Processing",
  ];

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
            initial={{ scale: 0.85, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 40 }}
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

              <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-white/10 blur-3xl"></div>

              <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-lime-300/20 blur-3xl"></div>

              <motion.div
                animate={{
                  y: [0, -8, 0],
                  rotate: [0, 6, -6, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                }}
                className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-white/20 text-5xl backdrop-blur-md"
              >
                <Icon />
              </motion.div>

              <h2 className="text-4xl font-bold">
                {certificate.title}
              </h2>

              <div className="mt-5 h-1 w-24 rounded-full bg-white/40"></div>

              <p className="mt-5 leading-8 text-green-100">
                {certificate.description}
              </p>

            </div>

            {/* Body */}

            <div className="space-y-8 p-10">

              <h3 className="text-2xl font-bold text-gray-900">
                Why This Certification Matters?
              </h3>

              <p className="leading-8 text-gray-600">
                Our certifications demonstrate our commitment to food
                safety, international manufacturing standards, premium
                quality, and customer satisfaction. Every product is
                manufactured under strict quality control procedures.
              </p>

              {/* Benefits */}

              <div className="grid gap-4 md:grid-cols-2">

                {benefits.map((benefit) => (
                  <motion.div
                    key={benefit}
                    whileHover={{
                      y: -4,
                      scale: 1.02,
                    }}
                    className="flex items-center gap-3 rounded-2xl border border-green-100 bg-green-50 p-4 transition-all duration-300 hover:border-green-500 hover:bg-green-100"
                  >
                    <FaCheckCircle className="text-green-600" />

                    <span className="font-medium text-gray-700">
                      {benefit}
                    </span>
                  </motion.div>
                ))}

              </div>

              {/* Stats */}

              <div className="grid grid-cols-3 gap-5">

                <div className="rounded-2xl bg-green-50 p-5 text-center">
                  <FaCertificate className="mx-auto text-3xl text-green-700" />
                  <h4 className="mt-3 text-2xl font-bold">100%</h4>
                  <p className="text-sm text-gray-600">
                    Certified
                  </p>
                </div>

                <div className="rounded-2xl bg-green-50 p-5 text-center">
                  <FaShieldAlt className="mx-auto text-3xl text-green-700" />
                  <h4 className="mt-3 text-2xl font-bold">Safe</h4>
                  <p className="text-sm text-gray-600">
                    Processing
                  </p>
                </div>

                <div className="rounded-2xl bg-green-50 p-5 text-center">
                  <FaGlobeAsia className="mx-auto text-3xl text-green-700" />
                  <h4 className="mt-3 text-2xl font-bold">Global</h4>
                  <p className="text-sm text-gray-600">
                    Standards
                  </p>
                </div>

              </div>

              {/* Quote */}

              <div className="rounded-2xl border-l-4 border-green-600 bg-green-50 p-6">
                <FaAward className="mb-3 text-2xl text-green-700" />

                <p className="italic leading-7 text-gray-700">
                  "Quality is never an accident. It is always the result of
                  intelligent effort, strict standards and continuous
                  improvement."
                </p>
              </div>

              {/* Button */}

              <button
                onClick={onClose}
                className="w-full rounded-2xl bg-gradient-to-r from-green-600 to-green-700 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(22,163,74,.35)]"
              >
                Close
              </button>

            </div>
          </motion.div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CertificateModal;