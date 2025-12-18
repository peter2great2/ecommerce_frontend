import React, { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import sample2 from "../assets/sample2.jpg";
import sample3 from "../assets/sample3.jpg";

interface Slide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
}

const HeroCarousel: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: Slide[] = [
    {
      id: 1,
      image: sample2,
      title: "New Year, New Tech",
      subtitle: "Discover the latest electronics with up to 50% off",
      buttonText: "Shop Electronics",
      buttonLink: "/electronics",
    },
    {
      id: 2,
      image: sample3,
      title: "Fashion Forward",
      subtitle: "Trending styles for every season",
      buttonText: "Shop Fashion",
      buttonLink: "/fashion",
    },
    {
      id: 3,
      image: sample2,
      title: "Transform Your Home",
      subtitle: "Beautiful furniture and decor for every space",
      buttonText: "Shop Home",
      buttonLink: "/home",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] xl:h-[550px] 2xl:h-[650px] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 shadow-xl">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-700 ease-in-out ${
            index === currentSlide
              ? "transform translate-x-0 opacity-100"
              : index < currentSlide
              ? "transform -translate-x-full opacity-0"
              : "transform translate-x-full opacity-0"
          }`}
        >
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
            <div className="relative h-full flex items-center justify-center px-4 sm:px-6">
              <div className="text-center text-white max-w-xs sm:max-w-xl md:max-w-2xl lg:max-w-3xl animate-fade-in">
                <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold mb-3 sm:mb-4 md:mb-6 drop-shadow-2xl leading-tight">
                  {slide.title}
                </h1>
                <p className="text-sm sm:text-base md:text-xl lg:text-2xl xl:text-3xl mb-5 sm:mb-7 md:mb-10 drop-shadow-lg font-medium">
                  {slide.subtitle}
                </p>
                <button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-6 sm:px-8 md:px-10 lg:px-12 py-2.5 sm:py-3 md:py-4 text-sm sm:text-base md:text-lg lg:text-xl rounded-full font-bold transition-all duration-300 shadow-2xl hover:shadow-orange-500/50 hover:scale-105 transform">
                  {slide.buttonText}
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}{" "}
      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-3 sm:left-5 md:left-6 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 rounded-full p-2 sm:p-3 md:p-4 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-110 backdrop-blur-sm"
      >
        <FiChevronLeft className="text-xl sm:text-2xl md:text-3xl" size={28} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-3 sm:right-5 md:right-6 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 rounded-full p-2 sm:p-3 md:p-4 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-110 backdrop-blur-sm"
      >
        <FiChevronRight className="text-xl sm:text-2xl md:text-3xl" size={28} />
      </button>
      {/* Indicators */}
      <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 sm:space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2.5 sm:h-3 md:h-3.5 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-white w-8 sm:w-10 md:w-12 shadow-lg"
                : "bg-white/50 hover:bg-white/75 w-2.5 sm:w-3 md:w-3.5"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;
