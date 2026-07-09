import { motion } from "framer-motion";
import { FaPaperPlane } from "react-icons/fa";

const ContactForm = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden rounded-[32px] border border-green-100 bg-white p-8 shadow-[0_25px_70px_rgba(34,197,94,0.15)] lg:p-10"
    >
      {/* Background Glow */}

      <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-green-100/40 blur-3xl"></div>

      <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-lime-100/40 blur-3xl"></div>

      <div className="relative z-10">

        <h2 className="text-3xl font-extrabold text-gray-900">
          Send Us a Message
        </h2>

        <p className="mt-3 leading-7 text-gray-600">
          Fill out the form below and our team will get back to you within
          24 hours.
        </p>

        <form className="mt-8 space-y-6">

          {/* Name & Email */}

          <div className="grid gap-6 md:grid-cols-2">

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Full Name
              </label>

              <input
                type="text"
                placeholder="John Anderson"
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none transition-all duration-300 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-100"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Email Address
              </label>

              <input
                type="email"
                placeholder="john@example.com"
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none transition-all duration-300 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-100"
              />
            </div>

          </div>

          {/* Phone & Company */}

          <div className="grid gap-6 md:grid-cols-2">

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Phone Number
              </label>

              <input
                type="tel"
                placeholder="+91 9876543210"
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none transition-all duration-300 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-100"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Company Name
              </label>

              <input
                type="text"
                placeholder="ABC Exports Pvt Ltd"
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none transition-all duration-300 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-100"
              />
            </div>

          </div>

          {/* Product */}

          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Select Product
            </label>

            <select
              className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none transition-all duration-300 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-100"
            >
              <option>Curry Leaves</option>
              <option>Curry Leaf Powder</option>
              <option>Dried Curry Leaves</option>
              <option>Custom Bulk Order</option>
            </select>
          </div>

          {/* Message */}

          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Message
            </label>

            <textarea
              rows={6}
              placeholder="Write your inquiry..."
              className="w-full resize-none rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none transition-all duration-300 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-100"
            />
          </div>

          {/* Button */}

          <motion.button
            whileHover={{
              scale: 1.03,
              y: -3,
            }}
            whileTap={{
              scale: 0.97,
            }}
            className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-green-700 to-green-600 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-[0_20px_40px_rgba(22,163,74,.35)]"
          >
            Send Inquiry

            <FaPaperPlane />
          </motion.button>

        </form>

      </div>
    </motion.div>
  );
};

export default ContactForm;