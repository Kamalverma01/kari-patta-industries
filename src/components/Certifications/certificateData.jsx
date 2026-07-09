import {
  FaCertificate,
  FaLeaf,
  FaAward,
  FaGlobeAsia,
  FaShieldAlt,
  FaCheckCircle,
} from "react-icons/fa";

const certificateData = [
  {
    id: 1,
    icon: FaCertificate,
    title: "ISO 22000",
    description:
      "Certified Food Safety Management System ensuring international quality standards.",
    badge: "Certified",
  },
  {
    id: 2,
    icon: FaLeaf,
    title: "Organic Certified",
    description:
      "Products processed using natural methods while maintaining freshness and purity.",
    badge: "Natural",
  },
  {
    id: 3,
    icon: FaAward,
    title: "FSSAI Approved",
    description:
      "Licensed under Food Safety and Standards Authority of India.",
    badge: "Approved",
  },
  {
    id: 4,
    icon: FaGlobeAsia,
    title: "Export Certified",
    description:
      "International export documentation and compliance for global markets.",
    badge: "Export",
  },
  {
    id: 5,
    icon: FaShieldAlt,
    title: "Quality Assurance",
    description:
      "Strict inspection process from sourcing to final packaging.",
    badge: "QA",
  },
  {
    id: 6,
    icon: FaCheckCircle,
    title: "Premium Grade",
    description:
      "Every batch is checked for freshness, aroma and international quality.",
    badge: "Premium",
  },
];

export default certificateData;