// src/pages/Signup.jsx
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const Signup = () => {
  const { navigate, axios } = useContext(AppContext);

  const [preview, setPreview] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    image: null,
  });

  // input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // file change
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFormData({ ...formData, image: selectedFile });

    if (selectedFile) {
      const imageUrl = URL.createObjectURL(selectedFile);
      setPreview(imageUrl);
    }
  };

  // submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formPayload = new FormData();
      formPayload.append("name", formData.name);
      formPayload.append("email", formData.email);
      formPayload.append("password", formData.password);
      formPayload.append("role", formData.role);
      formPayload.append("image", formData.image);

      const response = await axios.post(
        "http://localhost:4000/auth/signup",
        formPayload,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const data = response.data;

      if (data.success) {
        toast.success(data.message);
        navigate("/login");
      } else {
        toast.error(data.message || "Signup failed");
      }
    } catch (error) {
      console.error("Signup error:", error);
      toast.error(error.response?.data?.message || "Server error");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-white">
      <form
        onSubmit={handleSubmit}
        className="bg-white/80 backdrop-blur-lg shadow-xl rounded-2xl max-w-md w-full p-8 mx-4 border border-gray-100"
      >
        <h2 className="text-3xl font-bold mb-2 text-center text-gray-800">
          Create Account ✨
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Join us today! It only takes a minute.
        </p>

        {/* Image Preview & Upload */}
        <div className="w-full mb-6">
          {preview && (
            <div className="mb-3 flex justify-center">
              <img
                src={preview}
                alt="Selected profile preview"
                className="w-24 h-24 rounded-full border shadow-md object-cover"
              />
            </div>
          )}
          <label className="block border-2 border-dashed border-indigo-300 rounded-lg p-4 text-center cursor-pointer hover:bg-indigo-50 transition">
            <span className="text-sm text-gray-600">
              {preview ? "Change profile picture" : "Upload profile picture"}
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        </div>

        {/* Floating Label Inputs */}
        <div className="relative mb-5">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder=" "
            className="peer w-full border border-gray-300 rounded-lg px-4 pt-5 pb-2 outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 transition"
          />
          <label className="absolute left-4 top-2.5 text-gray-500 text-sm peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 transition-all">
            Full Name
          </label>
        </div>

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
          <label className="absolute left-4 top-2.5 text-gray-500 text-sm peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 transition-all">
            Email Address
          </label>
        </div>

        <div className="relative mb-5">
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 transition bg-white"
          >
            <option value="">Select your role</option>
            <option value="employer">Employer</option>
            <option value="student">Student</option>
          </select>
        </div>

        <div className="relative mb-6">
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            placeholder=" "
            className="peer w-full border border-gray-300 rounded-lg px-4 pt-5 pb-2 outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 transition"
          />
          <label className="absolute left-4 top-2.5 text-gray-500 text-sm peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 transition-all">
            Password
          </label>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-500 text-white font-semibold py-3 rounded-lg hover:bg-indigo-600 transition-all duration-300 shadow-md"
        >
          Sign Up
        </button>

        <p className="text-center text-gray-600 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 font-medium hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
