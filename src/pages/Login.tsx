import React, { useState } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { useUser } from "../context/useUser";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { login, loading: userLoading } = useUser();
  const loading = userLoading;

  const validate = () => {
    if (!email || !password) {
      setError("Please enter both email and password.");
      return false;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return false;
    }
    setError(null);
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setError(null);
    try {
      await login(email, password);
      toast.success("Login successful");
      window.location.href = "/homepage";
      // navigate("/homepage");
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Login failed";
      setError(errorMessage);
      toast.error(errorMessage);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-gray-50 to-red-50 px-4 py-8 sm:py-12">
      <div className="max-w-4xl w-full bg-white shadow-2xl rounded-2xl sm:rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2 border border-gray-100">
        {/* Left: Promo / Illustration */}
        <div className="hidden md:flex flex-col justify-center p-6 lg:p-10 bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative z-10 mb-6">
            <h2 className="text-3xl lg:text-4xl font-black tracking-tight drop-shadow-xl">
              Welcome back to ShopHub
            </h2>
            <p className="mt-4 text-white/95 text-sm lg:text-base max-w-xs leading-relaxed">
              Discover curated deals and fast checkout. Sign in to continue your
              shopping journey.
            </p>
          </div>
          <div className="relative z-10 mt-auto">
            <div className="w-36 h-36 sm:w-44 sm:h-44 lg:w-52 lg:h-52 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-2xl">
              {/* simple cart icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-16 h-16 sm:w-18 sm:h-18 lg:w-20 lg:h-20 text-white/90"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4"
                />
                <circle cx="10" cy="20" r="1" />
                <circle cx="18" cy="20" r="1" />
              </svg>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <div className="p-6 sm:p-8 md:p-10 lg:p-12">
          <div className="mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-sm sm:text-base">
              S
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-semibold">
                Sign in to your account
              </h3>
              <p className="text-xs sm:text-sm text-gray-500">
                Enter your details to continue to ShopHub
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
            {error && (
              <div className="text-xs sm:text-sm text-red-700 bg-red-50 border border-red-100 rounded-md px-3 py-2">
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-sm sm:text-base shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                placeholder="you@company.com"
                aria-invalid={!!error}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label
                  htmlFor="password"
                  className="block text-xs sm:text-sm font-semibold text-gray-700"
                >
                  Password
                </label>
                <a
                  href="#"
                  className="text-xs sm:text-sm text-orange-600 hover:text-orange-700 font-semibold hover:underline"
                >
                  Forgot?
                </a>
              </div>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-sm sm:text-base shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-4 py-3 sm:py-4 text-sm sm:text-base font-bold focus:outline-none focus:ring-2 focus:ring-orange-400 disabled:opacity-60 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              {loading ? (
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  ></path>
                </svg>
              ) : (
                "Sign in"
              )}
            </button>

            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex-1 h-px bg-gray-200" />
              <div className="text-xs sm:text-sm text-gray-400">
                or continue with
              </div>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              <button
                type="button"
                className="flex items-center justify-center gap-1.5 sm:gap-2 rounded-lg sm:rounded-xl border border-gray-200 px-2 sm:px-4 py-2 sm:py-3 hover:bg-gray-50"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  viewBox="0 0 533.5 544.3"
                >
                  <path
                    fill="#4285F4"
                    d="M533.5 278.4c0-17.4-1.6-34.1-4.6-50.3H272v95.2h147.5c-6.4 34.7-25.6 64.1-54.6 83.6v69.4h88.2c51.6-47.5 81.4-117.6 81.4-198z"
                  />
                  <path
                    fill="#34A853"
                    d="M272 544.3c73.7 0 135.6-24.4 180.8-66.3l-88.2-69.4c-24.5 16.4-55.8 26-92.6 26-71 0-131.2-47.9-152.6-112.1H29.5v70.6C74.6 485.6 167.5 544.3 272 544.3z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M119.4 325.1c-7.8-23.3-7.8-48.4 0-71.7V182.8H29.5c-39.6 78.9-39.6 170.6 0 249.5l89.9-69.2z"
                  />
                  <path
                    fill="#EA4335"
                    d="M272 109.2c39 0 74.1 13.4 101.7 39.5l76.2-76.2C406.8 24 345 0 272 0 167.5 0 74.6 58.7 29.5 146.1l89.9 70.6C140.8 156.9 201 109.2 272 109.2z"
                  />
                </svg>
                <span className="text-xs sm:text-sm font-medium">Google</span>
              </button>

              <button
                type="button"
                className="flex items-center justify-center gap-1.5 sm:gap-2 rounded-lg sm:rounded-xl border border-gray-200 px-2 sm:px-4 py-2 sm:py-3 hover:bg-gray-50"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="currentColor"
                    d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 5 3.66 9.13 8.44 9.88v-6.99H7.9v-2.89h2.54V9.41c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.23.2 2.23.2v2.45h-1.25c-1.23 0-1.61.76-1.61 1.54v1.85h2.74l-.44 2.89h-2.3V21.9C18.34 21.13 22 17 22 12z"
                  />
                </svg>
                <span className="text-xs sm:text-sm font-medium">Facebook</span>
              </button>
            </div>
          </form>

          <p className="mt-4 sm:mt-6 text-center text-xs sm:text-sm text-gray-500">
            New to ShopHub?{" "}
            <Link
              to="/register"
              className="text-orange-600 hover:underline font-medium"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
