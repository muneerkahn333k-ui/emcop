"use client";

import Header from "./component/Header";
import Footer from "./component/Footer";
import Link from "next/link";
import Image from "next/image";
import ContactSection from "./Contactsection";
import Courses from "./component/Courses";

import AssistantWidget from "./AssistantWidget";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000); // 2 sec ka timer
    return () => clearTimeout(timer);
  }, []);

  // 👇 Logo splash screen
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-white">
        <motion.img
          src="/logo.png" // apna logo public folder me daalna
          alt="EMC Coaching Center"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1.2, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="w-64 h-64" // 🔥 yaha size bara kiya
        />
      </div>
    );
  }

  // 👇 ab tumhara original code bilkul untouched
  return (
    <div>
      {/* Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="fixed top-0 left-0 w-full z-50"
      >
        <Header />
      </motion.div>

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="min-h-screen flex flex-col md:flex-row mt-20"
      >
        {/* Left Image */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.03 }}
          className="w-full md:w-1/3"
        >
          <img
            src={"/code.webp"}
            alt="Left"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Center Blue Section */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/3 bg-blue-900 text-white flex flex-col items-center justify-center p-8 text-center"
        >
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl md:text-3xl font-bold mb-4"
          >
            MASTER THE FUTURE OF ONLINE BUSINESS
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-6 text-gray-200"
          >
            Learn e-commerce with expert-led courses and practical training to
            launch and grow your brand.
          </motion.p>

          {/* Start Learning Button */}
          <motion.button
            onClick={() => router.push("/learning")}
            whileHover={{
              scale: 1.1,
              boxShadow: "0 10px 25px rgba(255,255,255,0.4)",
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-blue-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
          >
          
<Link
  href="/learning"
  className="px-6 py-3 bg-white text-blue-900 font-semibold rounded-lg shadow-md hover:bg-gray-100 transition"
>
  Start Learning
</Link>



          </motion.button>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.03 }}
          className="w-full md:w-1/3"
        >
          <img
            src={"/moo.png"}
            alt="Right"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </motion.div>

      {/* About Section */}
      <motion.div
        id="about"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="min-h-screen flex flex-col md:flex-row items-center justify-center p-8 gap-8"
      >
        {/* Left Images */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-4"
        >
          <motion.img
            whileHover={{ scale: 1.05 }}
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Person talking"
            className="w-48 h-64 object-cover rounded-lg shadow-lg"
          />
          <motion.img
            whileHover={{ scale: 1.05 }}
            src={"/hoo.png"}
            alt="Another person talking"
            className="w-48 h-64 object-cover rounded-lg shadow-lg"
          />
        </motion.div>

        {/* Center */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center gap-4"
        >
          <motion.svg
            whileHover={{ rotate: 90 }}
            xmlns="http://www.w3.org/2000/svg"
            className="h-12 w-12 text-blue-700"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 6v12m8-12v12m-8-6h8"
            />
          </motion.svg>

          <motion.img
            whileHover={{ scale: 1.05 }}
            src={"/koo.png"}
            alt="Lady in yellow"
            className="w-40 h-64 object-cover rounded-lg shadow-lg"
          />
        </motion.div>

        {/* Right Text */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-md text-center md:text-left"
        >
          <h2 className="text-2xl font-bold mb-4">ABOUT EMC COACHING CENTRE</h2>
          <p className="text-gray-700 mb-6">
            We equip entrepreneurs, students, and professionals with the
            knowledge, tools, and hands-on experience needed to thrive in the
            fast-paced world of e-commerce. From beginner basics to advanced
            strategies, our programs are designed to turn your ideas into
            successful online businesses.
          </p>
          <motion.button
  onClick={() => router.push("/about")}
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="bg-blue-700 text-white px-6 py-2 rounded-full hover:bg-blue-800 transition"
>
  <Link href="/about">Learn More</Link>
  
</motion.button>



        </motion.div>
      </motion.div>
     

      {/* Courses Section */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="py-12 px-6"
      >
        <Courses />
      </motion.div>

      {/* Testimonials Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="min-h-screen bg-white py-12 px-6"
      >
        {/* Heading */}
        <motion.h2
          initial={{ y: -30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-2xl md:text-3xl font-bold text-center text-red-800 mb-12"
        >
          HEAR WHAT OUR SUCCESSFUL STUDENTS HAVE TO SAY!
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {[1, 2, 3, 4].map((item) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: item * 0.2 }}
              className="bg-white shadow-md rounded-lg p-6 border relative hover:shadow-blue-500/50 hover:scale-105 transition"
            >
              <span className="text-purple-800 text-4xl absolute top-4 left-4">
                “
              </span>

              <div className="flex flex-col items-center mt-4">
                <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center text-lg font-bold">
                  A
                </div>
                <div className="flex mt-2">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 text-yellow-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.785.57-1.84-.197-1.54-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 0 .95-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>

              <p className="text-gray-600 mt-4 text-sm">
                "I've been training with this institute for over a year, and the
                experience has been amazing. The instructors are professional,
                knowledgeable, and truly invested in student success. The
                courses are flexible, practical, and packed with real-world
                strategies. Thanks to their guidance, I've launched my own
                online store and started generating consistent sales. Highly
                recommended!"
              </p>

              <span className="text-purple-800 text-4xl absolute bottom-4 right-4">
                ”
              </span>

              <p className="mt-4 font-semibold text-gray-800">Ahmed Abbas</p>
            </motion.div>
          ))}
          

          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <ContactSection />

          </motion.div>
        </div>
      </motion.div>

      {/* 👇 Chatbot yaha dal diya */}
      <AssistantWidget />

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <Footer />
      </motion.div>
    </div>
  );
}
