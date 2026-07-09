import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

const contactData = [
  {
    id: 1,
    icon: FaMapMarkerAlt,
    title: "Office Address",
    value: "Vadodara, Gujarat, India",
    description:
      "Visit our manufacturing unit and corporate office.",
  },
  {
    id: 2,
    icon: FaPhoneAlt,
    title: "Phone Number",
    value: "+91 98765 43210",
    description:
      "Mon - Sat | 9:00 AM - 6:00 PM",
  },
  {
    id: 3,
    icon: FaEnvelope,
    title: "Email Address",
    value: "info@karipatta.com",
    description:
      "Send us your business inquiry anytime.",
  },
  {
    id: 4,
    icon: FaClock,
    title: "Working Hours",
    value: "Monday - Saturday",
    description:
      "09:00 AM - 06:00 PM",
  },
];

export default contactData;