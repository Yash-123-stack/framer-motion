import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ChartBarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  HomeIcon,
  SettingsIcon,
  UserIcon,
} from "lucide-react";

export default function VariantsLearning() {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const links = [
    { name: "Home", href: "/", icon: <HomeIcon /> },
    { name: "Analytics", href: "/analytics", icon: <ChartBarIcon /> },
    { name: "Users", href: "/users", icon: <UserIcon /> },
    { name: "Settings", href: "/settings", icon: <SettingsIcon /> },
  ];

  const sidebarVariant = {
    open: { width: "16rem", transition: { duration: 0.3 } },
    closed: { width: "4.5rem", transition: { duration: 0.3 } },
  };

  const parentVariants = {
    open: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
    closed: {
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1, // animate in reverse when closing
      },
    },
  };

  const childVariants = {
    open: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    closed: { opacity: 0, y: -10, transition: { duration: 0.2 } },
  };

  return (
    <motion.div
      initial={false}
      animate={isOpen ? "open" : "closed"}
      exit="closed"
      className="border-r border-neutral-100 h-full"
    >
      <motion.nav
        variants={sidebarVariant}
        className="bg-white shadow-md h-full"
      >
        <div className="p-4 flex justify-between items-center">
          <h2 className={`text-xl font-semibold ${!isOpen && "sr-only"}`}>
            Dashboard
          </h2>
          <button
            onClick={toggleSidebar}
            className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100 focus:outline-none"
            aria-label={isOpen ? "Close sidebar" : "Open sidebar "}
          >
            {isOpen ? <ChevronLeftIcon /> : <ChevronRightIcon />}
          </button>
        </div>

        <div className="relative">
          {/* Sidebar content */}
          <motion.ul
            variants={parentVariants}
            className="p-4 space-y-2"
          >
            {links.map((link) => (
              <motion.li variants={childVariants} key={link.name}>
                <a
                  href={link.href}
                  className="flex items-center p-2 text-gray-700 hover:bg-gray-200"
                  title={!isOpen ? link.name : ""}
                >
                  {link.icon}
                  {isOpen && <span className="ml-2">{link.name}</span>}
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </motion.nav>
    </motion.div>
  );
}
