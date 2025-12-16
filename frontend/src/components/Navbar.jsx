import { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const Navbar = () => {
  const { navigate, user, setUser, axios } = useContext(AppContext);
  const [open, setOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const logout = async () => {
    try {
      const { data } = await axios.get("http://localhost:4000/auth/logout");
      if (data.success) {
        setUser(false);
        navigate("/login");
        toast.success(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2">
        <img src={assets.logo} alt="logo" className="w-8 h-8" />
        <span className="font-bold text-lg text-gray-800">Jobpilot</span>
      </Link>

      {/* Desktop Menu */}
      <div className="hidden sm:flex items-center gap-8">
        <Link to={"/"} className="hover:text-blue-600 transition">Home</Link>
        <Link to={"/all-jobs"} className="hover:text-blue-600 transition">Jobs</Link>
        <Link to={"/about"} className="hover:text-blue-600 transition">About</Link>
        <Link to={"/interview-prep"} className="hover:text-blue-600 transition">Interview Prep</Link>
        <Link to={"/user/take-test"} className="hover:text-blue-600 transition">Take Test</Link>
        {/* ✅ New Mock Interview link */}
        <Link to={"/user/mock-interview"} className="hover:text-blue-600 transition">Mock Interview</Link>

        {/* User Profile / Login */}
        {user ? (
          <div
            className="relative inline-block"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
          >
            <img
              src={`http://localhost:4000/uploads/${user.image}` || assets.user_profile}
              alt="profile"
              className="w-12 h-12 rounded-full cursor-pointer border border-gray-300"
            />

            {isOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-md py-2 z-50">
                <p
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => navigate("/my-applications")}
                >
                  My Application
                </p>
                <p
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => navigate("/profile")}
                >
                  Profile
                </p>
                <p
                  className="px-4 py-2 text-red-500 cursor-pointer"
                  onClick={logout}
                >
                  Logout
                </p>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="cursor-pointer px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full"
          >
            Login
          </button>
        )}
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Menu"
        className="sm:hidden"
      >
        <svg
          width="21"
          height="15"
          viewBox="0 0 21 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="21" height="1.5" rx=".75" fill="#426287" />
          <rect x="8" y="6" width="13" height="1.5" rx=".75" fill="#426287" />
          <rect x="6" y="13" width="15" height="1.5" rx=".75" fill="#426287" />
        </svg>
      </button>

      {/* Mobile Menu */}
      <div
        className={`${
          open ? "flex" : "hidden"
        } absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm md:hidden`}
      >
        <Link to={"/"}>Home</Link>
        <Link to={"/all-jobs"}>Jobs</Link>
        <Link to={"/about"}>About</Link>
        <Link to={"/interview-prep"}>Interview Prep</Link>
        <Link to={"/user/take-test"}>Take Test</Link>
        {/* ✅ New Mock Interview link for mobile */}
        <Link to={"/user/mock-interview"}>Mock Interview</Link>

        <button
          onClick={() => navigate("/login")}
          className="cursor-pointer px-6 py-2 mt-3 bg-indigo-500 transition text-white rounded-full text-sm"
        >
          Login
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
