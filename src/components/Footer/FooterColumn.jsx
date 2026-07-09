import { motion } from "framer-motion";
import { FaChevronRight } from "react-icons/fa";

const FooterColumn = ({ title, links }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* Title */}

      <h3 className="mb-7 text-2xl font-bold text-white">
        {title}
      </h3>

      {/* Links */}

      <ul className="space-y-4">

        {links.map((item, index) => (
          <li key={index}>

            <motion.a
              href={item.link || "#"}
              whileHover={{
                x: 8,
              }}
              className="group flex items-center gap-3 text-gray-300 transition-all duration-300 hover:text-green-400"
            >
              <FaChevronRight className="text-xs text-green-500 transition-transform duration-300 group-hover:translate-x-1" />

              <span>{item.title || item}</span>

            </motion.a>

          </li>
        ))}

      </ul>
    </motion.div>
  );
};

export default FooterColumn;