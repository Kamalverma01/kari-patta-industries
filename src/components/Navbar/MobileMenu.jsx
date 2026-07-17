import { motion, AnimatePresence } from "framer-motion";
import { FaLeaf, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const navLinks = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Products", to: "/products" },
  { name: "Manufacturing", to: "/manufacturing" },
  { name: "Quality", to: "/quality" },
  { name: "Contact", to: "/contact" },
];

const MobileMenu = ({ menuOpen, setMenuOpen }) => {
  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setMenuOpen(false)}
        >
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.35 }}
            onClick={(e) => e.stopPropagation()}
            className="h-full w-80 bg-white shadow-2xl"
          >
            {/* Logo */}

            <div className="flex items-center gap-3 border-b p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-green-700 to-green-500 text-white">
                <FaLeaf />
              </div>

              <div>
                <h2 className="text-xl font-bold text-green-800">
                  Kari Patta
                </h2>

                <p className="text-xs text-gray-500">
                  Industries
                </p>
              </div>
            </div>

            {/* Menu */}

            <nav className="flex flex-col px-6 py-8">
              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-4 text-lg font-medium text-gray-700 transition-all duration-300 hover:bg-green-50 hover:text-green-700"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Bottom */}

            <div className="absolute bottom-8 left-6 right-6">
              <button
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-green-700 to-green-500 py-4 font-semibold text-white transition hover:shadow-lg"
                onClick={() => setMenuOpen(false)}
              >
                Get Quote
                <FaArrowRight />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;