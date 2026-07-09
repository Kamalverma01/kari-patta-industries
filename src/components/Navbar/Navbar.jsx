import { useEffect, useState } from "react";
import {
  FaBars,
  FaTimes,
  FaLeaf,
} from "react-icons/fa";

import TopBar from "./TopBar";
import MobileMenu from "./MobileMenu";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Products", href: "#products" },
  { name: "Manufacturing", href: "#manufacturing" },
  { name: "Quality", href: "#quality" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = document.querySelectorAll("section[id]");

      sections.forEach((section) => {
        const top = section.offsetTop - 140;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");

        if (
          window.scrollY >= top &&
          window.scrollY < top + height
        ) {
          setActiveSection(id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  return (
    <>
      <TopBar />

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/20 bg-white/90 shadow-xl backdrop-blur-xl"
            : "bg-white shadow-md"
        }`}
      >
        <div className="mx-auto max-w-[88rem] px-6">

          <div className="flex h-20 items-center justify-between">

            {/* Logo */}

            <a
              href="#home"
              className="group flex items-center gap-3"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-green-700 to-green-500 transition duration-300 group-hover:rotate-12 group-hover:scale-110">
                <FaLeaf className="text-2xl text-white" />
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#1B5E20]">
                  Kari Patta
                </h2>

                <p className="text-xs text-gray-500">
                  Industries
                </p>
              </div>
            </a>

            {/* Desktop Menu */}

            <nav className="hidden items-center gap-10 lg:flex">

              {navLinks.map((item) => {
                const active =
                  activeSection ===
                  item.href.replace("#", "");

                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`relative font-medium transition-all duration-300 ${
                      active
                        ? "text-green-700"
                        : "text-gray-700 hover:text-green-700"
                    }`}
                  >
                    {item.name}

                    <span
                      className={`absolute -bottom-2 left-0 h-[2px] bg-green-600 transition-all duration-300 ${
                        active
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Quote Button */}

            <div className="hidden lg:block">

              <button className="rounded-full bg-gradient-to-r from-green-700 to-green-500 px-7 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(34,197,94,.35)]">
                Get Quote
              </button>

            </div>

            {/* Mobile */}

            <button
              className="text-2xl lg:hidden"
              onClick={() =>
                setMenuOpen(!menuOpen)
              }
            >
              {menuOpen ? (
                <FaTimes />
              ) : (
                <FaBars />
              )}
            </button>

          </div>

        </div>

      </header>

      <MobileMenu
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />
    </>
  );
};

export default Navbar;