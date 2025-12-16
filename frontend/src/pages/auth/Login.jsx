// src/pages/Login.jsx
import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { AppContext } from "../../context/AppContext";

function Login() {
  const { navigate, setUser, setAdmin, axios } = useContext(AppContext);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        "http://localhost:4000/auth/login",
        formData
      );

      if (data.success) {
        if (data.user.role === "employer") {
          setUser(data.user);
          navigate("/employer");
          toast.success(data.message);
        } else if (data.user.role === "student") {
          setUser(data.user);
          navigate("/");
          toast.success(data.message);
        } else {
          setAdmin(true);
          navigate("/admin");
          toast.success(data.message);
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-indigo-100 via-blue-50 to-white">
      <form
        onSubmit={handleSubmit}
        className="bg-white/80 backdrop-blur-lg shadow-xl rounded-2xl max-w-md w-full p-8 mx-4 border border-gray-100"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
          Welcome Back 👋
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Please login to continue
        </p>

        {/* Email Input */}
        <div className="relative mb-5">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder=" "
            className="peer w-full border border-gray-300 rounded-lg px-4 pt-5 pb-2 outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 transition"
          />
          <label
            className="absolute left-4 top-2.5 text-gray-500 text-sm peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 transition-all"
          >
            Email Address
          </label>
        </div>

        {/* Password Input */}
        <div className="relative mb-5">
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            placeholder=" "
            className="peer w-full border border-gray-300 rounded-lg px-4 pt-5 pb-2 outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 transition"
          />
          <label
            className="absolute left-4 top-2.5 text-gray-500 text-sm peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 transition-all"
          >
            Password
          </label>
        </div>

        {/* Forgot Password */}
        <div className="text-right mb-4">
          <a href="#" className="text-sm text-indigo-600 hover:underline">
            Forgot Password?
          </a>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-indigo-500 text-white font-semibold py-3 rounded-lg hover:bg-indigo-600 transition-all duration-300 shadow-md"
        >
          Login
        </button>

        {/* Signup Link */}
        <p className="text-center text-gray-600 mt-6">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-indigo-600 font-medium hover:underline"
          >
            Signup Now
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
