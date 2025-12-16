import { assets } from "../assets/assets";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const JobCard = ({ job }) => {
  const { navigate } = useContext(AppContext);

  // ✅ Handle if job.company is string or object
  const companyName =
    typeof job.company === "object" ? job.company.name : job.company;

  const companyLogo =
    typeof job.company === "object" && job.company.logo
      ? `http://localhost:4000/uploads/${job.company.logo}`
      : assets.company_placeholder; // fallback if no logo

  return (
    <div
      onClick={() => navigate(`/job-details/${job._id}`)}
      className="relative group p-6 flex flex-col gap-4 rounded-2xl border border-transparent 
        w-auto lg:w-[424px] cursor-pointer transition-all duration-500 ease-in-out
        bg-gradient-to-r from-indigo-100 via-sky-100 to-indigo-100 backdrop-blur-md shadow-md
        hover:shadow-[0_0_25px_rgba(79,70,229,0.5)] hover:scale-105 hover:-rotate-1"
    >
      {/* Save Icon (Floating Top-Right) */}
      <div className="absolute top-4 right-4">
        <img
          src={assets.save_later_icon}
          alt="save"
          className="w-8 h-8 opacity-80 hover:opacity-100 transition-transform duration-300 
          group-hover:animate-bounce"
        />
      </div>

      {/* Job Title */}
      <h1 className="text-xl font-bold text-gray-800 group-hover:text-teal-700 transition">
        {job.title}
      </h1>

      {/* Job Type + Salary */}
      <div className="flex gap-4 items-center">
        <p className="text-sm bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full shadow-sm">
          {job.type}
        </p>
        <p className="text-sm text-gray-700 font-medium">💰 {job.salary}</p>
      </div>

      {/* Company Info */}
      <div className="flex items-center gap-4 mt-4">
        <img
          src={companyLogo}
          alt="company-logo"
          className="w-[56px] h-[56px] rounded-full border border-gray-300 shadow-sm object-cover"
        />
        <div className="flex flex-col">
          <h3 className="font-semibold text-gray-800">{companyName}</h3>
          <h3 className="text-sm text-gray-600">{job.location}</h3>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
