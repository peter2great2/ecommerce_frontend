import React from "react";
import { Link } from "react-router-dom";
import sample2 from "../assets/sample2.jpg";
// import axios from "axios";

interface Category {
  id: number;
  name: string;
  image: string;
  link: string;
  itemCount: number;
}

const CategoryGrid: React.FC = () => {
  const categories: Category[] = [
    {
      id: 1,
      name: "Electronics",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRSyG5pltRD3oh2ziX5aoZnlBgEE0N1F1EIA&s",

      link: "/electronics",
      itemCount: 15420,
    },
    {
      id: 2,
      name: "Fashion",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSHThnjpRg0wmattWf5B1wE58NHh4DqgjI9Q&s",
      link: "/fashion",
      itemCount: 28750,
    },
    {
      id: 3,
      name: "Home & Kitchen",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxCwbTlg2yUCFXJsDfVCuHX53-L0K15bRbIQ&s",
      link: "/home",
      itemCount: 12890,
    },
    {
      id: 4,
      name: "Books",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUvpG2U9ZTdAv5-DiKr-D7gRU-zXDmHttYYQ&s",
      link: "/books",
      itemCount: 45680,
    },
    {
      id: 5,
      name: "Sports & Outdoors",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBaDv1OmJQMB4OKn6KDa9CaVl-IXULHxtFMQ&s",
      link: "/sports",
      itemCount: 9340,
    },
    {
      id: 6,
      name: "Beauty & Health",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQok8e0_bU_5cKPE1e7yrMfqrjon5RqnySaA&s",
      link: "/beauty",
      itemCount: 18760,
    },
    {
      id: 7,
      name: "Toys & Games",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTGCiHO-dYmt4cwVG5wrSSrcP3FrPFrub1uQ&s",
      link: "/toys",
      itemCount: 7250,
    },
    {
      id: 8,
      name: "Automotive",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuFiIicxjvUnO_tyuBbkwqL2Y4jbi0Jxtkuw&s",
      link: "/automotive",
      itemCount: 11230,
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 md:py-12">
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">
          Shop by Category
        </h2>
        <p className="text-sm sm:text-base text-gray-600">
          Discover millions of products across these popular categories
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={category.link}
            className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
          >
            <div className="relative overflow-hidden">
              <img
                src={"" + category.image}
                alt={category.name}
                className="w-full h-28 sm:h-32 md:h-40 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
            </div>
            <div className="p-3 sm:p-4 text-center">
              <h3 className="text-sm sm:text-base font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">
                {category.name}
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 mt-0.5 sm:mt-1">
                {category.itemCount.toLocaleString()} items
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
