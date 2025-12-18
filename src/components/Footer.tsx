import React from "react";
import { Link } from "react-router-dom";
import {
  FiFacebook,
  FiTwitter,
  FiInstagram,
  FiYoutube,
  FiMail,
  FiPhone,
  FiMapPin,
} from "react-icons/fi";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Back to top */}
      <div
        className="bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 hover:from-orange-600 hover:via-red-600 hover:to-orange-600 text-center py-4 cursor-pointer transition-all duration-300 font-semibold text-sm sm:text-base shadow-lg"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑ Back to top ↑
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12">
          {/* Company Info */}
          <div className="text-center sm:text-left">
            <h3 className="text-xl sm:text-2xl font-black mb-4 sm:mb-5 bg-gradient-to-r from-orange-500 via-red-500 to-orange-500 text-transparent bg-clip-text">
              ShopHub
            </h3>
            <p className="text-gray-300 mb-5 sm:mb-6 text-sm sm:text-base leading-relaxed">
              Your one-stop destination for quality products at unbeatable
              prices. We're committed to providing exceptional customer service
              and fast delivery.
            </p>
            <div className="flex space-x-4 sm:space-x-5 justify-center sm:justify-start">
              <div className="p-2 sm:p-2.5 bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-orange-500 hover:to-red-500 transition-all duration-300 cursor-pointer transform hover:scale-110 shadow-lg">
                <FiFacebook className="text-lg sm:text-xl" />
              </div>
              <div className="p-2 sm:p-2.5 bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-orange-500 hover:to-red-500 transition-all duration-300 cursor-pointer transform hover:scale-110 shadow-lg">
                <FiTwitter className="text-lg sm:text-xl" />
              </div>
              <div className="p-2 sm:p-2.5 bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-orange-500 hover:to-red-500 transition-all duration-300 cursor-pointer transform hover:scale-110 shadow-lg">
                <FiInstagram className="text-lg sm:text-xl" />
              </div>
              <div className="p-2 sm:p-2.5 bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-orange-500 hover:to-red-500 transition-all duration-300 cursor-pointer transform hover:scale-110 shadow-lg">
                <FiYoutube className="text-lg sm:text-xl" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
              Quick Links
            </h3>
            <ul className="space-y-1.5 sm:space-y-2 text-sm sm:text-base">
              <li>
                <Link
                  to="/about"
                  className="text-gray-300 hover:text-orange-500 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-300 hover:text-orange-500 transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/careers"
                  className="text-gray-300 hover:text-orange-500 transition-colors"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  to="/press"
                  className="text-gray-300 hover:text-orange-500 transition-colors"
                >
                  Press Center
                </Link>
              </li>
              <li>
                <Link
                  to="/investors"
                  className="text-gray-300 hover:text-orange-500 transition-colors"
                >
                  Investor Relations
                </Link>
              </li>
              <li>
                <Link
                  to="/sustainability"
                  className="text-gray-300 hover:text-orange-500 transition-colors"
                >
                  Sustainability
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
              Customer Service
            </h3>
            <ul className="space-y-1.5 sm:space-y-2 text-sm sm:text-base">
              <li>
                <Link
                  to="/help"
                  className="text-gray-300 hover:text-orange-500 transition-colors"
                >
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  to="/returns"
                  className="text-gray-300 hover:text-orange-500 transition-colors"
                >
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link
                  to="/shipping"
                  className="text-gray-300 hover:text-orange-500 transition-colors"
                >
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link
                  to="/warranty"
                  className="text-gray-300 hover:text-orange-500 transition-colors"
                >
                  Warranty
                </Link>
              </li>
              <li>
                <Link
                  to="/size-guide"
                  className="text-gray-300 hover:text-orange-500 transition-colors"
                >
                  Size Guide
                </Link>
              </li>
              <li>
                <Link
                  to="/track-order"
                  className="text-gray-300 hover:text-orange-500 transition-colors"
                >
                  Track Your Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
              Contact Info
            </h3>
            <div className="space-y-2 sm:space-y-3 text-sm sm:text-base">
              <div className="flex items-center space-x-2 sm:space-x-3 justify-center sm:justify-start">
                <FiMapPin className="text-orange-500 flex-shrink-0" />
                <span className="text-gray-300 text-left">
                  123 Commerce Street, City, State 12345
                </span>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-3 justify-center sm:justify-start">
                <FiPhone className="text-orange-500 flex-shrink-0" />
                <span className="text-gray-300">1-800-123-4567</span>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-3 justify-center sm:justify-start">
                <FiMail className="text-orange-500 flex-shrink-0" />
                <span className="text-gray-300">support@petersambo.com</span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="mt-4 sm:mt-6">
              <h4 className="font-semibold mb-2 text-sm sm:text-base">
                Subscribe to our newsletter
              </h4>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 text-sm sm:text-base text-gray-900 rounded-md sm:rounded-l-md sm:rounded-r-none focus:outline-none"
                />
                <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 text-sm sm:text-base rounded-md sm:rounded-l-none sm:rounded-r-md transition-colors whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-300 text-xs sm:text-sm text-center md:text-left">
              © 2025 Peter Sambo. All rights reserved.
            </div>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-6 text-xs sm:text-sm">
              <Link
                to="/privacy"
                className="text-gray-300 hover:text-orange-500 transition-colors whitespace-nowrap"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-gray-300 hover:text-orange-500 transition-colors whitespace-nowrap"
              >
                Terms of Service
              </Link>
              <Link
                to="/cookies"
                className="text-gray-300 hover:text-orange-500 transition-colors whitespace-nowrap"
              >
                Cookie Policy
              </Link>
              <Link
                to="/accessibility"
                className="text-gray-300 hover:text-orange-500 transition-colors whitespace-nowrap"
              >
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
