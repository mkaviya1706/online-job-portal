import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const PostJob = () => {
  const { navigate, axios, user } = useContext(AppContext);

  const [jobData, setJobData] = useState({
    title: "",
    company: "",
    description: "",
    location: "",
    salary: "",
    type: "",
    requirements: "",
    benefits: "",
    jobLevel: "",
    education: "",
    experience: "",
  });

  const [companies, setCompanies] = useState([]);

  const handleChange = (e) => {
    setJobData({ ...jobData, [e.target.name]: e.target.value });
  };

  const fetchCompanies = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:4000/company/get-employer-companies"
      );
      if (data.success) setCompanies(data.companies);
      else toast.error(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Error fetching companies");
    }
  };

  useEffect(() => {
    if (user) fetchCompanies();
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("http://localhost:4000/job/post", jobData);
      if (data.success) {
        toast.success(data.message);
        navigate("/employer/jobs-list");
      } else toast.error(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Job post failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-indigo-200 p-8 space-y-6"
      >
        {/* Heading */}
        <h2 className="text-4xl font-extrabold text-center
          bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent drop-shadow-md">
          📌 Post a New Job
        </h2>
        <p className="text-center text-gray-600">Fill the details below to post a job</p>

        {/* Job Title */}
        <div className="flex flex-col">
          <label className="mb-2 text-indigo-700 font-semibold">Job Title</label>
          <input
            type="text"
            name="title"
            value={jobData.title}
            onChange={handleChange}
            placeholder="Enter job title"
            className="px-4 py-3 border-2 border-indigo-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-300 transition duration-300"
            required
          />
        </div>

        {/* Company */}
        <div className="flex flex-col">
          <label className="mb-2 text-indigo-700 font-semibold">Company</label>
          <select
            name="company"
            value={jobData.company}
            onChange={handleChange}
            className="px-4 py-3 border-2 border-indigo-300 rounded-xl cursor-pointer focus:outline-none focus:ring-4 focus:ring-indigo-300 transition duration-300"
            required
          >
            <option value="">Select a company</option>
            {companies.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Job Description */}
        <div className="flex flex-col">
          <label className="mb-2 text-indigo-700 font-semibold">Job Description</label>
          <textarea
            name="description"
            value={jobData.description}
            onChange={handleChange}
            rows="3"
            placeholder="Describe the job role"
            className="px-4 py-3 border-2 border-indigo-300 rounded-xl resize-none focus:outline-none focus:ring-4 focus:ring-indigo-300 transition duration-300"
            required
          ></textarea>
        </div>

        {/* Location & Salary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="mb-2 text-indigo-700 font-semibold">Location</label>
            <input
              type="text"
              name="location"
              value={jobData.location}
              onChange={handleChange}
              placeholder="Job location"
              className="px-4 py-3 border-2 border-indigo-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-300 transition duration-300"
              required
            />
          </div>
          <div className="flex flex-col">
            <label className="mb-2 text-indigo-700 font-semibold">Salary</label>
            <input
              type="text"
              name="salary"
              value={jobData.salary}
              onChange={handleChange}
              placeholder="e.g. $80,000"
              className="px-4 py-3 border-2 border-indigo-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-300 transition duration-300"
              required
            />
          </div>
        </div>

        {/* Job Type */}
        <div className="flex flex-col">
          <label className="mb-2 text-indigo-700 font-semibold">Job Type</label>
          <select
            name="type"
            value={jobData.type}
            onChange={handleChange}
            className="px-4 py-3 border-2 border-indigo-300 rounded-xl cursor-pointer focus:outline-none focus:ring-4 focus:ring-indigo-300 transition duration-300"
          >
            <option value="">Select Type</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Remote">Remote</option>
            <option value="Internship">Internship</option>
          </select>
        </div>

        {/* Requirements */}
        <div className="flex flex-col">
          <label className="mb-2 text-indigo-700 font-semibold">Requirements</label>
          <textarea
            name="requirements"
            value={jobData.requirements}
            onChange={handleChange}
            rows="2"
            placeholder="Separate with commas"
            className="px-4 py-3 border-2 border-indigo-300 rounded-xl resize-none focus:outline-none focus:ring-4 focus:ring-indigo-300 transition duration-300"
          ></textarea>
        </div>

        {/* Benefits */}
        <div className="flex flex-col">
          <label className="mb-2 text-indigo-700 font-semibold">Benefits</label>
          <textarea
            name="benefits"
            value={jobData.benefits}
            onChange={handleChange}
            rows="2"
            placeholder="Separate with commas"
            className="px-4 py-3 border-2 border-indigo-300 rounded-xl resize-none focus:outline-none focus:ring-4 focus:ring-indigo-300 transition duration-300"
          ></textarea>
        </div>

        {/* Job Level & Education */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="mb-2 text-indigo-700 font-semibold">Job Level</label>
            <input
              type="text"
              name="jobLevel"
              value={jobData.jobLevel}
              onChange={handleChange}
              placeholder="e.g. Senior, Mid-Level"
              className="px-4 py-3 border-2 border-indigo-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-300 transition duration-300"
            />
          </div>
          <div className="flex flex-col">
            <label className="mb-2 text-indigo-700 font-semibold">Education</label>
            <input
              type="text"
              name="education"
              value={jobData.education}
              onChange={handleChange}
              placeholder="e.g. Bachelor's Degree"
              className="px-4 py-3 border-2 border-indigo-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-300 transition duration-300"
            />
          </div>
        </div>

        {/* Experience */}
        <div className="flex flex-col">
          <label className="mb-2 text-indigo-700 font-semibold">Experience</label>
          <textarea
            name="experience"
            value={jobData.experience}
            onChange={handleChange}
            rows="3"
            placeholder="Describe experience..."
            className="px-4 py-3 border-2 border-indigo-300 rounded-xl resize-none focus:outline-none focus:ring-4 focus:ring-indigo-300 transition duration-300"
          ></textarea>
        </div>

        {/* Submit Button */}
        <div className="text-center mt-4">
          <button
            type="submit"
            className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-indigo-700 transition duration-300 transform hover:-translate-y-1"
          >
            Post Job
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostJob;
