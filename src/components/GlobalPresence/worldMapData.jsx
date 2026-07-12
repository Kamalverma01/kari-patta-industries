import { FaGlobeAsia, FaShip, FaHandshake, FaLeaf } from "react-icons/fa";

export const destinations = [
  {
    id: 1,
    name: "India",
    coordinates: [78.9629, 22.5937],
    color: "#A3E635",
    primary: true,
  },
  {
    id: 2,
    name: "UAE",
    coordinates: [54.3773, 24.4539],
    color: "#38BDF8",
  },
  {
    id: 3,
    name: "Europe",
    coordinates: [10.4515, 51.1657],
    color: "#FACC15",
  },
  {
    id: 4,
    name: "Africa",
    coordinates: [20.9394, 6.6111],
    color: "#22C55E",
  },
  {
    id: 5,
    name: "Australia",
    coordinates: [133.7751, -25.2744],
    color: "#FB923C",
  },
];

export const globalStats = [
  {
    id: 1,
    icon: FaGlobeAsia,
    value: 25,
    suffix: "+",
    title: "Countries",
    description: "Serving customers across international markets.",
  },
  {
    id: 2,
    icon: FaShip,
    value: 500,
    suffix: "+",
    title: "Shipments",
    description: "Reliable worldwide export deliveries.",
  },
  {
    id: 3,
    icon: FaLeaf,
    value: 100,
    suffix: "%",
    title: "Quality",
    description: "Premium export-grade natural products.",
  },
  {
    id: 4,
    icon: FaHandshake,
    value: 50,
    suffix: "+",
    title: "Partners",
    description: "Trusted business partners around the globe.",
  },
];
