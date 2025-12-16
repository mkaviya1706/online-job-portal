import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import JobCard from "../components/JobCard";

const AllJobs = () => {
  const { jobsData } = useContext(AppContext);

  // search states
  const [jobType, setJobType] = useState("");
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  // filter jobs safely
  const filteredJobs = jobsData.filter((job) => {
    const type = String(job?.type || "").toLowerCase();
    const title = String(job?.title || "").toLowerCase();
    const company =
      typeof job?.company === "string"
        ? job.company.toLowerCase()
        : job?.company?.name
        ? String(job.company.name).toLowerCase()
        : "";
    const description = String(job?.description || "").toLowerCase();
    const loc = String(job?.location || "").toLowerCase();

    return (
      (jobType === "" || type === jobType.toLowerCase()) &&
      (keyword === "" ||
        title.includes(keyword.toLowerCase()) ||
        company.includes(keyword.toLowerCase()) ||
        description.includes(keyword.toLowerCase())) &&
      (location === "" || loc.includes(location.toLowerCase()))
    );
  });

  return (
    <div className="py-16">
      <h1 className="text-2xl md:text-5xl font-semibold text-gray-800 mb-8">
        Available Jobs
      </h1>

      {/* Search Bar */}
      <div className="flex flex-col md:flex-row items-center gap-4 bg-white shadow-md rounded-full px-6 py-3 mb-10">
        {/* Job type dropdown */}
        <select
          className="outline-none border-none text-gray-600"
          value={jobType}
          onChange={(e) => setJobType(e.target.value)}
        >
          <option value="">Select job type</option>
          <option value="full-time">Full-time</option>
          <option value="part-time">Part-time</option>
          <option value="internship">Internship</option>
        </select>

        {/* Keyword input */}
        <input
          type="text"
          placeholder="Enter keyword / designation / companies"
          className="flex-1 outline-none text-gray-600"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />

        {/* Location input */}
        <input
          type="text"
          placeholder="Enter location"
          className="flex-1 outline-none text-gray-600"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        {/* Search button */}
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full"
          onClick={() => {}}
        >
          Search
        </button>
      </div>

      {/* Jobs Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => <JobCard key={job._id} job={job} />)
        ) : (
          <p className="text-gray-500 text-lg">No jobs found</p>
        )}
      </div>
    </div>
  );
};

export default AllJobs;
