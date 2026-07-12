import { motion } from "framer-motion";
import {
  FaPaperPlane,
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaBuilding,
  FaLeaf,
  FaShieldAlt,
  FaClock,
} from "react-icons/fa";

const ContactForm = () => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: 60,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="
      relative
      overflow-hidden
      rounded-[36px]
      border
      border-white/40
      bg-white/80
      p-8
      shadow-[0_35px_90px_rgba(34,197,94,.18)]
      backdrop-blur-xl
      lg:p-10
      "
    >
      {/* Background Glow */}

      <div
        className="
        absolute
        -top-24
        -right-24
        h-72
        w-72
        rounded-full
        bg-green-200/40
        blur-3xl
        "
      />

      <div
        className="
        absolute
        -bottom-20
        -left-20
        h-60
        w-60
        rounded-full
        bg-lime-200/40
        blur-3xl
        "
      />

      <div className="relative z-10">

        {/* Small Badge */}

        <span
          className="
          inline-flex
          items-center
          gap-2
          rounded-full
          bg-green-100
          px-4
          py-2
          text-sm
          font-semibold
          text-green-700
          "
        >
          <FaLeaf />

          Business Inquiry
        </span>

        {/* Heading */}

        <h2
          className="
          mt-5
          text-4xl
          font-extrabold
          text-gray-900
          "
        >
          Request a Free Quote
        </h2>

        <p
          className="
          mt-4
          max-w-xl
          leading-8
          text-gray-600
          "
        >
          Looking for premium curry leaves, export services or bulk
          manufacturing? Fill out the form and our export team will
          contact you within 24 hours.
        </p>

        {/* Trust Badges */}

        <div
          className="
          mt-8
          grid
          grid-cols-3
          gap-4
          "
        >
          <div
            className="
            flex
            items-center
            gap-3
            rounded-2xl
            bg-green-50
            p-4
            "
          >
            <FaClock className="text-xl text-green-700" />

            <div>
              <h4 className="font-bold text-gray-900">
                24 Hours
              </h4>

              <p className="text-xs text-gray-500">
                Response Time
              </p>
            </div>
          </div>

          <div
            className="
            flex
            items-center
            gap-3
            rounded-2xl
            bg-green-50
            p-4
            "
          >
            <FaShieldAlt className="text-xl text-green-700" />

            <div>
              <h4 className="font-bold text-gray-900">
                Secure
              </h4>

              <p className="text-xs text-gray-500">
                Your Data
              </p>
            </div>
          </div>

          <div
            className="
            flex
            items-center
            gap-3
            rounded-2xl
            bg-green-50
            p-4
            "
          >
            <FaPaperPlane className="text-xl text-green-700" />

            <div>
              <h4 className="font-bold text-gray-900">
                Export
              </h4>

              <p className="text-xs text-gray-500">
                Worldwide
              </p>
            </div>
          </div>
        </div>

        {/* Form Starts */}

        <form className="mt-10 space-y-6">
                    {/* Full Name & Email */}

          <div className="grid gap-6 md:grid-cols-2">

            <div className="relative">

              <label className="mb-2 block font-semibold text-gray-700">
                Full Name
              </label>

              <FaUser className="absolute left-5 top-[53px] text-green-600" />

              <input
                type="text"
                placeholder="John Anderson"
                className="
                w-full
                rounded-2xl
                border
                border-gray-200
                bg-white
                py-4
                pl-14
                pr-5
                outline-none
                transition-all
                duration-300
                focus:border-green-600
                focus:ring-4
                focus:ring-green-100
                "
              />

            </div>

            <div className="relative">

              <label className="mb-2 block font-semibold text-gray-700">
                Email Address
              </label>

              <FaEnvelope className="absolute left-5 top-[53px] text-green-600" />

              <input
                type="email"
                placeholder="john@example.com"
                className="
                w-full
                rounded-2xl
                border
                border-gray-200
                bg-white
                py-4
                pl-14
                pr-5
                outline-none
                transition-all
                duration-300
                focus:border-green-600
                focus:ring-4
                focus:ring-green-100
                "
              />

            </div>

          </div>



          {/* Phone & Company */}

          <div className="grid gap-6 md:grid-cols-2">

            <div className="relative">

              <label className="mb-2 block font-semibold text-gray-700">
                Phone Number
              </label>

              <FaPhoneAlt className="absolute left-5 top-[53px] text-green-600" />

              <input
                type="tel"
                placeholder="+91 9876543210"
                className="
                w-full
                rounded-2xl
                border
                border-gray-200
                bg-white
                py-4
                pl-14
                pr-5
                outline-none
                transition-all
                duration-300
                focus:border-green-600
                focus:ring-4
                focus:ring-green-100
                "
              />

            </div>

            <div className="relative">

              <label className="mb-2 block font-semibold text-gray-700">
                Company Name
              </label>

              <FaBuilding className="absolute left-5 top-[53px] text-green-600" />

              <input
                type="text"
                placeholder="ABC Exports Pvt. Ltd."
                className="
                w-full
                rounded-2xl
                border
                border-gray-200
                bg-white
                py-4
                pl-14
                pr-5
                outline-none
                transition-all
                duration-300
                focus:border-green-600
                focus:ring-4
                focus:ring-green-100
                "
              />

            </div>

          </div>



          {/* Product */}

          <div>

            <label className="mb-2 block font-semibold text-gray-700">
              Select Product
            </label>

            <select
              className="
              w-full
              rounded-2xl
              border
              border-gray-200
              bg-white
              px-5
              py-4
              outline-none
              transition-all
              duration-300
              focus:border-green-600
              focus:ring-4
              focus:ring-green-100
              "
            >
              <option>Curry Leaves</option>

              <option>Dried Curry Leaves</option>

              <option>Curry Leaf Powder</option>

              <option>Bulk Export Order</option>

              <option>Private Label Manufacturing</option>

            </select>

          </div>



          {/* Message */}

          <div>

            <label className="mb-2 block font-semibold text-gray-700">
              Your Message
            </label>

            <textarea
              rows={6}
              placeholder="Tell us about your requirements..."
              className="
              w-full
              resize-none
              rounded-2xl
              border
              border-gray-200
              bg-white
              px-5
              py-4
              outline-none
              transition-all
              duration-300
              focus:border-green-600
              focus:ring-4
              focus:ring-green-100
              "
            />

          </div>
                    {/* Bottom Info */}

          <div className="flex flex-col gap-4 pt-2 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex items-center gap-3 text-sm text-gray-500">

              <FaShieldAlt className="text-green-600" />

              <span>
                Your information is 100% secure and will never be shared.
              </span>

            </div>

            <div className="flex items-center gap-2 text-sm font-medium text-green-700">

              <FaLeaf />

              <span>Trusted by 250+ Global Clients</span>

            </div>

          </div>



          {/* Submit Button */}

          <motion.button

            whileHover={{
              scale: 1.02,
              y: -2,
            }}

            whileTap={{
              scale: .98,
            }}

            className="
            group
            relative
            mt-2
            flex
            w-full
            items-center
            justify-center
            gap-3
            overflow-hidden
            rounded-2xl
            bg-gradient-to-r
            from-green-700
            via-green-600
            to-lime-500
            px-8
            py-4
            text-lg
            font-bold
            text-white
            shadow-[0_20px_40px_rgba(22,163,74,.35)]
            transition-all
            duration-500
            hover:shadow-[0_25px_55px_rgba(22,163,74,.45)]
            "

          >

            <span
              className="
              absolute
              left-[-120%]
              top-0
              h-full
              w-full
              rotate-12
              bg-white/20
              transition-all
              duration-700
              group-hover:left-[120%]
              "
            />

            <span className="relative z-10">
              Send Inquiry
            </span>

            <FaPaperPlane
              className="
              relative
              z-10
              transition-transform
              duration-300
              group-hover:translate-x-1
              group-hover:-translate-y-1
              "
            />

          </motion.button>



          {/* Footer */}

          <div className="border-t border-green-100 pt-6 text-center">

            <p className="text-sm leading-7 text-gray-500">

              By submitting this form you agree to our response policy.
              Our export team usually replies within
              <span className="font-semibold text-green-700">
                {" "}24 business hours
              </span>
              .

            </p>

          </div>

        </form>

      </div>

    </motion.div>
  );
};

export default ContactForm;
       