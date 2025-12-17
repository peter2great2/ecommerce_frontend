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
    <section className="bg-gray-50 py-8 sm:py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">
            Why Choose ShopHub?
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            We're committed to providing the best shopping experience
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-6 md:gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-orange-100 text-orange-600 rounded-full mb-3 sm:mb-4 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
                  <IconComponent className="text-xl sm:text-2xl" />
                </div>
                <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 mb-1 sm:mb-2">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-gray-600">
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
