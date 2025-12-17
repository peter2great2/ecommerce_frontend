import React, { useState } from "react";
import { FiStar, FiHeart, FiShoppingCart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { useCart } from "../context/useCart";
import { useWishlist } from "../context/useWishlist";
import { toast } from "react-toastify";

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

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [isAdding, setIsAdding] = useState(false);

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = async () => {
    setIsAdding(true);
    try {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        inStock: true,
        originalPrice: product.originalPrice,
      });
      toast.success(`${product.name} added to cart!`, {
        position: "bottom-right",
        autoClose: 2000,
      });
    } catch (_error) {
      toast.error("Failed to add to cart", {
        position: "bottom-right",
      });
    } finally {
      setTimeout(() => setIsAdding(false), 500);
    }
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    if (inWishlist) {
      removeFromWishlist(product.id);
      toast.info("Removed from wishlist", {
        position: "bottom-right",
        autoClose: 1500,
      });
    } else {
      addToWishlist(product);
      toast.success("Added to wishlist!", {
        position: "bottom-right",
        autoClose: 1500,
      });
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 group overflow-hidden flex flex-col">
      {/* Product Image */}
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-40 sm:h-44 md:h-48 object-contain group-hover:scale-105 transition-transform duration-300"
        />

        {/* Badges */}
        <div className="absolute top-1.5 sm:top-2 left-1.5 sm:left-2 flex flex-col space-y-1">
          {product.badge && (
            <span className="bg-red-500 text-white px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-semibold rounded">
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="bg-green-500 text-white px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-semibold rounded">
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          className="absolute top-1.5 sm:top-2 right-1.5 sm:right-2 p-1.5 sm:p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors opacity-100 md:opacity-0 md:group-hover:opacity-100"
        >
          {inWishlist ? (
            <FaHeart className="text-red-500 text-sm sm:text-base" />
          ) : (
            <FiHeart className="text-gray-600 hover:text-red-500 transition-colors text-sm sm:text-base" />
          )}
        </button>

        {/* Quick Action Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 md:group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center opacity-0 md:group-hover:opacity-100">
          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className="bg-orange-500 hover:bg-orange-600 text-white px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm rounded-md flex items-center space-x-1 sm:space-x-2 transform translate-y-4 md:group-hover:translate-y-0 transition-transform duration-300 disabled:opacity-50"
          >
            <FiShoppingCart className="text-sm sm:text-base" />
            <span>{isAdding ? "Adding..." : "Quick Add"}</span>
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col">
        {/* Free Shipping Badge */}
        {product.freeShipping && (
          <div className="mb-1.5 sm:mb-2">
            <span className="text-[10px] sm:text-xs text-green-600 font-semibold bg-green-50 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
              FREE Shipping
            </span>
          </div>
        )}

        {/* Product Name */}
        <h3 className="text-xs sm:text-sm font-medium text-gray-900 mb-1.5 sm:mb-2 line-clamp-2 hover:text-orange-600 cursor-pointer flex-grow">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center mb-1.5 sm:mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <FiStar
                key={i}
                className={`w-3 h-3 sm:w-4 sm:h-4 ${
                  i < Math.floor(product.rating)
                    ? "text-yellow-400 fill-current"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-[10px] sm:text-xs md:text-sm text-gray-600 ml-1 sm:ml-2">
            ({product.reviews.toLocaleString()})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-1.5 sm:space-x-2 mb-2 sm:mb-3">
          <span className="text-sm sm:text-base md:text-lg font-bold text-gray-900">
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="text-xs sm:text-sm text-gray-500 line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={isAdding}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white py-1.5 sm:py-2 px-3 sm:px-4 text-xs sm:text-sm rounded-md transition-colors duration-200 flex items-center justify-center space-x-1 sm:space-x-2 disabled:opacity-50"
        >
          <FiShoppingCart className="text-sm sm:text-base" />
          <span>{isAdding ? "Adding..." : "Add to Cart"}</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
