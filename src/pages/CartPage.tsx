import React from "react";
import {
  FiPlus,
  FiMinus,
  FiTrash2,
  FiShoppingBag,
  FiLoader,
} from "react-icons/fi";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useCart } from "../context/useCart";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const CartPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const {
    items: cartItems,
    updateQuantity,
    removeFromCart,
    subtotal,
    total,
  } = useCart();
  const navigate = useNavigate();

  const shipping = subtotal > 35 ? 0 : 9.99;
  const tax = subtotal * 0.08;

  const handleContinueShopping = () => {
    navigate("/");
  };

  const handleCheckout = async () => {
    setIsLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:3000/api/order/checkout",
        {},
        { withCredentials: true }
      );
      const orderId = response.data.order._id;
      console.log("Order ID:", orderId);

      // Initialize payment with the orderId
      const paymentResponse = await axios.post(
        "http://localhost:3000/api/payment/initialize",
        { orderId },
        { withCredentials: true }
      );
      console.log("Payment Response:", paymentResponse.data);

      // Wait for 2 seconds before redirecting
      await new Promise((resolve) => setTimeout(resolve, 2000));

      if (paymentResponse.data && paymentResponse.data.data.payment_link) {
        window.location.href = paymentResponse.data.data.payment_link;
      } else {
        console.error("No payment link received:", paymentResponse.data);
        alert("Failed to initialize payment. Please try again.");
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Checkout error:", error);
      if (axios.isAxiosError(error)) {
        console.error("Error response:", error.response?.data);
        alert(
          error.response?.data?.message || "An error occurred during checkout"
        );
      }
      setIsLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 md:py-16 text-center">
          <FiShoppingBag className="text-4xl sm:text-5xl md:text-6xl text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Your cart is empty
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">
            Looks like you haven't added anything to your cart yet.
          </p>
          <button
            onClick={handleContinueShopping}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-md text-base sm:text-lg font-semibold transition-colors"
          >
            Start Shopping
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 md:py-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 sm:mb-8 md:mb-10 bg-gradient-to-r from-gray-900 via-orange-600 to-gray-900 text-transparent bg-clip-text">
          Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="border-b border-gray-200 p-3 sm:p-4 md:p-6 last:border-b-0"
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
                    {/* Product Image */}
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full sm:w-20 md:w-24 h-32 sm:h-20 md:h-24 object-contain rounded-md flex-shrink-0"
                      />
                    ) : (
                      <div className="w-full sm:w-20 md:w-24 h-32 sm:h-20 md:h-24 bg-gray-200 rounded-md flex items-center justify-center flex-shrink-0">
                        <span className="text-gray-400 text-xs">No Image</span>
                      </div>
                    )}

                    {/* Product Details & Actions Container */}
                    <div className="flex-1 w-full sm:w-auto">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                        {/* Product Details */}
                        <div className="flex-1">
                          <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-1">
                            {item.name}
                          </h3>
                          <p className="text-sm sm:text-base text-gray-600 mb-2">
                            ${item.price.toFixed(2)} each
                          </p>
                          {!item.inStock && (
                            <p className="text-red-600 text-xs sm:text-sm font-medium">
                              Out of Stock
                            </p>
                          )}
                        </div>

                        {/* Quantity & Price & Remove */}
                        <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4">
                          {/* Quantity Controls */}
                          <div className="flex items-center space-x-2 sm:space-x-3">
                            <button
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                              className="p-1 hover:bg-gray-100 rounded-md transition-colors"
                              disabled={!item.inStock}
                            >
                              <FiMinus className="text-gray-600 text-sm" />
                            </button>
                            <span className="w-6 sm:w-8 text-center font-medium text-sm sm:text-base">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              className="p-1 hover:bg-gray-100 rounded-md transition-colors"
                              disabled={!item.inStock}
                            >
                              <FiPlus className="text-gray-600 text-sm" />
                            </button>
                          </div>

                          {/* Price */}
                          <div className="text-right min-w-[70px] sm:min-w-[80px]">
                            <p className="text-base sm:text-lg font-bold text-gray-900">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                          </div>

                          {/* Remove Button */}
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="p-1.5 sm:p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                            aria-label="Remove item"
                          >
                            <FiTrash2 className="text-base sm:text-lg" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-5 sm:p-6 md:p-8 lg:sticky lg:top-4 border border-gray-100">
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-4 sm:mb-6 pb-3 border-b-2 border-orange-500">
                Order Summary
              </h2>

              <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-4 text-sm sm:text-base">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium">
                    {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-medium">${tax.toFixed(2)}</span>
                </div>
                <hr className="my-3 sm:my-4" />
                <div className="flex justify-between text-base sm:text-lg font-bold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              {shipping > 0 && subtotal < 35 && (
                <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">
                  Add ${(35 - subtotal).toFixed(2)} more for free shipping!
                </p>
              )}

              <button
                onClick={handleCheckout}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 disabled:from-orange-400 disabled:to-red-400 disabled:cursor-not-allowed text-white py-3 sm:py-4 px-4 rounded-xl text-base sm:text-lg font-bold transition-all duration-300 mb-3 sm:mb-4 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                {isLoading ? (
                  <>
                    <FiLoader className="animate-spin text-lg" />
                    Processing...
                  </>
                ) : (
                  "Proceed to Checkout"
                )}
              </button>

              <button
                onClick={handleContinueShopping}
                className="w-full border-2 border-gray-300 hover:border-orange-500 text-gray-700 hover:text-orange-600 py-3 sm:py-4 px-4 rounded-xl text-base sm:text-lg font-bold hover:bg-orange-50 transition-all duration-300 transform hover:scale-105"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CartPage;
