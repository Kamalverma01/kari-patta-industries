import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

import contactData from "./contactData";
import ContactCard from "./ContactCard";

const socialLinks = [
  {
    icon: FaFacebookF,
    link: "#",
  },
  {
    icon: FaInstagram,
    link: "#",
  },
  {
    icon: FaLinkedinIn,
    link: "#",
  },
  {
    icon: FaTwitter,
    link: "#",
  },
];

const ContactInfo = () => {
  return (
    <div>

      {/* Heading */}

      <motion.span
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="inline-block rounded-full bg-green-100 px-5 py-2 text-sm font-semibold text-green-700"
      >
        Contact Information
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.6,
          delay: 0.2,
        }}
        className="mt-5 text-4xl font-extrabold text-gray-900"
      >
        Let's Build
        <br />
        Something Great Together
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.6,
          delay: 0.3,
        }}
        className="mt-5 max-w-xl leading-8 text-gray-600"
      >
        We are always ready to help you with product inquiries,
        export information, pricing, custom packaging and bulk
        manufacturing solutions.
      </motion.p>

      {/* Cards */}

      <div className="mt-10 space-y-5">

        {contactData.map((item, index) => (
          <ContactCard
            key={item.id}
            item={item}
            index={index}
          />
        ))}

      </div>

      {/* Social */}

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.6,
          delay: 0.4,
        }}
        className="mt-10"
      >
        <h3 className="mb-5 text-xl font-bold text-gray-900">
          Follow Us
        </h3>

        <div className="flex gap-4">

          {socialLinks.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.a
                key={index}
                href={item.link}
                whileHover={{
                  scale: 1.15,
                  y: -5,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-green-600 to-green-500 text-xl text-white shadow-lg transition-all duration-300 hover:shadow-[0_20px_40px_rgba(34,197,94,0.35)]"
              >
                <Icon />
              </motion.a>
            );
          })}

        </div>

      </motion.div>

    </div>
  );
};

export default ContactInfo;