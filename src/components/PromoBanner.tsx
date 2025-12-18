import React, { useState } from "react";
import { FiX, FiPercent } from "react-icons/fi";

const PromoBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-orange-600 via-red-500 to-pink-600 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="relative max-w-7xl mx-auto px-8 sm:px-10 md:px-4 py-2.5 sm:py-3.5">
        <div className="flex items-center justify-center space-x-2 sm:space-x-3 animate-pulse">
          <FiPercent className="text-base sm:text-lg md:text-2xl hidden sm:block" />
          <p className="text-center text-xs sm:text-sm md:text-base lg:text-lg font-bold sm:font-extrabold">
            <span className="hidden sm:inline">🎉 New Year Sale: </span>
            <span className="text-yellow-100 drop-shadow-lg">
              Up to 75% OFF
            </span>{" "}
            on Electronics & Fashion
            <span className="hidden md:inline">
              {" "}
              | 🚚 Free shipping on orders $35+
            </span>
          </p>
          <FiPercent className="text-base sm:text-lg md:text-2xl hidden sm:block" />
        </div>
      </div>
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-yellow-200 transition-all p-1.5 hover:bg-white/20 rounded-full duration-300"
        aria-label="Close banner"
      >
        <FiX className="text-base sm:text-lg" />
      </button>
    </div>
  );
};

export default PromoBanner;
