"use client";

import Header from "../component/Header";
import Footer from "../component/Footer";
import ContactSection from "../Contactsection";

export default function LearnPage() {
  return (
    <div>
      {/* Header */}
      <Header />

      {/* Hero Section with Background Image */}
      <section
        className="relative bg-cover bg-center bg-no-repeat text-white py-20 md:py-32 px-4 md:px-6 text-center"
        style={{ backgroundImage: "url('/bg.webp')" }} // <-- Hero BG Image
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6">
            Start Your Learning Journey
          </h1>
          <p className="text-base sm:text-lg md:text-xl mb-4 sm:mb-6">
            Upgrade your skills with our high-quality courses designed for
            beginners and professionals.
          </p>
          <a
            href="#courses"
            className="inline-block px-6 sm:px-8 py-3 bg-white text-blue-700 font-semibold rounded-lg shadow-md hover:bg-gray-200 transition"
          >
            Explore Courses
          </a>
        </div>
      </section>

      {/* Features / Courses Section */}
      <section
        id="courses"
        className="py-12 md:py-20 px-4 md:px-6 bg-gray-50 text-center md:text-left"
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 text-center mb-8 md:mb-12">
          Our Popular Courses
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition">
            <img
              src="/rio.jpg"
              alt="Web Development"
              className="w-full h-40 sm:h-48 object-cover rounded-lg mb-4"
            />
            <h3 className="text-lg sm:text-xl font-semibold mb-2">
              Web Development
            </h3>
            <p className="text-gray-600 mb-4 text-sm sm:text-base">
              Learn HTML, CSS, JavaScript, and modern frameworks to build
              websites.
            </p>
            <button className="w-full sm:w-auto px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Enroll Now
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition">
            <img
              src="/jio.webp"
              alt="UI/UX Design"
              className="w-full h-40 sm:h-48 object-cover rounded-lg mb-4"
            />
            <h3 className="text-lg sm:text-xl font-semibold mb-2">
              UI/UX Design
            </h3>
            <p className="text-gray-600 mb-4 text-sm sm:text-base">
              Master the art of designing user-friendly and modern interfaces.
            </p>
            <button className="w-full sm:w-auto px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Enroll Now
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition">
            <img
              src="/ass.jpg"
              alt="Digital Marketing"
              className="w-full h-40 sm:h-48 object-cover rounded-lg mb-4"
            />
            <h3 className="text-lg sm:text-xl font-semibold mb-2">
              Digital Marketing
            </h3>
            <p className="text-gray-600 mb-4 text-sm sm:text-base">
              Learn SEO, social media, and advertising to grow any business.
            </p>
            <button className="w-full sm:w-auto px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Enroll Now
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section with Background Image */}
      <section
        className="relative bg-cover bg-center bg-no-repeat text-white py-20 md:py-32 px-4 md:px-6 text-center"
        style={{ backgroundImage: "url('/wio.jpg')" }} // <-- CTA BG Image
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            Ready to Learn?
          </h2>
          <p className="mb-6 text-base sm:text-lg">
            Join thousands of students already improving their skills.
          </p>
          <a
            href="#courses"
            className="inline-block px-6 sm:px-8 py-3 bg-white text-blue-700 font-semibold rounded-lg shadow-md hover:bg-gray-200 transition"
          >
            Get Started Today
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </div>
  );
}
