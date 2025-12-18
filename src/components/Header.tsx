import React, { useState } from "react";
import {
  FiSearch,
  FiShoppingCart,
  FiUser,
  FiMenu,
  FiHeart,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import PromoBanner from "./PromoBanner";
import { FiUserX } from "react-icons/fi";
import { useUser } from "../context/useUser";
import { useCart } from "../context/useCart";
import { CartProvider } from "../context/cartProvider";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { user, loading } = useUser();
  const { totalItems } = useCart();

  return (
    <>
      <PromoBanner />
      <header className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white sticky top-0 z-50 shadow-xl">
        {/* Top bar */}
        <div className="bg-gray-800/80 backdrop-blur-sm text-xs sm:text-sm py-2 border-b border-gray-700">
          <div className="max-w-7xl mx-auto px-2 sm:px-4 flex flex-wrap justify-between items-center gap-y-2">
            <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-center md:text-left w-full sm:w-auto justify-center sm:justify-start">
              <span className="whitespace-nowrap text-[10px] sm:text-xs md:text-sm">
                Free shipping on orders over $35
              </span>
              <span className="hidden sm:inline">|</span>
              <span className="whitespace-nowrap hidden md:inline text-[10px] sm:text-xs md:text-sm">
                Customer Service: +2349137165829
              </span>
            </div>
            <div className="hidden sm:flex space-x-2 sm:space-x-4 text-xs sm:text-sm">
              <Link
                to="/account"
                className="hover:text-orange-500 whitespace-nowrap"
              >
                Your Account
              </Link>
              <Link
                to="/orders"
                className="hover:text-orange-500 whitespace-nowrap"
              >
                Returns & Orders
              </Link>
            </div>
          </div>
        </div>

        {/* Main header */}
        <div className="max-w-7xl mx-auto px-2 sm:px-4 py-2 sm:py-3">
          <div className="flex items-center justify-between gap-2">
            {/* Logo */}
            <Link
              to="/homepage"
              className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0 group"
            >
              <div className="text-xl sm:text-2xl md:text-3xl font-black bg-gradient-to-r from-orange-500 via-red-500 to-orange-500 text-transparent bg-clip-text animate-gradient">
                ShopHub
              </div>
              <div className="text-xs sm:text-sm text-gray-400 group-hover:text-orange-400 transition-colors">
                .com
              </div>
            </Link>

            {/* Search Bar (hidden on small screens) */}
            <div className="hidden md:flex flex-1 max-w-xl lg:max-w-2xl mx-4 lg:mx-8">
              <div className="relative flex w-full shadow-lg rounded-lg overflow-hidden">
                <select className="bg-gray-100 text-gray-900 px-2 lg:px-3 py-2.5 text-xs lg:text-sm border-r border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500">
                  <option>All</option>
                  <option>Electronics</option>
                  <option>Clothing</option>
                  <option>Books</option>
                  <option>Home & Garden</option>
                </select>
                <input
                  type="text"
                  placeholder="Search for products, brands and more..."
                  className="flex-1 px-3 lg:px-4 py-2.5 text-sm lg:text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 px-4 lg:px-5 py-2.5 transition-all duration-300 hover:shadow-lg">
                  <FiSearch className="text-white text-lg lg:text-xl" />
                </button>
              </div>
            </div>

            {/* Mobile search toggle (visible on small screens) */}
            <div className="md:hidden flex-1 max-w-[200px] sm:max-w-xs px-2 sm:px-4">
              {isSearchOpen ? (
                <div className="w-full">
                  <div className="relative flex">
                    <select className="bg-white text-gray-900 px-2 py-1.5 sm:py-2 text-xs rounded-l-md border-r border-gray-300 focus:outline-none">
                      <option>All</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Search..."
                      className="flex-1 px-2 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-900 focus:outline-none"
                    />
                    <button className="bg-orange-500 hover:bg-orange-600 px-2 sm:px-3 py-1.5 sm:py-2 rounded-r-md transition-colors">
                      <FiSearch className="text-white text-sm sm:text-base" />
                    </button>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Right side icons */}
            <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-4">
              {/* Mobile search icon */}
              <button
                onClick={() => setIsSearchOpen((s) => !s)}
                className="md:hidden p-1 sm:p-2 text-gray-200 hover:text-orange-500"
                aria-label="Open search"
              >
                <FiSearch className="text-lg sm:text-xl" />
              </button>

              <Link
                to="/wishlist"
                className="hidden sm:flex flex-col items-center hover:text-orange-500 transition-colors"
              >
                <FiUserX className="text-lg sm:text-xl" />
                <span className="text-[10px] sm:text-xs hidden md:block">
                  Admin
                </span>
              </Link>
              <Link
                to="/wishlist"
                className="flex flex-col items-center hover:text-orange-500 transition-colors"
              >
                <FiHeart className="text-lg sm:text-xl" />
                <span className="text-[10px] sm:text-xs hidden md:block">
                  Wishlist
                </span>
              </Link>

              <Link
                to="/cart"
                className="flex items-center hover:text-orange-500 transition-colors relative"
              >
                <div className="flex flex-col items-center">
                  <div className="relative">
                    <FiShoppingCart className="text-xl sm:text-2xl" />
                    {totalItems > 0 && (
                      <span className="absolute -top-1.5 sm:-top-2 -right-1.5 sm:-right-2 bg-orange-500 text-white text-[10px] sm:text-xs rounded-full h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center font-medium">
                        {totalItems}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] sm:text-xs font-semibold hidden md:block">
                    Cart
                  </span>
                </div>
              </Link>
              <Link
                to="/login"
                className="flex flex-col items-center hover:text-orange-500 transition-colors"
              >
                <FiUser className="text-lg sm:text-xl" />
                <div className="text-[10px] sm:text-xs">
                  {loading ? (
                    <span className="hidden sm:inline">Loading...</span>
                  ) : user ? (
                    <span className="hidden md:inline truncate max-w-[60px]">
                      Hello, {user.username || user.firstName}
                    </span>
                  ) : (
                    <span className="hidden md:inline">Sign in</span>
                  )}
                  <span
                    className="md:hidden text-[10px] sm:text-xs"
                    aria-hidden
                  >
                    Account
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="bg-gray-800/90 backdrop-blur-sm border-t border-gray-700">
          <div className="max-w-7xl mx-auto px-2 sm:px-4">
            <div className="flex items-center space-x-4 sm:space-x-6 lg:space-x-8 py-2.5 overflow-x-auto scrollbar-hide">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="flex items-center space-x-1.5 hover:text-orange-400 transition-colors whitespace-nowrap text-xs sm:text-sm font-semibold px-2 py-1 rounded-md hover:bg-gray-700/50"
              >
                <FiMenu />
                <span className="hidden sm:inline">All Categories</span>
                <span className="sm:hidden">Menu</span>
              </button>

              <div className="hidden lg:flex space-x-6 xl:space-x-8 text-sm">
                <Link
                  to="/deals"
                  className="hover:text-orange-500 transition-colors whitespace-nowrap"
                >
                  Today's Deals
                </Link>
                <Link
                  to="/electronics"
                  className="hover:text-orange-500 transition-colors whitespace-nowrap"
                >
                  Electronics
                </Link>
                <Link
                  to="/fashion"
                  className="hover:text-orange-500 transition-colors whitespace-nowrap"
                >
                  Fashion
                </Link>
                <Link
                  to="/home"
                  className="hover:text-orange-500 transition-colors whitespace-nowrap"
                >
                  Home & Kitchen
                </Link>
                <Link
                  to="/books"
                  className="hover:text-orange-500 transition-colors whitespace-nowrap"
                >
                  Books
                </Link>
                <Link
                  to="/sports"
                  className="hover:text-orange-500 transition-colors whitespace-nowrap"
                >
                  Sports
                </Link>
                <Link
                  to="/automotive"
                  className="hover:text-orange-500 transition-colors whitespace-nowrap"
                >
                  Automotive
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Mobile Categories Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-gradient-to-b from-gray-700 to-gray-800 border-t border-gray-600 shadow-2xl">
            <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-5">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <Link
                  to="/deals"
                  className="hover:text-orange-500 transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Today's Deals
                </Link>
                <Link
                  to="/electronics"
                  className="hover:text-orange-500 transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Electronics
                </Link>
                <Link
                  to="/fashion"
                  className="hover:text-orange-500 transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Fashion
                </Link>
                <Link
                  to="/home"
                  className="hover:text-orange-500 transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Home & Kitchen
                </Link>
                <Link
                  to="/books"
                  className="hover:text-orange-500 transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Books
                </Link>
                <Link
                  to="/sports"
                  className="hover:text-orange-500 transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sports
                </Link>
                <Link
                  to="/automotive"
                  className="hover:text-orange-500 transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Automotive
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
