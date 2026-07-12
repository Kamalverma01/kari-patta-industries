import HeroBackground from "./HeroBackground";
import FloatingLeaves from "./FloatingLeaves";

import HeroLeft from "./HeroLeft";
import HeroRight from "./HeroRight";
import HeroBottomBar from "./HeroBottomBar";

const Hero = () => {
  return (
    <section
      id="home"
      className="
      relative
      overflow-hidden
      bg-[#FCFEFA]
      "
    >
      {/* Background */}

      <HeroBackground />

      {/* Floating Leaves */}

      <FloatingLeaves />

      {/* Main */}

      <div
        className="
        relative
        z-20
        mx-auto
       max-w-[1500px]
        px-8
        pt-8
        pb-20
        lg:px-10
        "
      >
       <div
  className="
  grid
  items-center
  gap-6
  lg:grid-cols-[1.15fr_0.85fr]
  "
>
          {/* Left */}

          <HeroLeft />

          {/* Right */}

          <HeroRight />
        </div>

        {/* Bottom Feature Bar */}

        <HeroBottomBar />
      </div>
    </section>
  );
};

export default Hero;