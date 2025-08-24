"use client";

import Image from "next/image";
import Header from "@/app/component/Header";
import ContactSection from "../Contactsection";
import Footer from "../component/Footer";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const zoomIn = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.8 } },
};

export default function About() {
  return (
    <>
      {/* Header Top */}
      <Header />

      {/* 🔹 Top Blue Section with Center Text + Side Images */}
      <section className="relative flex items-center justify-center min-h-screen bg-blue-900 text-white px-4 overflow-hidden">
        {/* Left Full-Height Image */}
        <motion.div
          className="absolute left-0 top-0 bottom-0 w-1/3 sm:w-1/4"
          variants={zoomIn}
          initial="hidden"
          animate="show"
        >
          <Image
            src="/code.webp"
            alt="Left Side"
            fill
            className="object-cover"
          />
        </motion.div>

        {/* Center Text */}
        <motion.div
          className="relative z-10 text-center max-w-2xl px-4"
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          {/* Logo */}
          <motion.div
            className="flex justify-center mb-4"
            variants={zoomIn}
            initial="hidden"
            animate="show"
          >
            <div className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center bg-white rounded-full shadow-lg">
              <span className="text-blue-900 font-bold text-lg md:text-xl">
                EMC
              </span>
            </div>
          </motion.div>

          {/* Title */}
          <h1 className="text-xl md:text-3xl font-bold">ABOUT EMC</h1>
          <h2 className="text-xl md:text-3xl font-bold mt-1">
            COACHING CENTRE
          </h2>

          {/* Description */}
          <p className="mt-4 text-sm md:text-base leading-relaxed px-2">
            Master pre-medical studies with expert guidance and hands-on
            learning to build a strong foundation for your medical career.
          </p>

          {/* Button */}
          <div className="mt-6">
            <motion.button
              whileHover={{ scale: 1.1, boxShadow: "0px 0px 15px rgba(59,130,246,0.8)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-900 px-5 py-2 rounded-full font-semibold flex items-center gap-2 mx-auto hover:bg-gray-200 transition text-sm md:text-base"
            >
              START LEARNING <span className="inline-block">➜</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Right Full-Height Image */}
        <motion.div
          className="absolute right-0 top-0 bottom-0 w-1/3 sm:w-1/4"
          variants={zoomIn}
          initial="hidden"
          animate="show"
        >
          <Image
            src="/koo.png"
            alt="Right Side"
            fill
            className="object-cover"
          />
        </motion.div>

        {/* Dark overlay for better text visibility on small screens */}
        <div className="absolute inset-0 bg-blue-900/60 sm:hidden"></div>
      </section>

      {/* ✅ Vision & Mission Section */}
      <section className="bg-white px-6 md:px-12 py-12">
        {/* Vision Section */}
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between mb-20 gap-10"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Left Circle with Image */}
          <motion.div
            className="relative w-full md:w-1/2 flex justify-center"
            variants={zoomIn}
          >
            <div className="w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full overflow-hidden shadow-xl">
              <Image
                src="/yoo.png"
                alt="Vision"
                width={400}
                height={400}
                className="object-cover w-full h-full"
              />
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            className="w-full md:w-1/2 text-center md:text-left"
            variants={fadeUp}
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Our Vision</h2>
            <p className="text-gray-700 mb-4 text-sm md:text-base">
              We strive to be a trusted guide in the fields of learning, growth,
              and opportunity—helping individuals prepare for the future with
              confidence.
            </p>
            <p className="text-gray-700 text-sm md:text-base">
              We see a future where learners, educators, and partners come
              together to provide not only the right resources but also clarity,
              trust, and empowerment for every step ahead.
            </p>
          </motion.div>
        </motion.div>

        {/* Mission Section */}
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between gap-10"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Text Content */}
          <motion.div
            className="w-full md:w-1/2 order-2 md:order-1 text-center md:text-left"
            variants={fadeUp}
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-700 mb-4 text-sm md:text-base">
              Our mission is to guide and support learners on their journey,
              providing them with the tools, knowledge, and opportunities they
              need to succeed—both today and in the future.
            </p>
            <p className="text-gray-700 text-sm md:text-base">
              We also empower partners through meaningful collaboration, acting
              as both resource providers and trusted allies. By working
              together, we deliver tailored solutions that prepare individuals
              for success.
            </p>
          </motion.div>

          {/* Right Circle with Image */}
          <motion.div
            className="relative w-full md:w-1/2 flex justify-center order-1 md:order-2"
            variants={zoomIn}
          >
            <div className="w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full overflow-hidden shadow-xl">
              <Image
                src="/koo.png"
                alt="Mission"
                width={400}
                height={400}
                className="object-cover w-full h-full"
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      <ContactSection />
      <Footer />
    </>
  );
}
