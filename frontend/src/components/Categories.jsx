import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Categories = () => {
  const colors = [
    "from-blue-100 to-blue-200 text-blue-900",
    "from-green-100 to-green-200 text-green-900",
    "from-yellow-100 to-yellow-200 text-yellow-900",
    "from-purple-100 to-purple-200 text-purple-900",
    "from-pink-100 to-pink-200 text-pink-900",
    "from-indigo-100 to-indigo-200 text-indigo-900",
    "from-red-100 to-red-200 text-red-900",
    "from-teal-100 to-teal-200 text-teal-900",
  ];

  const { categoriesData, navigate } = useContext(AppContext);

  return (
    <div className="py-16 px-6">
      {/* Heading */}
      <h1 className="text-3xl md:text-5xl font-extrabold text-center 
        bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent 
        drop-shadow-md">
        🌟 Most Popular Categories
      </h1>
      <p className="text-center text-gray-600 mt-3 max-w-2xl mx-auto">
        Discover opportunities across multiple fields
      </p>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12">
        {categoriesData.map((item, index) => {
          const colorClass = colors[index % colors.length];
          return (
            <div
              key={index}
              onClick={() => navigate(`/jobs/${item.name}`)}
              className={`flex flex-col items-center justify-center gap-3 
                rounded-2xl py-8 px-6 cursor-pointer 
                bg-gradient-to-br ${colorClass} 
                shadow-md hover:shadow-xl hover:scale-105 
                transition-all duration-300`}
            >
              {/* Logo */}
              <div className="w-16 h-16 flex items-center justify-center 
                bg-white/60 backdrop-blur-md rounded-full shadow-md">
                <img
                  src={`http://localhost:4000/uploads/${item.logo}`}
                  alt=""
                  className="w-10 h-10 rounded-full object-cover"
                />
              </div>

              {/* Name & Positions */}
              <div className="text-center">
                <h3 className="text-lg font-bold">{item.name}</h3>
                <p className="text-sm opacity-80">{item.positions} open positions</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Categories;
