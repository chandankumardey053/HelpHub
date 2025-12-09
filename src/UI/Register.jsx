import React, { useState } from "react";
import {
  FaUserPlus,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaGoogle,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Registration successful!", {
      style: { background: "green", color: "white" },
    });
    setTimeout(() => navigate("/Login"), 1500);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-900 via-black to-gray-900 text-white pt-28 pb-30">
      <Toaster />
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white text-gray-800 p-8 rounded-2xl shadow-2xl w-[90%] max-w-md"
      >
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-blue-600 flex items-center justify-center gap-2">
            <FaUserPlus /> Create Account
          </h1>
          <p className="text-gray-500 text-sm">
            Join HelpHub and start making a difference
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          {/* Name */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Full Name
            </label>
            <div className="flex items-center border rounded-lg px-3 mt-1">
              <FaUserPlus className="text-gray-400 mr-2" />
              <input
                type="text"
                placeholder="Enter your name"
                required
                className="w-full py-2 focus:outline-none"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Email
            </label>
            <div className="flex items-center border rounded-lg px-3 mt-1">
              <FaEnvelope className="text-gray-400 mr-2" />
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="w-full py-2 focus:outline-none"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Password
            </label>
            <div className="flex items-center border rounded-lg px-3 mt-1">
              <FaLock className="text-gray-400 mr-2" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                required
                className="w-full py-2 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-500"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Confirm Password
            </label>
            <div className="flex items-center border rounded-lg px-3 mt-1">
              <FaLock className="text-gray-400 mr-2" />
              <input
                type={showConfirm ? "text" : "password"}
                placeholder="Confirm password"
                required
                className="w-full py-2 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="text-gray-500"
              >
                {showConfirm ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {/* Terms and Conditions */}
          <div className="flex items-center text-sm">
            <input type="checkbox" required className="mr-2 accent-blue-600" />
            <p className="text-gray-600">
              I agree to the{" "}
              <span className="text-blue-600 font-medium cursor-pointer hover:underline">
                Terms & Privacy Policy
              </span>
            </p>
          </div>

          {/* Register Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition"
          >
            Sign Up
          </motion.button>

          {/* OR Divider */}
          <div className="flex items-center justify-center my-3">
            <div className="w-full border-t"></div>
            <span className="mx-3 text-gray-400 text-sm">or</span>
            <div className="w-full border-t"></div>
          </div>

          {/* Google Sign Up */}
          <button
            type="button"
            onClick={() =>
              toast("Redirecting to Google Sign-Up...", {
                icon: "🌐",
                style: { background: "orange", color: "white" },
              })
            }
            className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition"
          >
            <FaGoogle /> Sign Up with Google
          </button>
        </form>

        <p className="mt-5 text-gray-600 text-sm text-center">
          Already have an account?{" "}
          <span
            className="text-blue-600 font-semibold cursor-pointer hover:underline"
            onClick={() => navigate("/Login")}
          >
            Login
          </span>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
