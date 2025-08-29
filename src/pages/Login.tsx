import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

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
    setLoading(true);
    setError(null);
    try {
      await new Promise((res) => setTimeout(res, 800));
      await axios
        .post("http://localhost:3000/api/auth/login", { email, password })
        .then((response) => {
          console.log(response.data);
          toast.success("Login successful");
          navigate("/homepage");
        })
        .catch((error) => {
          toast.error(error.response.data.message || "Login failed");
        });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4">
      <div className="max-w-4xl w-full bg-white shadow-lg rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left: Promo / Illustration */}
        <div className="hidden md:flex flex-col justify-center p-10 bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 text-white">
          <div className="mb-6">
            <h2 className="text-3xl font-extrabold tracking-tight">
              Welcome back to Shoply
            </h2>
            <p className="mt-3 text-indigo-100/90 max-w-xs">
              Discover curated deals and fast checkout. Sign in to continue your
              shopping journey.
            </p>
          </div>
          <div className="mt-auto">
            <div className="w-48 h-48 rounded-xl bg-white/10 flex items-center justify-center">
              {/* simple cart icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-20 h-20 text-white/90"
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
        <div className="p-8 md:p-12">
          <div className="mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
              S
            </div>
            <div>
              <h3 className="text-xl font-semibold">Sign in to your account</h3>
              <p className="text-sm text-gray-500">
                Enter your details to continue to Shoply
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="text-sm text-red-700 bg-red-50 border border-red-100 rounded-md px-3 py-2">
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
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
                className="mt-1 block w-full rounded-xl border border-gray-200 px-4 py-3 shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
                placeholder="you@company.com"
                aria-invalid={!!error}
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Password
                </label>
                <a href="#" className="text-sm text-indigo-600 hover:underline">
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
                className="mt-1 block w-full rounded-xl border border-gray-200 px-4 py-3 shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 text-white px-4 py-3 font-semibold hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 disabled:opacity-60"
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

            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-gray-200" />
              <div className="text-sm text-gray-400">or continue with</div>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 hover:bg-gray-50"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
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
                <span className="text-sm font-medium">Google</span>
              </button>

              <button
                type="button"
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 hover:bg-gray-50"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-blue-600"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="currentColor"
                    d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 5 3.66 9.13 8.44 9.88v-6.99H7.9v-2.89h2.54V9.41c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.23.2 2.23.2v2.45h-1.25c-1.23 0-1.61.76-1.61 1.54v1.85h2.74l-.44 2.89h-2.3V21.9C18.34 21.13 22 17 22 12z"
                  />
                </svg>
                <span className="text-sm font-medium">Facebook</span>
              </button>
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            New to Shoply?{" "}
            <a href="#" className="text-indigo-600 hover:underline">
              Create an account
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
