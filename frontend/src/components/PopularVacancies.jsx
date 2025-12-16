import { vacancies } from "../assets/assets";
import { Link } from "react-router-dom";
import { Briefcase } from "lucide-react"; // 👈 Example icon

const PopularVacancies = () => {
  const gradients = [
    "from-blue-100 to-blue-200 text-blue-900",
    "from-green-100 to-green-200 text-green-900",
    "from-yellow-100 to-yellow-200 text-yellow-900",
    "from-purple-100 to-purple-200 text-purple-900",
    "from-pink-100 to-pink-200 text-pink-900",
    "from-indigo-100 to-indigo-200 text-indigo-900",
    "from-red-100 to-red-200 text-red-900",
    "from-teal-100 to-teal-200 text-teal-900",
  ];

  return (
    <div className="py-16">
      <h1 className="text-2xl md:text-5xl font-bold text-gray-800 relative inline-block">
        Most Popular Vacancies
        <span className="absolute left-0 -bottom-2 w-1/3 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></span>
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12">
        {vacancies.map((item, index) => {
          const gradientClass = gradients[index % gradients.length];

          return (
            <Link
              key={index}
              to={`/jobs/${item.title.toLowerCase().replace(/\s+/g, "-")}`}
              className={`flex flex-col max-w-[260px] items-center justify-center gap-3 border border-gray-200 rounded-2xl py-8 px-6 shadow-lg transition-all duration-500 ease-in-out cursor-pointer bg-gradient-to-br ${gradientClass}
                hover:shadow-2xl hover:scale-110 hover:rotate-1 hover:shadow-blue-300`}
            >
              <div className="bg-white p-3 rounded-full shadow-md">
                <Briefcase className="w-6 h-6 text-gray-700" />
              </div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-sm opacity-80">{item.count} open positions</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default PopularVacancies;
