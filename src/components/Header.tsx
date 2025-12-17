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
      <header className="bg-gray-900 text-white sticky top-0 z-50">
        {/* Top bar */}
        <div className="bg-gray-800 text-sm py-2">
          <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-between items-center gap-y-2">
            <div className="flex flex-wrap items-center gap-2 text-center md:text-left">
              <span className="whitespace-nowrap">
                Free shipping on orders over $35
              </span>
              <span className="hidden sm:inline">|</span>
              <span className="whitespace-nowrap">
                Customer Service: +2349137165829
              </span>
            </div>
            <div className="flex space-x-4">
              <Link to="/account" className="hover:text-orange-500">
                Your Account
              </Link>
              <Link to="/orders" className="hover:text-orange-500">
                Returns & Orders
              </Link>
            </div>
          </div>
        </div>

        {/* Main header */}
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between flex-wrap">
            {/* Logo */}
            <Link to="/homepage" className="flex items-center space-x-2">
              <div className="text-2xl font-bold text-orange-500">ShopHub</div>
              <div className="text-xs text-gray-300">.com</div>
            </Link>

            {/* Search Bar (hidden on small screens) */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-8">
              <div className="relative flex w-full">
                <select className="bg-gray-100 text-gray-900 px-3 py-2 rounded-l-md border-r border-gray-300 focus:outline-none">
                  <option>All</option>
                  <option>Electronics</option>
                  <option>Clothing</option>
                  <option>Books</option>
                  <option>Home & Garden</option>
                </select>
                <input
                  type="text"
                  placeholder="Search products..."
                  className="flex-1 px-4 py-2 text-gray-900 focus:outline-none rounded-none"
                />
                <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-r-md transition-colors">
                  <FiSearch className="text-white" />
                </button>
              </div>
            </div>

            {/* Mobile search toggle (visible on small screens) */}
            <div className="md:hidden flex-1 px-4">
              {isSearchOpen ? (
                <div className="w-full">
                  <div className="relative flex">
                    <select className="bg-white text-gray-900 px-3 py-2 rounded-l-md border-r border-gray-300 focus:outline-none">
                      <option>All</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Search products..."
                      className="flex-1 px-4 py-2 text-gray-900 focus:outline-none"
                    />
                    <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-r-md transition-colors">
                      <FiSearch className="text-white" />
                    </button>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Right side icons */}
            <div className="flex items-center space-x-4">
              {/* Mobile search icon */}
              <button
                onClick={() => setIsSearchOpen((s) => !s)}
                className="md:hidden p-2 text-gray-200 hover:text-orange-500"
                aria-label="Open search"
              >
                <FiSearch className="text-xl" />
              </button>

              <Link
                to="/wishlist"
                className="flex flex-col items-center hover:text-orange-500 transition-colors"
              >
                <FiUserX className="text-xl" />
                <span className="text-xs hidden sm:block">Admin</span>
              </Link>
              <Link
                to="/wishlist"
                className="flex flex-col items-center hover:text-orange-500 transition-colors"
              >
                <FiHeart className="text-xl" />
                <span className="text-xs hidden sm:block">Wishlist</span>
              </Link>

              <Link
                to="/cart"
                className="flex items-center hover:text-orange-500 transition-colors relative"
              >
                <div className="flex flex-col items-center">
                  <div className="relative">
                    <FiShoppingCart className="text-2xl" />
                    {totalItems > 0 && (
                      <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {totalItems}
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-semibold hidden sm:block">
                    Cart
                  </span>
                </div>
              </Link>
              <Link
                to="/login"
                className="flex flex-col items-center hover:text-orange-500 transition-colors"
              >
                <FiUser className="text-xl" />
                <div className="text-xs">
                  {loading ? (
                    <span>Loading...</span>
                  ) : user ? (
                    <span className="hidden sm:inline">
                      Hello, {user.username || user.firstName}
                    </span>
                  ) : (
                    <span className="hidden sm:inline">Sign in</span>
                  )}
                  <span className="sm:hidden text-xs" aria-hidden>
                    Account
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="bg-gray-800 border-t border-gray-700">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center space-x-8 py-2">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="flex items-center space-x-1 hover:text-orange-500 transition-colors"
              >
                <FiMenu />
                <span>All Categories</span>
              </button>

              <div className="hidden md:flex space-x-8">
                <Link
                  to="/deals"
                  className="hover:text-orange-500 transition-colors"
                >
                  Today's Deals
                </Link>
                <Link
                  to="/electronics"
                  className="hover:text-orange-500 transition-colors"
                >
                  Electronics
                </Link>
                <Link
                  to="/fashion"
                  className="hover:text-orange-500 transition-colors"
                >
                  Fashion
                </Link>
                <Link
                  to="/home"
                  className="hover:text-orange-500 transition-colors"
                >
                  Home & Kitchen
                </Link>
                <Link
                  to="/books"
                  className="hover:text-orange-500 transition-colors"
                >
                  Books
                </Link>
                <Link
                  to="/sports"
                  className="hover:text-orange-500 transition-colors"
                >
                  Sports
                </Link>
                <Link
                  to="/automotive"
                  className="hover:text-orange-500 transition-colors"
                >
                  Automotive
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Mobile Categories Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-700 border-t border-gray-600">
            <div className="max-w-7xl mx-auto px-4 py-4">
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/electronics"
                  className="hover:text-orange-500 transition-colors py-2"
                >
                  Electronics
                </Link>
                <Link
                  to="/fashion"
                  className="hover:text-orange-500 transition-colors py-2"
                >
                  Fashion
                </Link>
                <Link
                  to="/home"
                  className="hover:text-orange-500 transition-colors py-2"
                >
                  Home & Kitchen
                </Link>
                <Link
                  to="/books"
                  className="hover:text-orange-500 transition-colors py-2"
                >
                  Books
                </Link>
                <Link
                  to="/sports"
                  className="hover:text-orange-500 transition-colors py-2"
                >
                  Sports
                </Link>
                <Link
                  to="/automotive"
                  className="hover:text-orange-500 transition-colors py-2"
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
