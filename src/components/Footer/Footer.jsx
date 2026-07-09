import { motion } from "framer-motion";
import { FaLeaf } from "react-icons/fa";

import Newsletter from "./Newsletter";
import FooterColumn from "./FooterColumn";

import {
  quickLinks,
  productLinks,
  contactInfo,
  socialLinks,
} from "./footerData";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#0B1F12] text-white">

      {/* ================= Background Glow ================= */}

      <div className="absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-green-600/20 blur-[180px]"></div>

      <div className="absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-lime-500/20 blur-[180px]"></div>

      {/* ================= Grid Pattern ================= */}

      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px),linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-8">

        {/* ================= Top ================= */}

        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            {/* Logo */}

            <div className="flex items-center gap-4">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-green-600 to-lime-500 text-3xl text-white shadow-lg">
                <FaLeaf />
              </div>

              <div>

                <h2 className="text-3xl font-extrabold">
                  Kari Patta
                </h2>

                <p className="text-green-300">
                  Industries Pvt. Ltd.
                </p>

              </div>

            </div>

            {/* Description */}

            <p className="mt-8 max-w-xl leading-8 text-gray-300">
              We manufacture and export premium quality curry leaf
              products using advanced processing technology while
              maintaining freshness, hygiene and international
              quality standards.
            </p>

          </motion.div>

          {/* Right */}

          <Newsletter />

        </div>

        {/* ================= Footer Links ================= */}

        {/* ================= Middle Section ================= */}

<div className="mt-20 grid gap-12 border-t border-white/10 pt-16 md:grid-cols-2 xl:grid-cols-4">

  {/* Quick Links */}

  <FooterColumn
    title="Quick Links"
    links={quickLinks}
  />

  {/* Products */}

  <FooterColumn
    title="Our Products"
    links={productLinks}
  />

  {/* Contact */}

  <FooterColumn
    title="Contact"
    links={contactInfo.map((item) => ({
      title: item,
      link: "#",
    }))}
  />

  {/* Social Media */}

  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7 }}
  >
    <h3 className="mb-7 text-2xl font-bold">
      Follow Us
    </h3>

    <p className="mb-6 leading-7 text-gray-300">
      Stay connected with us on social media for the latest updates,
      product launches and export news.
    </p>

    <div className="flex flex-wrap gap-4">
      {socialLinks.map((item, index) => {
        const Icon = item.icon;

        return (
          <motion.a
            key={index}
            href={item.link}
            whileHover={{
              y: -6,
              scale: 1.1,
            }}
            whileTap={{
              scale: 0.95,
            }}
            className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-xl text-white backdrop-blur-xl transition-all duration-300 hover:border-green-500 hover:bg-green-600 hover:shadow-[0_15px_35px_rgba(34,197,94,.35)]"
          >
            <Icon />
          </motion.a>
        );
      })}
    </div>
  </motion.div>

</div>

{/* ================= Bottom ================= */}

<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
  className="mt-16 border-t border-white/10 pt-8"
>
  <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

    {/* Copyright */}

    <p className="text-center text-sm leading-7 text-gray-400 md:text-left">
      © {new Date().getFullYear()}{" "}
      <span className="font-semibold text-white">
        Kari Patta Industries Pvt. Ltd.
      </span>
      <br className="md:hidden" />
      {" "}All Rights Reserved.
    </p>

    {/* Made By */}

    <p className="text-center text-sm text-gray-400">
      Designed & Developed with{" "}
      <span className="animate-pulse text-red-500">❤</span>{" "}
      by{" "}
      <span className="font-semibold text-green-400">
        Kari Patta Industries
      </span>
    </p>

    {/* Scroll To Top */}

    <motion.button
      whileHover={{
        scale: 1.1,
        y: -4,
      }}
      whileTap={{
        scale: 0.95,
      }}
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-green-600 to-green-500 text-xl text-white shadow-lg transition-all duration-300 hover:shadow-[0_20px_40px_rgba(34,197,94,.4)]"
    >
      ↑
    </motion.button>

  </div>
</motion.div>

      </div>

    </footer>
  );
};

export default Footer;