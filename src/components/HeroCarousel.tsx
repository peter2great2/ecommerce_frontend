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
    <div className="relative h-64 md:h-96 lg:h-[500px] object-contain overflow-hidden bg-gray-200">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-transform duration-500 ease-in-out ${
            index === currentSlide
              ? "transform translate-x-0"
              : index < currentSlide
              ? "transform -translate-x-full"
              : "transform translate-x-full"
          }`}
        >
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-opacity-30"></div>
            <div className="relative h-full flex items-center justify-center">
              <div className="text-center text-white max-w-2xl px-4">
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
                  {slide.title}
                </h1>
                <p className="text-lg md:text-xl lg:text-2xl mb-8">
                  {slide.subtitle}
                </p>
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-md text-lg font-semibold transition-colors duration-200">
                  {slide.buttonText}
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white rounded-full transition-all duration-200"
      >
        <FiChevronLeft className="text-2xl" fill="red" size={45} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white  rounded-full transition-all duration-200"
      >
        <FiChevronRight className="text-2xl" fill="red" size={45} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-200 ${
              index === currentSlide ? "bg-white" : "bg-white bg-opacity-50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;
