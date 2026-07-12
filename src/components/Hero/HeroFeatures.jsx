import { motion } from "framer-motion";
import {
  Leaf,
  ShieldCheck,
  GlobeHemisphereWest,
  Package,
  Truck,
} from "@phosphor-icons/react";

const features = [
  {
    id: 1,
    icon: Leaf,
    title: "100% Natural",
    subtitle: "Fresh & Premium",
  },
  {
    id: 2,
    icon: ShieldCheck,
    title: "ISO Certified",
    subtitle: "Quality Assured",
  },
  {
    id: 3,
    icon: GlobeHemisphereWest,
    title: "25+ Countries",
    subtitle: "Worldwide Export",
  },
  {
    id: 4,
    icon: Package,
    title: "Custom Packing",
    subtitle: "Private Label",
  },
  {
    id: 5,
    icon: Truck,
    title: "Fast Delivery",
    subtitle: "On-Time Shipping",
  },
];

const HeroFeatures = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.8,
        duration: 0.8,
      }}
      className="
        mt-10
        overflow-hidden
        rounded-[30px]
        border
        border-[#E6EFE0]
        bg-white
        shadow-[0_18px_45px_rgba(0,0,0,.06)]
      "
    >
      <div className="grid grid-cols-2 lg:grid-cols-5">

        {features.map((item, index) => {

          const Icon = item.icon;

          return (

            <motion.div
              key={item.id}
              whileHover={{
                y: -4,
              }}
              transition={{
                duration: .3,
              }}
              className={`
                group
                relative
                flex
                items-center
                gap-4
                px-6
                py-5
                transition-all
                duration-300
                hover:bg-[#FAFDF8]

                ${
                  index !== features.length - 1
                    ? "lg:border-r border-[#E8EFE2]"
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
                  border-[#DCEFD6]
                  bg-[#F7FCF5]
                  text-[#3A9644]
                  transition-all
                  duration-300
                  group-hover:scale-105
                "
              >
                <Icon
                  size={25}
                  weight="regular"
                />
              </div>

              {/* Text */}

              <div className="flex-1">
                                <h4
                  className="
                    text-[17px]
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
                    text-[13px]
                    leading-5
                    text-[#6B7280]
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
                    h-10
                    -translate-y-1/2
                    border-r
                    border-[#E8EFE2]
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

export default HeroFeatures;
             