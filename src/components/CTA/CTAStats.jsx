import { motion } from "framer-motion";

const stats = [
  {
    number: "500+",
    title: "Happy Clients",
  },
  {
    number: "25+",
    title: "Countries Served",
  },
  {
    number: "100%",
    title: "Natural Products",
  },
  {
    number: "24/7",
    title: "Customer Support",
  },
];

const CTAStats = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {stats.map((item, index) => (
        <motion.div
          key={index}
          whileHover={{
            y: -8,
            scale: 1.05,
          }}
          className="rounded-3xl border border-white/20 bg-white/10 p-6 text-center backdrop-blur-xl"
        >
          <h3 className="text-4xl font-extrabold text-white">
            {item.number}
          </h3>

          <p className="mt-2 text-green-100">
            {item.title}
          </p>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default CTAStats;