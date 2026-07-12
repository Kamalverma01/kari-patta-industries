import {
  FaSeedling,
  FaBroom,
  FaFlask,
  FaIndustry,
  FaBoxOpen,
  FaShippingFast,
} from "react-icons/fa";

const processData = [
  {
    id: 1,
    step: "01",
    title: "Harvesting",
    image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&q=80",
    icon: FaSeedling,
    description:
      "Fresh curry leaves are carefully harvested from healthy plants at the perfect stage of maturity.",
  },

  {
    id: 2,
    step: "02",
    title: "Cleaning & Sorting",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
    icon: FaBroom,
    description:
      "Leaves are washed, cleaned, and sorted to remove impurities while maintaining freshness.",
  },

  {
    id: 3,
    step: "03",
    title: "Quality Inspection",
    image:
      "https://images.unsplash.com/photo-1581092918484-8313b0d1e5d3?w=1200&q=80",
    icon: FaFlask,
    description:
      "Every batch undergoes strict quality checks to ensure international standards.",
  },

  {
    id: 4,
    step: "04",
    title: "Processing",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=1200&q=80",
    icon: FaIndustry,
    description:
      "Modern processing technology preserves the natural aroma, nutrients, and freshness.",
  },

  {
    id: 5,
    step: "05",
    title: "Packaging",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80",
    icon: FaBoxOpen,
    description:
      "Products are hygienically packed using food-grade materials for maximum safety.",
  },

  {
    id: 6,
    step: "06",
    title: "Worldwide Export",
    image:
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=1200&q=80",
    icon: FaShippingFast,
    description:
      "Finished products are shipped safely to customers across India and international markets.",
  },
];

export default processData;