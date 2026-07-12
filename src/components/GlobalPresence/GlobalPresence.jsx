import Section from "../UI/Section/Section";
import Container from "../UI/Container/Container";
import SectionHeader from "../UI/Section/SectionHeader/SectionHeader";

import { motion } from "framer-motion";

import WorldMap from "./WorldMap";


const GlobalPresence = () => {
  return (
    <Section
      background="light"
      className="relative overflow-hidden pt-8 pb-12"
    >
    
      {/* Background Blur */}

      <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-green-100/40 blur-3xl" />

      <div className="absolute -right-40 bottom-0 h-[34rem] w-[34rem] rounded-full bg-lime-100/30 blur-3xl" />

      <Container>

        <SectionHeader
          badge="Global Presence"
          title="Delivering Excellence Across The Globe"
          description="From India to international markets, our premium curry leaf products reach customers worldwide with trusted logistics, export-grade packaging and uncompromising quality."
        />

        {/* Hero Card */}

        <motion.div
          initial={{
            opacity: 0,
            y: 60,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
          relative
          mt-8
          overflow-hidden
          rounded-[42px]
          border
          border-white/10
          bg-gradient-to-br
          from-[#042b18]
          via-[#0b5d2c]
          to-[#5b9a30]
          p-2
md:p-4
          shadow-[0_35px_90px_rgba(0,0,0,.35)]
          "
        >

          {/* Decorative Glow */}

          <div className="absolute -right-28 -top-28 h-96 w-96 rounded-full bg-white/10 blur-3xl" />

          <div className="absolute -left-28 bottom-0 h-80 w-80 rounded-full bg-lime-300/20 blur-3xl" />

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,.12),transparent_55%)]" />

       <div
 className="
 relative
 z-10
 grid
 items-center
 gap-6
 lg:grid-cols-[0.9fr_1.1fr]
 "
>

            {/* Left Side */}

            <motion.div
              initial={{
                opacity: 0,
                x: -60,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
              }}
              className="text-white"
            >

              <span
                className="
                inline-flex
                items-center
                rounded-full
                border
                border-white/20
                bg-white/10
                px-5
                py-2
                text-sm
                font-semibold
                backdrop-blur-md
                "
              >
                🌍 International Export Network
              </span>

              <h2
                className="
               mt-3
text-3xl
font-extrabold
leading-tight
md:text-5xl
                "
              >
                <span className="bg-gradient-to-r from-white to-lime-300 bg-clip-text text-transparent">
                  From India
                </span>

                <br />

                <span className="bg-gradient-to-r from-lime-300 to-white bg-clip-text text-transparent">
                  To The World
                </span>
              </h2>

              <p
                className="
               mt-3
max-w-lg
text-base
leading-7
                "
              >
                We proudly export premium-quality curry leaf products across
                international markets with strict quality standards, advanced
                packaging and reliable global logistics.
              </p>

              <button
                className="
                mt-4
                rounded-full
                bg-white
                px-6
                py-3
                font-semibold
                text-green-700
                transition-all
                duration-300
                hover:-translate-y-1
                hover:scale-105
                hover:shadow-2xl
                active:scale-95
                "
              >
                Explore Global Markets →
              </button>

            </motion.div>

            {/* Right Side */}

            <motion.div
              initial={{
                opacity: 0,
                x: 60,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 1,
              }}
              className="
relative
flex
items-center
justify-center
w-full
scale-110
"
            >
              <WorldMap />
            </motion.div>

          </div>

        </motion.div>
                {/* Stats Section */}

      

      </Container>

      {/* Bottom Decorative Glow */}

      <div
        className="
        absolute
        bottom-0
        left-1/2
        -translate-x-1/2
        h-72
        w-[700px]
        rounded-full
        bg-lime-300/10
        blur-[120px]
        pointer-events-none
        "
      />

      <div
        className="
        absolute
        top-20
        right-0
        h-64
        w-64
        rounded-full
        bg-white/5
        blur-[90px]
        pointer-events-none
        "
      />

    </Section>
  );
};

export default GlobalPresence;