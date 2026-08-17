import { Link, useNavigate } from "react-router-dom";
import { Mail, ArrowLeft } from "lucide-react";
import { useState } from "react";

import logo from "../assets/logo.png";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Temporary frontend behavior.
    // Password reset email will be connected to Spring Boot later.
    setSubmitted(true);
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

              

              <h2 className="text-4xl font-bold leading-tight">
                Don't worry,
                <br />
                Penny's got you.
              </h2>

              <p className="mt-5 text-purple-100 text-lg leading-8">
                We'll help you get back into your account
                and continue managing your finances.
              </p>

            </div>

            {/* Bottom Message */}

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10">

              <p className="text-sm text-purple-100">
                💡 Penny's tip
              </p>

              <p className="mt-2 font-medium">
                Keep your account details secure and
                never share your password.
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

                  <p className="text-gray-500 mt-3">
                    Enter your email address and we'll send
                    you instructions to reset your password.
                  </p>

                </div>

                {/* Form */}

                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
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
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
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
                    Send reset instructions
                  </button>

                </form>
              </>
            ) : (
              <>
                {/* Success State */}

                <div className="text-center">

                  <div className="w-16 h-16 mx-auto rounded-2xl bg-purple-50 flex items-center justify-center mb-6">
                    <Mail
                      size={30}
                      className="text-[#6D5DFC]"
                    />
                  </div>

                  <h2 className="text-3xl font-bold text-gray-900">
                    Check your email
                  </h2>

                  <p className="text-gray-500 mt-3 leading-7">
                    If an account exists for{" "}
                    <span className="font-medium text-gray-700">
                      {email}
                    </span>
                    , you'll receive instructions to reset
                    your password.
                  </p>

                  <button
                    type="button"
                    onClick={() => navigate("/login")}
                    className="
                      w-full
                      h-13
                      mt-7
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
                      transition-all
                    "
                  >
                    Back to sign in
                  </button>

                </div>
              </>
            )}

            {/* Back to Login */}

            {!submitted && (
              <Link
                to="/login"
                className="
                  flex
                  items-center
                  justify-center
                  gap-2
                  text-sm
                  font-medium
                  text-gray-500
                  hover:text-[#6D5DFC]
                  mt-7
                  transition
                "
              >
                <ArrowLeft size={17} />
                Back to sign in
              </Link>
            )}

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