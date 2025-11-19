import React, { useState } from "react";
import { FiX, FiPercent } from "react-icons/fi";

const PromoBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white relative">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-center space-x-3">
          <FiPercent className="text-xl animate-pulse" />
          <p className="text-center font-semibold">
            <span className="hidden sm:inline">🎉 New Year Sale: </span>
            <span className="text-yellow-200">Up to 75% OFF</span> on
            Electronics & Fashion
            <span className="hidden sm:inline">
              {" "}
              | Free shipping on orders $35+
            </span>
          </p>
          <FiPercent className="text-xl animate-pulse" />
        </div>
      </div>
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-200 transition-colors"
      >
        <FiX className="text-lg" />
      </button>
    </div>
  );
};

export default PromoBanner;
