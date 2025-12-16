import { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { assets } from "../../assets/assets";
import { Link, Outlet, useLocation } from "react-router-dom";

const EmployerLayout = () => {
  const { navigate, setUser, axios } = useContext(AppContext);
  const location = useLocation();

  const sidebarLinks = [
    { name: "Companies", path: "/employer" },
    { name: "Add Company", path: "/employer/add-company" },
    { name: "Jobs", path: "/employer/jobs-list" },
    { name: "Post Job", path: "/employer/post-job" },
    { name: "Applicants", path: "/employer/applicants" },
  ];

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
    <div className="flex min-h-screen bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50">
      {/* Sidebar */}
      <div className="md:w-64 w-20 bg-white/70 backdrop-blur-md border-r border-gray-200 flex flex-col items-center py-6 shadow-lg sticky top-0">
        <Link to={"/employer"} className="mb-8">
          <img src={assets.logo} alt="Logo" className="w-20 md:w-32" />
        </Link>

        <div className="flex flex-col gap-3 w-full px-2">
          {sidebarLinks.map((item, index) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                to={item.path}
                key={index}
                className={`flex items-center justify-center md:justify-start gap-3 px-4 py-3 rounded-xl font-semibold transition-all duration-300
                  ${
                    isActive
                      ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg scale-105"
                      : "hover:bg-indigo-100 hover:scale-105 text-gray-700"
                  }`}
              >
                <p className="md:block hidden">{item.name}</p>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 md:p-10 overflow-auto">
        {/* Sticky Header */}
        <div className="sticky top-0 bg-white/50 backdrop-blur-md border-b border-gray-300 flex justify-between items-center px-4 py-3 rounded-lg shadow-sm mb-6 z-10">
          <h1 className="text-xl md:text-3xl font-bold text-indigo-700">
            Employer Dashboard
          </h1>

          {/* Logout button */}
          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-full shadow-md transition-transform hover:scale-105"
          >
            Logout
          </button>
        </div>

        {/* Render pages here */}
        <Outlet />
      </div>
    </div>
  );
};

export default EmployerLayout;
