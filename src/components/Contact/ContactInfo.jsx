import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaClock,
  FaGlobeAsia,
  FaShieldAlt,
  FaBoxes,

  
} from "react-icons/fa";

import leaf from "../../assets/images/products/leaf.png";
import ContactCard from "./ContactCard";
import contactData from "./contactData";

const featureBadges = [
  {
    id: 1,
    icon: FaClock,
    title: "24 Hour",
    subtitle: "Response",
  },
  {
    id: 2,
    icon: FaGlobeAsia,
    title: "Global",
    subtitle: "Export",
  },
  {
    id: 3,
    icon: FaShieldAlt,
    title: "ISO",
    subtitle: "Certified",
  },
  {
    id: 4,
    icon: FaBoxes,
    title: "Bulk Order",
    subtitle: "Available",
  },
];

const socialLinks = [
  {
    id: 1,
    icon: FaFacebookF,
    link: "#",
  },
  {
    id: 2,
    icon: FaInstagram,
    link: "#",
  },
  {
    id: 3,
    icon: FaLinkedinIn,
    link: "#",
  },
  {
    id: 4,
    icon: FaTwitter,
    link: "#",
  },
];

const ContactInfo = () => {
  return (
    <div>

      {/* Small Badge */}

      <motion.span
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="
        inline-flex
        items-center
        rounded-full
        bg-green-100
        px-5
        py-2
        text-sm
        font-semibold
        text-green-700
        "
      >
        Contact Information
      </motion.span>

      {/* Heading */}

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: .6,
          delay: .15,
        }}
        className="
        mt-5
        text-4xl
        font-extrabold
        leading-tight
        text-gray-900
        lg:text-5xl
        "
      >
        Let's Build
        <br />
        Something Great
        <span className="block text-green-700">
          Together
        </span>
      </motion.h2>

      {/* Description */}

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: .6,
          delay: .3,
        }}
        className="
        mt-6
        max-w-xl
        leading-8
        text-gray-600
        "
      >
        We help businesses across the globe with premium curry leaf
        products, private labeling, export solutions and reliable
        manufacturing backed by international quality standards.
      </motion.p>

      {/* Feature Badges */}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: .6,
          delay: .4,
        }}
        className="
        mt-10
        grid
        grid-cols-2
        gap-4
        lg:grid-cols-4
        "
      >
        {featureBadges.map((item) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.id}
              whileHover={{
                y: -6,
                scale: 1.03,
              }}
              className="
              group
              flex
              items-center
              gap-3
              rounded-2xl
              border
              border-green-100
              bg-white
              px-4
              py-4
              shadow-md
              transition-all
              duration-500
              hover:border-green-500
              hover:shadow-[0_20px_40px_rgba(34,197,94,.15)]
              "
            >
              <div
                className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-xl
                bg-green-50
                text-xl
                text-green-700
                transition-all
                duration-500
                group-hover:rotate-12
                group-hover:scale-110
                "
              >
                <Icon />
              </div>

              <div>

                <h4 className="text-sm font-bold text-gray-900">
                  {item.title}
                </h4>

                <p className="text-xs text-gray-500">
                  {item.subtitle}
                </p>

              </div>

            </motion.div>
          );
        })}
      </motion.div>

      {/* Contact Cards */}

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {contactData.map((item, index) => (
          <ContactCard
            key={item.id}
            item={item}
            index={index}
          />
        ))}
      </div>
           



      {/* Business Stats */}

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: .7,
          delay: .4,
        }}
        className="
        mt-10
        grid
        grid-cols-3
        gap-4
        "
      >

        <div
          className="
          rounded-3xl
          border
          border-green-100
          bg-white
          p-5
          text-center
          shadow-lg
          "
        >
          <h3 className="text-3xl font-extrabold text-green-700">
            15+
          </h3>

          <p className="mt-1 text-sm text-gray-600">
            Export Countries
          </p>
        </div>

        <div
          className="
          rounded-3xl
          border
          border-green-100
          bg-white
          p-5
          text-center
          shadow-lg
          "
        >
          <h3 className="text-3xl font-extrabold text-green-700">
            250+
          </h3>

          <p className="mt-1 text-sm text-gray-600">
            Happy Clients
          </p>
        </div>

        <div
          className="
          rounded-3xl
          border
          border-green-100
          bg-white
          p-5
          text-center
          shadow-lg
          "
        >
          <h3 className="text-3xl font-extrabold text-green-700">
            24/7
          </h3>

          <p className="mt-1 text-sm text-gray-600">
            Support
          </p>
        </div>

      </motion.div>



      {/* Follow Us */}

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: .6,
          delay: .5,
        }}
        className="mt-12"
      >

        <h3 className="text-xl font-bold text-gray-900">
          Follow Our Journey
        </h3>

        <p className="mt-2 text-gray-600">
          Stay connected for new products, export updates and company news.
        </p>

        <div className="mt-6 flex gap-4">

          {socialLinks.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.a
                key={index}
                href={item.link}
                whileHover={{
                  y: -6,
                  scale: 1.12,
                }}
                whileTap={{
                  scale: .95,
                }}
                className="
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-2xl
                bg-white
                text-xl
                text-green-700
                shadow-lg
                ring-1
                ring-green-100
                transition-all
                duration-300
                hover:bg-gradient-to-r
                hover:from-green-700
                hover:to-green-500
                hover:text-white
                "
              >

                <Icon />

              </motion.a>

            );

          })}

        </div>

      </motion.div>



      {/* Decorative Leaf */}

      <motion.img
        animate={{
          y: [0, -10, 0],
          rotate: [0, 4, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        src={leaf}
        alt="Leaf"
        className="
        absolute
        -bottom-10
        -left-10
        w-48
        opacity-10
        pointer-events-none
        "
      />

    </div>
  );}

  export default ContactInfo;