import React from "react";
import ProductCard from "./ProductCard";

interface Product {
  id: string | number;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
  freeShipping?: boolean;
}

interface ProductGridProps {
  title: string;
  subtitle?: string;
  products: Product[];
  showViewAll?: boolean;
}

const ProductGrid: React.FC<ProductGridProps> = ({
  title,
  subtitle,
  products,
  showViewAll = true,
}) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 md:py-16">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 sm:mb-10 gap-4">
        <div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-2 sm:mb-3 bg-gradient-to-r from-gray-900 via-orange-600 to-gray-900 text-transparent bg-clip-text">
            {title}
          </h2>
          {subtitle && (
            <p className="text-base sm:text-lg md:text-xl text-gray-600 font-medium">
              {subtitle}
            </p>
          )}
        </div>
        {showViewAll && (
          <button className="text-orange-600 hover:text-orange-700 text-base sm:text-lg font-bold hover:underline transition-colors whitespace-nowrap flex items-center gap-2 group">
            View all
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </button>
        )}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5 md:gap-6 lg:gap-7">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
