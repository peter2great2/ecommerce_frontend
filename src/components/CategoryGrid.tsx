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
      image: sample2,
      link: "/electronics",
      itemCount: 15420,
    },
    {
      id: 2,
      name: "Fashion",
      image: sample2,
      link: "/fashion",
      itemCount: 28750,
    },
    {
      id: 3,
      name: "Home & Kitchen",
      image: sample2,
      link: "/home",
      itemCount: 12890,
    },
    {
      id: 4,
      name: "Books",
      image: sample2,
      link: "/books",
      itemCount: 45680,
    },
    {
      id: 5,
      name: "Sports & Outdoors",
      image: sample2,
      link: "/sports",
      itemCount: 9340,
    },
    {
      id: 6,
      name: "Beauty & Health",
      image: sample2,
      link: "/beauty",
      itemCount: 18760,
    },
    {
      id: 7,
      name: "Toys & Games",
      image: sample2,
      link: "/toys",
      itemCount: 7250,
    },
    {
      id: 8,
      name: "Automotive",
      image: sample2,
      link: "/automotive",
      itemCount: 11230,
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Shop by Category
        </h2>
        <p className="text-gray-600">
          Discover millions of products across these popular categories
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={category.link}
            className="group bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden"
          >
            <div className="relative overflow-hidden">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0  bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
            </div>
            <div className="p-4 text-center">
              <h3 className="font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">
                {category.name}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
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
