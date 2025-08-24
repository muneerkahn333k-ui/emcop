"use client";

import { useState } from "react";
import { Bars3Icon, XMarkIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  // ✅ Fees ko bhi add kar diya
  const navItems = ["Home", "About", "Courses", "Contact", "Pay Fees"];

  const handleMobileLinkClick = (id: string) => {
    setMenuOpen(false);
    if (id !== "Home" && id !== "Pay Fees") {
      const element = document.getElementById(id.toLowerCase());
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    } else if (id === "Home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } 
    // ✅ Pay Fees click par direct /fees page par redirect
    else if (id === "Pay Fees") {
      window.location.href = "/fees";
    }
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Top Email Bar */}
      <div className="bg-blue-900 text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center py-2">
          <div className="flex items-center space-x-2">
            <EnvelopeIcon className="w-4 h-4" />
            <span>
              E-MAIL ADDRESS:{" "}
              <a
                href="mailto:muneerkhan2926@gmail.com"
                className="font-semibold hover:underline"
              >
                muneerkhan2926@gmail.com
              </a>
            </span>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo with Home Link */}
          <Link href="/">
            <div className="flex items-center space-x-2 transform transition duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(37,99,235,0.6)] rounded-lg cursor-pointer">
              <img src="/logo.png" alt="Logo" className="h-20 w-auto" />
              <span className="font-bold text-lg text-blue-900">
                EMC COACHING CENTER
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <motion.div
                key={item}
                whileHover={{
                  scale: 1.2,
                  x: 5,
                  boxShadow: "8px 8px 20px rgba(37,99,235,0.4)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`px-3 py-2 rounded-lg cursor-pointer ${
                  item === "Pay Fees" ? "bg-blue-600 text-white font-semibold hover:bg-blue-700" : ""
                }`}
              >
                <Link
                  href={
                    item === "Home"
                      ? "/"
                      : item === "Pay Fees"
                      ? "/fees" // ✅ Pay Fees ka link
                      : `/#${item.toLowerCase()}`
                  }
                >
                  <span
                    className={`${
                      item === "Pay Fees"
                        ? "text-white"
                        : "text-gray-700 hover:text-blue-700 font-medium"
                    }`}
                  >
                    {item}
                  </span>
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            className="md:hidden p-2 text-gray-700 hover:text-blue-700"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <nav className="flex flex-col p-4 space-y-3">
              {navItems.map((item) => (
                <motion.div
                  key={item}
                  whileHover={{
                    scale: 1.15,
                    x: 5,
                    boxShadow: "6px 6px 18px rgba(37,99,235,0.3)",
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`px-3 py-2 rounded-lg cursor-pointer ${
                    item === "Pay Fees" ? "bg-blue-600 text-white font-semibold hover:bg-blue-700" : ""
                  }`}
                  onClick={() => handleMobileLinkClick(item)}
                >
                  <span
                    className={`${
                      item === "Pay Fees"
                        ? "text-white"
                        : "text-gray-700 hover:text-blue-700 font-medium"
                    }`}
                  >
                    {item}
                  </span>
                </motion.div>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
