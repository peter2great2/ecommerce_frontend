import { FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Paid() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-green-100 px-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8 text-center">
        {/* Icon */}
        <div className="flex justify-center mb-4">
          <FaCheckCircle className="text-green-600 text-7xl" />
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Payment Successful
        </h1>

        {/* Message */}
        <p className="text-gray-600 mb-6">
          Your payment has been completed successfully. Thank you for your
          purchase.
        </p>

        {/* Transaction Info */}
        <div className="bg-green-50 border border-green-100 rounded-xl p-4 mb-6">
          <p className="text-sm text-gray-500">Transaction ID</p>
          <p className="font-mono text-sm text-gray-800 mt-1">TXN-123456</p>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-xl font-medium transition">
            View Receipt
          </button>
          <Link
            to={"/"}
            className="w-full border border-gray-300 hover:bg-gray-50 text-gray-700 py-2.5 rounded-xl font-medium transition"
          >
            Go to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
