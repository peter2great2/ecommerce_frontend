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
    <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 group overflow-hidden flex flex-col border border-gray-100 hover:border-orange-200 transform hover:-translate-y-1">
      {/* Product Image */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-white">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 sm:h-52 md:h-56 lg:h-60 object-contain group-hover:scale-110 transition-transform duration-500 p-4"
        />

        {/* Badges */}
        <div className="absolute top-2 sm:top-3 left-2 sm:left-3 flex flex-col space-y-1.5">
          {product.badge && (
            <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-2 sm:px-2.5 py-1 sm:py-1.5 text-[10px] sm:text-xs font-bold rounded-lg shadow-lg">
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-2 sm:px-2.5 py-1 sm:py-1.5 text-[10px] sm:text-xs font-bold rounded-lg shadow-lg">
              -{discount}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          className="absolute top-2 sm:top-3 right-2 sm:right-3 p-2 sm:p-2.5 bg-white rounded-full shadow-lg hover:shadow-xl hover:bg-red-50 transition-all duration-300 opacity-100 md:opacity-0 md:group-hover:opacity-100 transform hover:scale-110"
        >
          {inWishlist ? (
            <FaHeart className="text-red-500 text-sm sm:text-base" />
          ) : (
            <FiHeart className="text-gray-600 hover:text-red-500 transition-colors text-sm sm:text-base" />
          )}
        </button>

        {/* Quick Action Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 md:group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center opacity-0 md:group-hover:opacity-100">
          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-lg flex items-center space-x-2 transform translate-y-6 md:group-hover:translate-y-0 transition-all duration-300 disabled:opacity-50 shadow-xl"
          >
            <FiShoppingCart className="text-sm sm:text-base" />
            <span>{isAdding ? "Adding..." : "Quick Add"}</span>
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        {/* Free Shipping Badge */}
        {product.freeShipping && (
          <div className="mb-2 sm:mb-2.5">
            <span className="text-[10px] sm:text-xs text-green-700 font-bold bg-gradient-to-r from-green-50 to-emerald-50 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-md border border-green-200">
              🚚 FREE Shipping
            </span>
          </div>
        )}

        {/* Product Name */}
        <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 sm:mb-2.5 line-clamp-2 hover:text-orange-600 cursor-pointer flex-grow transition-colors group-hover:text-orange-600">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center mb-2 sm:mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <FiStar
                key={i}
                className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                  i < Math.floor(product.rating)
                    ? "text-yellow-500 fill-current"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-xs sm:text-sm text-gray-600 ml-1.5 sm:ml-2 font-medium">
            ({product.reviews.toLocaleString()})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-2 mb-3 sm:mb-4">
          <span className="text-lg sm:text-xl md:text-2xl font-bold text-orange-600">
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="text-sm sm:text-base text-gray-400 line-through font-medium">
              ${product.originalPrice}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={isAdding}
          className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-2.5 sm:py-3 px-4 text-sm sm:text-base font-semibold rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 shadow-md hover:shadow-lg transform hover:scale-105"
        >
          <FiShoppingCart className="text-sm sm:text-base" />
          <span>{isAdding ? "Adding..." : "Add to Cart"}</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
