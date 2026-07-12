import whyChooseData from "./whyChooseData";
import WhyChooseCard from "./WhyChooseCard";

import SectionHeader from "../UI/Section/SectionHeader/SectionHeader";
import Section from "../UI/Section/Section";
import Container from "../UI/Container/Container";

import { FaLeaf } from "react-icons/fa";
import { motion } from "framer-motion";

import whyChooseImage from "../../assets/images/about/leaf.jpeg";

const WhyChooseUs = () => {
  return (
    <Section background="light">
      <Container>
        <div className="grid items-center gap-20 xl:grid-cols-[620px_1fr]">
          {/* LEFT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="group relative overflow-hidden rounded-[32px] border border-green-200 shadow-[0_25px_60px_rgba(0,0,0,0.18)]">
              {/* IMAGE */}
              <img
                src={whyChooseImage}
                alt="Why Choose Kari Patta Industries"
                className="h-[700px] w-full object-cover transition duration-700 group-hover:scale-110"
              />

              {/* PREMIUM OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-green-950/90 via-green-900/20 to-transparent" />

              {/* EXPERIENCE BADGE */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="absolute left-8 top-8 z-20 rounded-2xl bg-white/95 px-6 py-5 shadow-2xl backdrop-blur"
              >
                <h3 className="text-4xl font-black text-green-700">25+</h3>
                <p className="text-sm font-semibold text-gray-700">
                  Years Experience
                </p>
              </motion.div>

              {/* FLOATING CARD 1 */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="absolute right-5 top-36 z-20 rounded-2xl bg-white/95 px-5 py-4 shadow-2xl backdrop-blur"
              >
                <p className="text-3xl font-black text-green-700">100%</p>
                <p className="text-sm font-semibold text-gray-600">
                  Natural Products
                </p>
              </motion.div>

              {/* FLOATING CARD 2 */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
                className="absolute left-8 tab-20 bottom-40 z-20 rounded-2xl bg-white/95 px-5 py-4 shadow-2xl backdrop-blur"
              >
                <p className="text-3xl font-black text-green-700">24/7</p>
                <p className="text-sm font-semibold text-gray-600">
                  Customer Support
                </p>
              </motion.div>

              {/* FLOATING CARD 3 */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                }}
                className="absolute right-6 bottom-12 z-20 rounded-2xl bg-green-700 px-5 py-4 text-white shadow-2xl"
              >
                <p className="text-2xl font-bold">Premium</p>
                <p className="text-sm">Export Quality</p>
              </motion.div>

              {/* BOTTOM CONTENT */}
              <div className="absolute bottom-20 left-6 right-5 z-10 text-white">
                <div className="mb-3 flex items-center gap-2">
                  <FaLeaf className="text-green-400" />
                  <span className="text-sm font-semibold uppercase tracking-[4px]">
                    Premium Agriculture
                  </span>
                </div>

                <h3 className="text-4xl font-extrabold leading-tight">
                  Naturally Grown.
                  <br />
                  Globally Trusted.
                </h3>
              </div>
            </div>

            {/* GREEN GLOW */}
            <div className="absolute -bottom-8 left-12 right-12 h-10 rounded-full bg-green-500/20 blur-3xl"></div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <div className="-mt-8 lg:-mt-10">
  <SectionHeader
    badge="Why Choose Us"
    title="Why Businesses Trust Kari Patta Industries"
    description="From sustainable farming to advanced processing, we deliver premium curry leaf products with exceptional freshness, consistent quality, and reliable global supply."
  />

  <div className="mt-1 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
    {whyChooseData.map((item, index) => (
      <WhyChooseCard
        key={item.id}
        item={item}
        index={index}
      />
    ))}
  </div>
</div>
        </div>
      </Container>

      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute -left-28 top-24 h-80 w-80 rounded-full bg-green-300/20 blur-[140px]" />

      <div className="pointer-events-none absolute -right-28 bottom-0 h-96 w-96 rounded-full bg-lime-300/20 blur-[140px]" />
    </Section>
  );
};

export default WhyChooseUs;