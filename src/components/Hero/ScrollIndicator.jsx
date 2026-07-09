// import { motion } from "framer-motion";

// const ScrollIndicator = () => {
//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       transition={{
//         delay: 1.8,
//         duration: 1,
//       }}
//       className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2"
//     >
//       <div className="flex flex-col items-center">

//         {/* Mouse */}

//         <div className="flex h-16 w-9 justify-center rounded-full border-2 border-white/70 bg-white/5 backdrop-blur-md">

//           <motion.div
//             animate={{
//               y: [0, 18, 0],
//               opacity: [1, 0.3, 1],
//             }}
//             transition={{
//               repeat: Infinity,
//               duration: 1.6,
//               ease: "easeInOut",
//             }}
//             className="mt-3 h-3 w-1.5 rounded-full bg-white"
//           />

//         </div>

//         {/* Text */}

//         <motion.p
//           animate={{
//             opacity: [0.5, 1, 0.5],
//           }}
//           transition={{
//             repeat: Infinity,
//             duration: 2,
//           }}
//           className="mt-4 text-xs font-medium uppercase tracking-[6px] text-white/80"
//         >
//           Scroll
//         </motion.p>

//       </div>
//     </motion.div>
//   );
// };

// export default ScrollIndicator;