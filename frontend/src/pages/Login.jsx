import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

import logo from "../assets/logo.png";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Temporary navigation.
    // Real authentication will be connected to Spring Boot later.
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] flex items-center justify-center px-6 py-10">

      <div className="w-full max-w-6xl bg-white rounded-[2rem] shadow-2xl overflow-hidden grid lg:grid-cols-2">

        {/* ================= LEFT SIDE ================= */}

        <div className="hidden lg:flex relative overflow-hidden bg-gradient-to-br from-[#5B4CF0] via-[#6C5CE7] to-[#8B5CF6] p-12 text-white">

          {/* Decorative circles */}

          <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full" />

          <div className="absolute -bottom-32 -left-20 w-80 h-80 bg-white/10 rounded-full" />

          <div className="relative z-10 flex flex-col justify-between w-full">

            {/* Branding */}

            <div className="flex items-center gap-4">

              <img
                src={logo}
                alt="PennyWise logo"
                className="w-16 h-16 object-contain rounded-2xl bg-white/10 p-2"
              />

              <div>
                <h1 className="text-2xl font-bold">
                  PennyWise
                </h1>

                <p className="text-sm text-purple-200">
                  Smart Finance
                </p>
              </div>

            </div>

            {/* Main Message */}

            <div className="max-w-md">

              <div className="text-7xl mb-6">
                
              </div>

              <h2 className="text-4xl font-bold leading-tight">
                Make every penny
                <br />
                count.
              </h2>

              <p className="mt-5 text-purple-100 text-lg leading-8">
                Track your spending, manage your budget,
                and build better financial habits with PennyWise.
              </p>

            </div>

            {/* Bottom Message */}

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10">

              <p className="text-sm text-purple-100">
                💡 Penny's tip
              </p>

              <p className="mt-2 font-medium">
                Small savings today can become big
                possibilities tomorrow.
              </p>

            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}

        <div className="p-8 sm:p-12 lg:p-16 flex items-center">

          <div className="w-full max-w-md mx-auto">

            {/* Mobile Logo */}

            <div className="flex lg:hidden items-center gap-3 mb-10">

              <img
                src={logo}
                alt="PennyWise logo"
                className="w-12 h-12 object-contain"
              />

              <div>

                <h1 className="font-bold text-xl">
                  PennyWise
                </h1>

                <p className="text-xs text-gray-500">
                  Smart Finance
                </p>

              </div>

            </div>

            {/* Heading */}

            <div className="mb-8">

              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Welcome back 👋
              </h2>

              <p className="text-gray-500 mt-3">
                Sign in to continue managing your finances.
              </p>

            </div>

            {/* Login Form */}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* Email */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email address
                </label>

                <div className="relative">

                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="email"
                    placeholder="you@example.com"
                    required
                    className="
                      w-full
                      h-13
                      pl-11
                      pr-4
                      rounded-xl
                      border border-gray-200
                      bg-gray-50
                      outline-none
                      transition
                      focus:bg-white
                      focus:border-[#6D5DFC]
                      focus:ring-4
                      focus:ring-[#6D5DFC]/10
                    "
                  />

                </div>

              </div>

              {/* Password */}

              <div>

                <div className="flex justify-between items-center mb-2">

                  <label className="text-sm font-semibold text-gray-700">
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-sm font-medium text-[#6D5DFC] hover:underline"
                  >
                    Forgot password?
                  </Link>

                </div>

                <div className="relative">

                  <Lock
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    required
                    className="
                      w-full
                      h-13
                      pl-11
                      pr-12
                      rounded-xl
                      border border-gray-200
                      bg-gray-50
                      outline-none
                      transition
                      focus:bg-white
                      focus:border-[#6D5DFC]
                      focus:ring-4
                      focus:ring-[#6D5DFC]/10
                    "
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="
                      absolute
                      right-4
                      top-1/2
                      -translate-y-1/2
                      text-gray-400
                      hover:text-gray-700
                    "
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>

                </div>

              </div>

              {/* Remember Me */}

              <div className="flex items-center gap-2">

                <input
                  id="remember"
                  type="checkbox"
                  className="w-4 h-4 accent-[#6D5DFC]"
                />

                <label
                  htmlFor="remember"
                  className="text-sm text-gray-600"
                >
                  Remember me
                </label>

              </div>

              {/* Submit */}

              <button
                type="submit"
                className="
                  w-full
                  h-13
                  rounded-xl
                  bg-gradient-to-r
                  from-[#5B4CF0]
                  to-[#7C4DFF]
                  text-white
                  font-semibold
                  shadow-lg
                  shadow-purple-500/20
                  hover:shadow-xl
                  hover:shadow-purple-500/30
                  hover:-translate-y-0.5
                  active:translate-y-0
                  transition-all
                "
              >
                Sign in
              </button>

            </form>

            {/* Register */}

            <p className="text-center text-sm text-gray-500 mt-8">

              Don't have an account?{" "}

              <Link
                to="/register"
                className="font-semibold text-[#6D5DFC] hover:underline"
              >
                Create one
              </Link>

            </p>

            {/* Footer */}

            <p className="text-center text-xs text-gray-400 mt-10">
              © 2026 PennyWise · Your money, your way.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;