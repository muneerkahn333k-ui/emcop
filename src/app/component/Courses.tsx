"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function CoursesPage() {
  const courses = [
    {
      title: "Spoken English Mastery",
      description:
        "Improve your communication skills with our intensive spoken English program, perfect for students and professionals.",
      image: "/doo.webp",
    },
    {
      title: "Front end web development course",
      description:
        "Learn essential computer skills, MS Office tools, and typing speed techniques to boost your career prospects.",
      image: "/soo.png",
    },
    {
      title: "Mathematics for Competitive Exams",
      description:
        "Master quantitative aptitude, reasoning, and problem-solving skills to excel in entrance and government exams.",
      image: "/aoo.jpg",
    },
    {
      title: "E-Commerce & Digital Marketing",
      description:
        "Get hands-on training in online store setup, SEO, social media ads, and digital branding strategies.",
      image: "/ioo.jpg",
    },
  ];

  return (
    <main id="courses" className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl italic font-bold text-blue-900 mb-8">
        Our Courses
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {courses.map((course, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 25px rgba(30, 64, 175, 0.7)",
            }}
            className="bg-white rounded-xl shadow-md transition-all duration-300"
          >
            <Image
              src={course.image}
              alt={course.title}
              width={400}
              height={250}
              className="rounded-t-xl object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold text-blue-900">
                {course.title}
              </h2>
              <p className="text-sm text-gray-600 mt-2">{course.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </main>
  );
}
