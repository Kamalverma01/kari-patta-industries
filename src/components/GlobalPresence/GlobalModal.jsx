// import { AnimatePresence, motion } from "framer-motion";
// import {
//   FaCheckCircle,
//   FaGlobe,
//   FaShip,
//   FaHandshake,
//   FaTimes,
// } from "react-icons/fa";

// const GlobalModal = ({ item, onClose }) => {
//   if (!item) return null;

//   const Icon = item.icon;

//   const features = [
//     "Worldwide Export Network",
//     "Fast International Shipping",
//     "Export Grade Packaging",
//     "Trusted Global Partners",
//     "Premium Quality Products",
//     "Safe & Secure Delivery",
//   ];

//   return (
//     <AnimatePresence>
//       <motion.div
//         className="fixed inset-0 z-50 overflow-y-auto bg-black/70 p-4 backdrop-blur-md"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//       >
//         <div className="flex min-h-screen items-center justify-center py-8">

//           <motion.div
//             initial={{ scale: 0.85, opacity: 0, y: 40 }}
//             animate={{ scale: 1, opacity: 1, y: 0 }}
//             exit={{ scale: 0.85, opacity: 0, y: 40 }}
//             transition={{ duration: 0.4 }}
//             className="modal-scroll relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[32px] bg-white shadow-[0_40px_100px_rgba(0,0,0,0.35)]"
//           >
//             {/* Close */}

//             <button
//               onClick={onClose}
//               className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition hover:rotate-90 hover:bg-red-500"
//             >
//               <FaTimes />
//             </button>

//             {/* Header */}

//             <div className="relative overflow-hidden bg-gradient-to-br from-green-800 via-green-700 to-lime-600 p-10 text-white">

//               <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/10 blur-3xl"></div>

//               <div className="absolute -left-10 bottom-0 h-36 w-36 rounded-full bg-lime-300/20 blur-3xl"></div>

//               <motion.div
//                 animate={{
//                   rotate: [0, 8, -8, 0],
//                   y: [0, -6, 0],
//                 }}
//                 transition={{
//                   repeat: Infinity,
//                   duration: 5,
//                 }}
//                 className="relative z-10 mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-white/20 text-5xl backdrop-blur-md"
//               >
//                 <Icon />
//               </motion.div>

//               <h2 className="relative z-10 text-4xl font-bold">
//                 {item.title}
//               </h2>

//               <div className="mt-5 h-1 w-24 rounded-full bg-white/40"></div>

//               <p className="relative z-10 mt-5 leading-8 text-green-100">
//                 {item.description}
//               </p>

//             </div>

//             {/* Body */}

//             <div className="space-y-8 p-10">

//               <h3 className="text-2xl font-bold text-gray-900">
//                 Global Export Excellence
//               </h3>

//               <p className="leading-8 text-gray-600">
//                 Kari Patta Industries proudly exports premium-quality
//                 products to customers across the globe. Our commitment to
//                 quality, international packaging standards and reliable
//                 logistics ensures that every shipment reaches safely and
//                 maintains its freshness.
//               </p>

//               {/* Feature Cards */}

//               <div className="grid gap-4 md:grid-cols-2">

//                 {features.map((feature) => (
//                   <motion.div
//                     key={feature}
//                     whileHover={{
//                       y: -4,
//                       scale: 1.02,
//                     }}
//                     className="flex items-center gap-3 rounded-2xl border border-green-100 bg-green-50 p-4 transition hover:border-green-500"
//                   >
//                     <FaCheckCircle className="text-green-600" />

//                     <span className="font-medium text-gray-700">
//                       {feature}
//                     </span>
//                   </motion.div>
//                 ))}

//               </div>

//               {/* Stats */}

//               <div className="grid grid-cols-3 gap-5">

//                 <div className="rounded-2xl bg-green-50 p-5 text-center">
//                   <FaGlobe className="mx-auto text-3xl text-green-700" />
//                   <h4 className="mt-3 text-2xl font-bold">25+</h4>
//                   <p className="text-sm text-gray-600">
//                     Countries
//                   </p>
//                 </div>

//                 <div className="rounded-2xl bg-green-50 p-5 text-center">
//                   <FaShip className="mx-auto text-3xl text-green-700" />
//                   <h4 className="mt-3 text-2xl font-bold">500+</h4>
//                   <p className="text-sm text-gray-600">
//                     Shipments
//                   </p>
//                 </div>

//                 <div className="rounded-2xl bg-green-50 p-5 text-center">
//                   <FaHandshake className="mx-auto text-3xl text-green-700" />
//                   <h4 className="mt-3 text-2xl font-bold">100%</h4>
//                   <p className="text-sm text-gray-600">
//                     Satisfaction
//                   </p>
//                 </div>

//               </div>

//               <button
//                 onClick={onClose}
//                 className="w-full rounded-2xl bg-gradient-to-r from-green-600 to-green-700 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(22,163,74,0.35)]"
//               >
//                 Close
//               </button>

//             </div>

//           </motion.div>

//         </div>
//       </motion.div>
//     </AnimatePresence>
//   );
// };

// export default GlobalModal;