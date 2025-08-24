"use client";

import Header from "@/app/component/Header";
import Footer from "@/app/component/Footer";
import { motion } from "framer-motion";
import {
  UserIcon,
  EnvelopeIcon,
  BanknotesIcon,
  BookOpenIcon,
} from "@heroicons/react/24/outline";

export default function FeesPage() {
  return (
    <>
      {/* ✅ Header */}
      <Header />

      {/* ✅ Banner Section with Background Image */}
      <section className="relative h-[320px] flex items-center justify-center text-center">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/eook.webp')" }}
        ></div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-3xl mx-auto px-4"
        >
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-black">
            Easy & Secure Fee Payment
          </h1>
          <p className="text-base md:text-lg text-blue-700">
            Pay your school/college fees online within seconds. Fast, safe, and
            hassle-free.
          </p>
        </motion.div>
      </section>

      {/* ✅ Payment Form Section with Side Image */}
      <section className="flex items-center justify-center bg-gray-50 py-16 px-4 md:px-6">
        <div className="flex flex-col md:flex-row bg-white shadow-2xl rounded-2xl overflow-hidden w-full max-w-5xl">
          {/* Left Side Image */}
          <div
            className="hidden md:flex md:w-1/2 bg-cover bg-center"
            style={{ backgroundImage: "url('/logo.png')" }}
          >
            <div className="w-full h-full bg-blue-900/40 flex items-center justify-center">
              <h2 className="text-white text-3xl font-bold drop-shadow-lg">
                Pay Fees Easily
              </h2>
            </div>
          </div>

          {/* Right Side Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-1/2 p-6 md:p-10"
          >
            {/* Title */}
            <h2 className="text-xl md:text-3xl font-bold text-center text-blue-900 mb-8">
              Fill the Form to Continue
            </h2>

            {/* Form */}
            <form className="space-y-6">
              {/* Name */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center border border-gray-300 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 bg-gray-50"
              >
                <UserIcon className="h-5 w-5 text-blue-600 mr-3" />
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full bg-transparent outline-none"
                  required
                />
              </motion.div>

              {/* Email */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center border border-gray-300 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 bg-gray-50"
              >
                <EnvelopeIcon className="h-5 w-5 text-blue-600 mr-3" />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-transparent outline-none"
                  required
                />
              </motion.div>

              {/* Class */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-center border border-gray-300 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 bg-gray-50"
              >
                <BookOpenIcon className="h-5 w-5 text-blue-600 mr-3" />
                <select
                  className="w-full bg-transparent outline-none"
                  required
                >
                  <option value="">Select Class / Course</option>
                  <option value="9th">9th</option>
                  <option value="10th">10th</option>
                  <option value="11th">1st Year</option>
                  <option value="12th">2nd Year</option>
                  <option value="pre-medical">Pre-Medical</option>
                </select>
              </motion.div>

              {/* Amount */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="flex items-center border border-gray-300 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 bg-gray-50"
              >
                <BanknotesIcon className="h-5 w-5 text-blue-600 mr-3" />
                <input
                  type="number"
                  placeholder="Amount (PKR)"
                  className="w-full bg-transparent outline-none"
                  required
                />
              </motion.div>

              {/* Button */}
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0px 0px 15px rgba(37,99,235,0.5)",
                }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-blue-800 text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
              >
                Proceed to Payment ➜
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* ✅ Footer */}
      <Footer />
    </>
  );
}
