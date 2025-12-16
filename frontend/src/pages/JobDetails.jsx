import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import toast from "react-hot-toast";

const JobDetails = () => {
  const { jobsData, isJobApplied, setIsJobApplied, saveJob, axios } =
    useContext(AppContext);
  const { id } = useParams();

  // Debugging logs
  console.log("URL ID:", id);
  console.log("JobsData:", jobsData);

  const job = jobsData?.find((job) => job._id === id);
  console.log("Job Found:", job);

  const handleApplyJob = async (jobId) => {
    if (!jobId) {
      toast.error("Invalid Job ID");
      return;
    }

    console.log("Applying for job ID:", jobId); // 🔥 Debug
    try {
      const { data } = await axios.post(
        "http://localhost:4000/application/apply",
        { jobId }
      );

      console.log("Backend response:", data); // 🔥 Debug

      if (data.success) {
        setIsJobApplied(true);
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  // ✅ Proper conditional rendering

  // Jobs not loaded yet
  if (!jobsData || jobsData.length === 0) {
    return <p className="text-center py-10">Loading jobs...</p>;
  }

  // Job not found after loading
  if (!job) {
    return <p className="text-center py-10">Job not found</p>;
  }

  // ✅ Map company logos
  const companyLogos = {
    Facebook: assets.facebook_icon,
    Google: assets.google_icon,
  };

  const companyLogo =
    companyLogos[job?.company?.name] ||
    `http://localhost:4000/uploads/${job.company?.logo}`;

  return (
    <div className="py-16">
      <h1 className="text-2xl md:text-5xl text-gray-800 font-semibold">
        Job Details
      </h1>

      <div className="w-full flex flex-col md:flex-row items-center justify-center mt-10 gap-10">
        {/* left section */}
        <div className="flex flex-col">
          <div className="flex items-center gap-5">
            <img
              src={companyLogo}
              alt="Company Logo"
              className="w-[86px] h-[86px] object-cover rounded"
              onError={(e) => {
                e.currentTarget.src = assets.default_logo; // ✅ fallback local logo
              }}
            />
            <div>
              <h2 className="text-lg md:text-2xl font-semibold">{job.title}</h2>
              <p className="text-xs sm:text-base">
                at {job.company?.name}{" "}
                <span className="bg-green-200/40 p-1 rounded ml-2">
                  {job.type}
                </span>{" "}
              </p>
            </div>
          </div>

          {/* job description */}
          <div className="my-5 flex flex-col gap-4">
            <h4 className="text-lg font-semibold text-gray-800">
              Job Description
            </h4>
            <p>{job.description}</p>
          </div>

          {/* job requirements */}
          <div className="my-1 flex flex-col gap-4">
            <h4 className="text-lg font-semibold text-gray-800">
              Job Requirements
            </h4>
            <ul className="list-disc pl-5">
              {job.requirements?.map((item, index) => (
                <li key={index} className="text-gray-700">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* job benefits */}
          <div>
            <h4 className="text-lg font-semibold text-gray-800">
              Job Benefits
            </h4>
            <ul className="list-disc pl-5">
              {job.benefits?.map((item, index) => (
                <li key={index} className="text-gray-700">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* right section */}
        <div className="flex flex-col">
          <div className="flex gap-4">
            <div onClick={() => saveJob(job)}>
              <img
                src={assets.save_later_icon}
                alt="Save Job"
                className="cursor-pointer"
              />
            </div>
            <button
              onClick={() => job && handleApplyJob(job._id)}
              disabled={!job || isJobApplied}
              className={`cursor-pointer px-10 py-1 ${
                isJobApplied ? "bg-gray-400" : "bg-primary"
              } transition text-white rounded-full`}
            >
              {isJobApplied ? "Applied" : "Apply Now"}
            </button>
          </div>

          {/* job salary */}
          <div className="my-5 flex flex-wrap gap-3 border border-gray-300 p-4">
            <p className="text-base text-gray-800 font-medium">
              Salary : ${job.salary}
            </p>
            <div className="flex items-center gap-4">
              <p className="text-base text-gray-800 font-medium">
                Job Location:
              </p>
              <p>{job.location}</p>
            </div>
          </div>

          {/* job overview */}
          <div className="my-1 flex flex-col gap-3 border border-gray-300 p-4">
            <p className="text-xl text-gray-800 font-bold">Job Overview</p>
            <div className="flex flex-wrap items-center gap-2">
              <p>
                posted date :
                {new Date(job.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
              <p>job level : {job.jobLevel}</p>
              <p>Education : {job.education}</p>
              <p>Experience: {job.experience}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
