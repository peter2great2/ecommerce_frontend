import React from "react";
import {
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiHeadphones,
  FiCreditCard,
  FiAward,
} from "react-icons/fi";

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: FiTruck,
      title: "Free Shipping",
      description: "Free shipping on orders over $35",
    },
    {
      icon: FiShield,
      title: "Secure Payment",
      description: "100% secure payment processing",
    },
    {
      icon: FiRefreshCw,
      title: "Easy Returns",
      description: "30-day hassle-free returns",
    },
    {
      icon: FiHeadphones,
      title: "24/7 Support",
      description: "Customer support anytime",
    },
    {
      icon: FiCreditCard,
      title: "Multiple Payment",
      description: "Accept all major credit cards",
    },
    {
      icon: FiAward,
      title: "Quality Guarantee",
      description: "Premium quality products",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-gray-50 via-white to-gray-50 py-12 sm:py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-2 sm:mb-3 bg-gradient-to-r from-gray-900 via-orange-600 to-gray-900 text-transparent bg-clip-text">
            Why Choose ShopHub?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 font-medium">
            We're committed to providing the best shopping experience
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="text-center group bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 hover:border-orange-200"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 bg-gradient-to-br from-orange-100 to-red-100 text-orange-600 rounded-2xl mb-4 sm:mb-5 group-hover:from-orange-500 group-hover:to-red-500 group-hover:text-white transition-all duration-300 shadow-md group-hover:shadow-xl group-hover:scale-110 transform">
                  <IconComponent className="text-2xl sm:text-3xl" />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 group-hover:text-orange-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 font-medium">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
