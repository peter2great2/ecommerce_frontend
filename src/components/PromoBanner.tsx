import React, { useState } from "react";
import { FiX, FiPercent } from "react-icons/fi";

const PromoBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white relative">
      <div className="max-w-7xl mx-auto px-8 sm:px-10 md:px-4 py-2 sm:py-3">
        <div className="flex items-center justify-center space-x-2 sm:space-x-3">
          <FiPercent className="text-sm sm:text-base md:text-xl animate-pulse hidden sm:block" />
          <p className="text-center text-xs sm:text-sm md:text-base font-medium sm:font-semibold">
            <span className="hidden sm:inline">🎉 New Year Sale: </span>
            <span className="text-yellow-200">Up to 75% OFF</span> on
            Electronics & Fashion
            <span className="hidden md:inline">
              {" "}
              | Free shipping on orders $35+
            </span>
          </p>
          <FiPercent className="text-sm sm:text-base md:text-xl animate-pulse hidden sm:block" />
        </div>
      </div>
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-200 transition-colors p-1"
        aria-label="Close banner"
      >
        <FiX className="text-base sm:text-lg" />
      </button>
    </div>
  );
};

export default PromoBanner;
