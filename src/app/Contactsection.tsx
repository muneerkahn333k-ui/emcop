"use client";

import { useState } from "react";
import {
  UserIcon,
  EnvelopeIcon,
  PhoneIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";
import { motion } from "framer-motion";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const subject = encodeURIComponent("New Contact Request");
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`
    );

    const gmailAddress = "muneerkhan2926@gmail.com";
    const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=${gmailAddress}&su=${subject}&body=${body}`;

    window.open(gmailURL, "_blank");
  }

  // Animation for hover
  const hoverAnimation = {
    scale: 1.08,
    x: 5,
    boxShadow: "8px 8px 20px rgba(37,99,235,0.4)",
  };

  return (
    <section
      id="contact"
      className="relative bg-gradient-to-b from-white to-blue-100 py-20 clip-path-custom"
    >
      <div className="max-w-6xl mx-auto px-6 md:grid md:grid-cols-2 items-center gap-10">
        {/* LEFT FORM */}
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-left">
            GET IN TOUCH
          </h2>
          <p className="text-gray-700 mb-8 leading-relaxed text-left">
            Have a question, need guidance, or ready to start your e-commerce
            journey? <br />
            We’re here to help you succeed.
          </p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Full Name */}
            <motion.div
              whileHover={hoverAnimation}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex items-center border border-gray-300 rounded-md px-3 py-2 bg-white shadow-sm cursor-pointer"
            >
              <UserIcon className="w-5 h-5 text-gray-500 mr-2" />
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="flex-1 outline-none text-gray-700 placeholder-gray-500"
                required
              />
            </motion.div>

            {/* Email */}
            <motion.div
              whileHover={hoverAnimation}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex items-center border border-gray-300 rounded-md px-3 py-2 bg-white shadow-sm cursor-pointer"
            >
              <EnvelopeIcon className="w-5 h-5 text-gray-500 mr-2" />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 outline-none text-gray-700 placeholder-gray-500"
                required
              />
            </motion.div>

            {/* Phone */}
            <motion.div
              whileHover={hoverAnimation}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex items-center border border-gray-300 rounded-md px-3 py-2 bg-white shadow-sm cursor-pointer"
            >
              <PhoneIcon className="w-5 h-5 text-gray-500 mr-2" />
              <input
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="flex-1 outline-none text-gray-700 placeholder-gray-500"
              />
            </motion.div>

            {/* Message */}
            <motion.textarea
              whileHover={hoverAnimation}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              placeholder="How can we help you?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 outline-none h-28 bg-white shadow-sm text-gray-700 placeholder-gray-500 resize-none cursor-pointer"
              required
            />

            {/* Submit Button */}
            <motion.button
              whileHover={hoverAnimation}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              type="submit"
              className="flex items-center gap-2 bg-blue-900 text-white px-6 py-2 rounded-full font-medium shadow-md cursor-pointer"
            >
              SUBMIT NOW
              <ArrowRightIcon className="w-5 h-5" />
            </motion.button>
          </form>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center mt-10 md:mt-0">
          <img
            src="/joo.png"
            alt="Two people discussing work"
            className="rounded-xl shadow-lg w-full max-h-[500px] object-cover"
          />
        </div>
      </div>

      {/* Bottom Book Icon */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
        <img src="/logo.png" alt="Book Icon" className="w-16 h-16" />
      </div>

      {/* Custom Top Shape */}
      <style jsx>{`
        .clip-path-custom {
          clip-path: polygon(0 6%, 100% 0%, 100% 100%, 0% 100%);
        }
      `}</style>
    </section>
  );
}
