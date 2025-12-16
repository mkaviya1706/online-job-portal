import { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { assets } from "../../assets/assets";
import { Link, Outlet } from "react-router-dom";

const AdminLayout = () => {
  const { navigate, setAdmin, axios } = useContext(AppContext);

  const sidebarLinks = [
    { name: "Categories", path: "/admin" },
    { name: "Add Category", path: "/admin/add-category" },
    { name: "Companies", path: "/admin/all-companies" },
    { name: "Applications", path: "/admin/all-applications" },
    { name: "All Users", path: "/admin/all-users" },
    { name: "Jobs", path: "/admin/jobs" },
  ];

  const logout = async () => {
    try {
      const { data } = await axios.get("http://localhost:4000/auth/logout");
      if (data.success) {
        setAdmin(false);
        navigate("/login");
        toast.success(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-50 via-indigo-50 to-pink-50">
      {/* Header */}
      <header className="flex items-center justify-between px-6 md:px-10 py-3 bg-white shadow-md">
        <Link to={"/admin"}>
          <img src={assets.logo} alt="Logo" className="h-10 md:h-12" />
        </Link>
        <div className="flex items-center gap-4 md:gap-6 text-gray-700">
          <p className="font-semibold">Hi! Admin</p>
          <button
            onClick={logout}
            className="px-4 py-2 border border-indigo-400 text-indigo-700 font-semibold rounded-full hover:bg-indigo-100 transition"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="md:w-64 w-20 bg-white border-r border-gray-200 shadow-inner flex flex-col py-6 transition-all duration-300">
          {sidebarLinks.map((link, idx) => (
            <Link
              to={link.path}
              key={idx}
              className={`flex items-center gap-3 py-3 px-6 mx-3 rounded-lg mb-2 font-medium text-gray-700 hover:bg-gradient-to-r hover:from-indigo-100 hover:to-purple-100 hover:text-indigo-600 transition ${
                idx === 0 ? "bg-indigo-50 text-indigo-600 font-bold shadow-sm" : ""
              }`}
            >
              <span className="md:block hidden">{link.name}</span>
            </Link>
          ))}
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 md:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
