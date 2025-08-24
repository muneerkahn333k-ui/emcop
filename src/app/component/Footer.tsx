"use client";

import Image from "next/image";
import { EnvelopeIcon, PhoneIcon, MapPinIcon, GlobeAltIcon } from "@heroicons/react/24/outline";

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo + Social Links */}
        <div>
          <Image src="/logo.png" alt="Logo" width={100} height={100} priority />
          <p className="mt-4 text-sm leading-6">
            Empowering you with the skills to succeed in e-commerce.
          </p>
          <div className="flex space-x-4 mt-4">
            <a href="https://www.facebook.com/emccoachingcentre" aria-label="Facebook">
              <Image src="/facebook.png" alt="Facebook" width={24} height={24} />
            </a>
            <a href="https://www.instagram.com/emccoachingcentre/" aria-label="Instagram">
              <Image src="/boo.webp" alt="Instagram" width={24} height={24} />
            </a>
            <a href="#" aria-label="LinkedIn">
              <Image src="/voo.png" alt="LinkedIn" width={24} height={24} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-3 text-lg">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Home</a></li>
            <li><a href="#" className="hover:underline">About Us</a></li>
            <li><a href="#" className="hover:underline">Courses</a></li>
            <li><a href="#" className="hover:underline">Our Office</a></li>
            <li><a href="#" className="hover:underline">Contact Us</a></li>
          </ul>
        </div>

        {/* Expert Training */}
        <div>
          <h4 className="font-semibold mb-3 text-lg">Expert-Led Training</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">E-Commerce Fundamentals</a></li>
            <li><a href="#" className="hover:underline">Store Setup & Design</a></li>
            <li><a href="#" className="hover:underline">Digital Marketing Strategies</a></li>
            <li><a href="#" className="hover:underline">Scaling & Growth Tactics</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-semibold mb-3 text-lg">Contact Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start space-x-2">
              <PhoneIcon className="w-5 h-5 flex-shrink-0" />
              <span>+1 555 123 4567</span>
            </li>
            <li className="flex items-start space-x-2">
              <EnvelopeIcon className="w-5 h-5 flex-shrink-0" />
              <span>info@ecoinstitute.com</span>
            </li>
            <li className="flex items-start space-x-2">
              <GlobeAltIcon className="w-5 h-5 flex-shrink-0" />
              <span>www.ecoinstitute.com</span>
            </li>
            <li className="flex items-start space-x-2">
              <MapPinIcon className="w-5 h-5 flex-shrink-0" />
              <span>123 Innovation Street, New York, NY 10001</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20 mt-8 pt-4 text-center text-xs">
        © 2025 Ecom Institute. All Rights Reserved.
      </div>
    </footer>
  );
}
