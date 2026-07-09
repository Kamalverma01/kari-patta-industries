import { motion } from "framer-motion";

import Section from "../UI/Section/Section";
import Container from "../UI/Container/Container";

import CTAButtons from "./CTAButtons";
import CTAStats from "./CTAStats";

const CTA = () => {
  return (
    <Section className="relative overflow-hidden bg-gradient-to-r from-green-900 via-green-700 to-lime-700">

      {/* Background Glow */}

      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.2, 0.45, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute -left-32 top-0 h-[28rem] w-[28rem] rounded-full bg-green-400 blur-[140px]"
      />

      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.15, 0.35, 0.15],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute -right-32 bottom-0 h-[30rem] w-[30rem] rounded-full bg-lime-300 blur-[170px]"
      />

      {/* Grid Pattern */}

      <div className="absolute inset-0 opacity-[0.05]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px),linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <Container>

        <div className="relative z-10 text-center">

          {/* Badge */}

          <motion.span
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-[3px] text-green-100 backdrop-blur-xl"
          >
            🌿 Premium Export Partner
          </motion.span>

          {/* Heading */}

          <motion.h2
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.2,
            }}
            className="mx-auto mt-8 max-w-4xl text-4xl font-extrabold leading-tight text-white md:text-6xl"
          >
            Ready To Import Premium
            <br />
            Curry Leaf Products?
          </motion.h2>

          {/* Description */}

          <motion.p
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.35,
            }}
            className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-green-100"
          >
            Partner with us for premium quality curry leaf products,
            international export standards, hygienic manufacturing and
            reliable worldwide delivery.
          </motion.p>

          {/* Buttons */}

          <CTAButtons />

          {/* Stats */}

          <CTAStats />

        </div>

      </Container>
    </Section>
  );
};

export default CTA;