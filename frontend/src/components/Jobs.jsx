import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import JobCard from "./JobCard";

const Jobs = () => {
  const { jobsData } = useContext(AppContext);

  return (
    <div className="py-16">
      {/* Gradient headline with emoji like Most Popular Categories */}
      <h1 className="text-2xl md:text-5xl font-extrabold text-center flex items-center justify-center gap-3">
        <span className="text-4xl">💼</span>
        <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
          Featured Jobs
        </span>
      </h1>

      {/* Jobs Grid */}
      <div className="my-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-center justify-center gap-12">
        {jobsData.map((job) => (
          <JobCard key={job._id} job={job} />
        ))}
      </div>
    </div>
  );
};

export default Jobs;
