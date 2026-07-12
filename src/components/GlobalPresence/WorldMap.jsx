import { motion } from "framer-motion";
import { FaGlobeAsia, FaPlane } from "react-icons/fa";

const countries = [
  {
    id: 1,
    name: "India",
    top: "55%",
    left: "54%",
    color: "#A3E635",
    primary: true,
  },
  {
    id: 2,
    name: "UAE",
    top: "48%",
    left: "47%",
    color: "#38BDF8",
  },
  {
    id: 3,
    name: "Europe",
    top: "32%",
    left: "38%",
    color: "#FACC15",
  },
  {
    id: 4,
    name: "Africa",
    top: "62%",
    left: "40%",
    color: "#22C55E",
  },
  {
    id: 5,
    name: "Australia",
    top: "74%",
    left: "76%",
    color: "#FB923C",
  },
];

const WorldMap = () => {
  return (
    <div
      className="
relative
h-[360px]
lg:h-[400px]
w-full
overflow-hidden
rounded-[32px]
border
border-white/10
bg-gradient-to-br
from-green-950/50
via-green-900/40
to-green-800/30
backdrop-blur-xl
"
    >
      {/* Background Glow */}

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="
        absolute
        -right-24
        -top-24
        h-80
        w-80
        rounded-full
        bg-lime-400/10
        blur-3xl
        "
      />

      <motion.div
        animate={{
          scale: [1.1, 1, 1.1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="
        absolute
        -left-20
        bottom-0
        h-72
        w-72
        rounded-full
        bg-green-400/10
        blur-3xl
        "
      />
      {/* World Map SVG */}

      <svg
  viewBox="0 0 1000 500"
  className="absolute inset-0 h-full w-full opacity-15"
  preserveAspectRatio="xMidYMid meet"
>
        {/* Continents */}

        <path
          d="M90 210 C170 80 320 100 430 160 C520 70 720 120 830 230 C740 360 520 360 400 320 C250 390 120 330 90 210Z"
          fill="#ffffff"
          opacity="0.08"
        />

        {/* Export Routes */}

        <path
          d="M540 270 Q460 170 370 160"
          stroke="#A3E635"
          strokeWidth="3"
          fill="none"
          strokeDasharray="10 10"
        />

        <path
          d="M540 270 Q500 230 470 220"
          stroke="#38BDF8"
          strokeWidth="3"
          fill="none"
          strokeDasharray="10 10"
        />

        <path
          d="M540 270 Q470 320 400 340"
          stroke="#22C55E"
          strokeWidth="3"
          fill="none"
          strokeDasharray="10 10"
        />

        <path
          d="M540 270 Q680 320 760 380"
          stroke="#FB923C"
          strokeWidth="3"
          fill="none"
          strokeDasharray="10 10"
        >
          <animate
            attributeName="stroke-dashoffset"
            values="100;0"
            dur="6s"
            repeatCount="indefinite"
          />
        </path>
      </svg>

      {/* Flying Plane */}

      <motion.div
        animate={{
          x: [-140, 130, -140],
          y: [20, -10, 20],
          rotate: [0, 8, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
        absolute
        left-1/2
        top-20
        z-20
        text-3xl
        text-white
        drop-shadow-lg
        "
      >
        <FaPlane />
      </motion.div>

      {/* Center Globe */}

      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
        absolute
        left-1/2
        top-1/2
        flex
        h-24
        w-24
        -translate-x-1/2
        -translate-y-1/2
        items-center
        justify-center
        rounded-full
        border
        border-white/10
        bg-white/5
        text-5xl
        text-lime-300
        backdrop-blur-xl
        "
      >
        <FaGlobeAsia />
      </motion.div>
      {/* Country Markers */}

      {countries.map((country, index) => (
        <motion.div
          key={country.id}
          className="absolute z-20"
          style={{
            top: country.top,
            left: country.left,
            transform: "translate(-50%,-50%)",
          }}
          animate={{
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: index * 0.3,
          }}
        >
          {/* Marker */}

          <div
            className="rounded-full"
            style={{
              width: country.primary ? 14 : 10,
              height: country.primary ? 14 : 10,
              background: country.color,
              boxShadow: `0 0 18px ${country.color}`,
            }}
          />

          {/* Ripple */}

          <motion.div
            animate={{
              scale: [1, 2.4],
              opacity: [0.6, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: index * 0.4,
            }}
            className="absolute inset-0 rounded-full border"
            style={{
              borderColor: country.color,
            }}
          />

          {/* Label */}

          <div
            className="
            absolute
            left-5
            top-1/2
            -translate-y-1/2
            whitespace-nowrap
            rounded-full
            border
            border-white/10
            bg-black/40
            px-3
            py-1
            text-[11px]
            font-medium
            text-white
            backdrop-blur-md
            "
          >
            {country.name}
          </div>
        </motion.div>
      ))}

      {/* India Export Hub */}

      <motion.div
        animate={{
          y: [0, -5, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
        className="
        absolute
        bottom-6
        left-6
        flex
        items-center
        gap-3
        rounded-full
        border
        border-white/10
        bg-white/10
        px-5
        py-3
        text-white
        backdrop-blur-xl
        shadow-xl
        "
      >
        <div
          className="
          h-3
          w-3
          rounded-full
          bg-lime-400
          shadow-[0_0_18px_rgba(163,230,53,.9)]
          "
        />

        <div>
          <h4 className="text-sm font-semibold">India Export Hub</h4>

          <p className="text-xs text-green-100">Connecting Global Markets</p>
        </div>
      </motion.div>

      {/* Border Glow */}

      <motion.div
        animate={{
          opacity: [0.15, 0.4, 0.15],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="
        absolute
        inset-0
        rounded-[32px]
        border
        border-lime-300/20
        pointer-events-none
        "
      />

      {/* Bottom Gradient */}

      <div
        className="
        absolute
        bottom-0
        left-0
        h-24
        w-full
        bg-gradient-to-t
        from-green-950/60
        to-transparent
        pointer-events-none
        "
      />
    </div>
  );
};

export default WorldMap;
