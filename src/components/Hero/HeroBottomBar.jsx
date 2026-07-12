import { motion } from "framer-motion";
import {
  Leaf,
  ShieldCheck,
  GlobeHemisphereWest,
  Headset,
  Package,
} from "@phosphor-icons/react";

const features = [
  {
    id: 1,
    icon: Leaf,
    title: "100% Natural",
    subtitle: "Pure & Fresh",
  },
  {
    id: 2,
    icon: ShieldCheck,
    title: "Steam Sterilized",
    subtitle: "For Maximum Purity",
  },
  {
    id: 3,
    icon: Package,
    title: "Hygienically Packed",
    subtitle: "Retains Natural Aroma",
  },
  {
    id: 4,
    icon: GlobeHemisphereWest,
    title: "Worldwide Export",
    subtitle: "25+ Countries",
  },
  {
    id: 5,
    icon: Headset,
    title: "24/7 Support",
    subtitle: "Quick Response",
  },
];

const HeroBottomBar = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="
        mt-10
        overflow-hidden
        rounded-[30px]
        border
        border-[#E8F1E4]
        bg-gradient-to-r
        from-[#F9FCF7]
        via-white
        to-[#F7FBF5]
        shadow-[0_20px_50px_rgba(0,0,0,.06)]
      "
    >
      <div className="grid grid-cols-2 lg:grid-cols-5">

        {features.map((item, index) => {

          const Icon = item.icon;

          return (

            <motion.div
              key={item.id}
              whileHover={{
                y: -3,
              }}
              transition={{
                duration: .3,
              }}
              className={`
                relative
                flex
                items-center
                gap-4
                px-6
                py-5
                transition-all
                duration-300
                hover:bg-white/60

                ${
                  index !== features.length - 1
                    ? "lg:border-r border-[#E4EEDC]"
                    : ""
                }
              `}
            >

              {/* Icon */}

              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-[#DDEFD5]
                  bg-[#F6FBF3]
                  text-[#2F8F3D]
                  transition-all
                  duration-300
                  group-hover:scale-105
                "
              >
                <Icon
                  size={26}
                  weight="regular"
                />
              </div>

              {/* Text */}

              <div className="flex-1">
                                <h4
                  className="
                    text-[18px]
                    font-semibold
                    leading-tight
                    text-[#1F2937]
                  "
                >
                  {item.title}
                </h4>

                <p
                  className="
                    mt-1
                    text-[14px]
                    leading-5
                    text-gray-500
                  "
                >
                  {item.subtitle}
                </p>
              </div>

              {/* Desktop Divider */}

              {index !== features.length - 1 && (
                <div
                  className="
                    absolute
                    right-0
                    top-1/2
                    hidden
                    h-12
                    -translate-y-1/2
                    border-r
                    border-[#E5ECDC]
                    lg:block
                  "
                />
              )}
            </motion.div>

          );

        })}

      </div>
    </motion.div>
  );
};

export default HeroBottomBar;