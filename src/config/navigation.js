// src/config/navigation.js

import {
  FaTachometerAlt,
  FaUsers,
  FaUserTie,
  FaBook,
  FaMoneyBill,
  FaCommentDots,
  FaPrayingHands,
  FaCog,
} from "react-icons/fa";

export const navigation = [
  { label: "Dashboard", to: "/dashboard", icon: FaTachometerAlt },
  { label: "Users", to: "/users", icon: FaUsers },
  { label: "Purohits", to: "/purohits", icon: FaUserTie },
  { label: "Bookings", to: "/bookings", icon: FaBook },
  { label: "Payments", to: "/payments", icon: FaMoneyBill },
  { label: "Feedback", to: "/feedback", icon: FaCommentDots },
  { label: "Services & Rituals", to: "/services", icon: FaPrayingHands },
  { label: "Settings", to: "/settings", icon: FaCog },
];
