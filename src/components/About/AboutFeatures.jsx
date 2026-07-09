import {
  FaLeaf,
  FaGlobeAsia,
  FaIndustry,
  FaAward,
} from "react-icons/fa";

const features = [
  {
    icon: <FaLeaf />,
    title: "100% Natural",
    desc: "Fresh curry leaves with no harmful chemicals.",
  },
  {
    icon: <FaIndustry />,
    title: "Modern Manufacturing",
    desc: "Processed using hygienic and advanced machinery.",
  },
  {
    icon: <FaGlobeAsia />,
    title: "Worldwide Export",
    desc: "Serving customers across multiple countries.",
  },
  {
    icon: <FaAward />,
    title: "Premium Quality",
    desc: "Strict quality checks before every shipment.",
  },
];

const AboutFeatures = () => {
  return (
    <div className="mt-6 grid grid-cols-2 gap-3">
      {features.map((item) => (
        <div
          key={item.title}
          className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-green-600 hover:bg-green-50/40 hover:shadow-xl"
        >
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-lg text-green-700 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-green-700 group-hover:text-white">
            {item.icon}
          </div>

          <h3 className="text-base font-bold text-gray-900">
            {item.title}
          </h3>

          <p className="mt-1 flex-grow text-sm leading-6 text-gray-600">
            {item.desc}
          </p>
        </div>
      ))}
    </div>
  );
};

export default AboutFeatures;