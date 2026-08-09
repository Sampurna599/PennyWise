import { Link } from "react-router-dom";
import { ArrowLeft, Mail } from "lucide-react";
import { useState } from "react";

import logo from "../assets/logo.png";

function ForgotPassword() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Temporary UI behavior.
    // Password reset API will be connected later.
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] flex items-center justify-center px-6 py-10">

      <div className="w-full max-w-6xl bg-white rounded-[2rem] shadow-2xl overflow-hidden grid lg:grid-cols-2">

        {/* ================= LEFT SIDE ================= */}

        <div className="hidden lg:flex relative overflow-hidden bg-gradient-to-br from-[#5B4CF0] via-[#6C5CE7] to-[#8B5CF6] p-12 text-white">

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

            {/* Message */}

            <div className="max-w-md">

              <h2 className="text-4xl font-bold leading-tight">
                Don't worry.
                <br />
                We've got you covered.
              </h2>

              <p className="mt-5 text-purple-100 text-lg leading-8">
                Enter your email and we'll help you get
                back into your PennyWise account.
              </p>

            </div>

            {/* Tip */}

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10">

              <p className="text-sm text-purple-100">
                Penny's tip
              </p>

              <p className="mt-2 font-medium">
                Keep your account details secure and
                never share your password with anyone.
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

            {!submitted ? (

              <>
                {/* Heading */}

                <div className="mb-8">

                  <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                    Forgot your password?
                  </h2>

                  <p className="text-gray-500 mt-3 leading-6">
                    No problem. Enter your email address
                    and we'll send you a password reset link.
                  </p>

                </div>

                {/* Form */}

                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >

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
                    Send reset link
                  </button>

                </form>

              </>

            ) : (

              /* ================= SUCCESS ================= */

              <div className="text-center">

                <div className="w-16 h-16 mx-auto rounded-2xl bg-green-50 flex items-center justify-center mb-6">

                  <Mail
                    size={28}
                    className="text-green-500"
                  />

                </div>

                <h2 className="text-3xl font-bold text-gray-900">
                  Check your email
                </h2>

                <p className="text-gray-500 mt-4 leading-6">
                  If an account exists with that email,
                  you'll receive instructions to reset
                  your password.
                </p>

              </div>

            )}

            {/* Back to Login */}

            <div className="mt-8 text-center">

              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#6D5DFC] hover:underline"
              >
                <ArrowLeft size={16} />
                Back to sign in
              </Link>

            </div>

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

export default ForgotPassword;