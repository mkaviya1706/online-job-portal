import React, { useState, useEffect, useContext } from "react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const Applicants = () => {
  const { axios } = useContext(AppContext);
  const [applicantsData, setApplicantsData] = useState([]);

  const fetchApplicants = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:4000/application/employer-job-applicants"
      );

      if (data.success) {
        setApplicantsData(data.applications);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  useEffect(() => {
    fetchApplicants();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      const { data } = await axios.put(
        `http://localhost:4000/application/update-status/${id}`,
        { status }
      );

      if (data.success) {
        fetchApplicants();
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Error updating status");
    }
  };

  return (
    <div className="min-h-screen py-16 px-4 bg-gradient-to-b from-purple-100 via-pink-50 to-indigo-50">
      <h1 className="text-3xl md:text-5xl font-extrabold text-center text-indigo-700 mb-12 drop-shadow-md">
        🎯 All Applicants
      </h1>

      {!applicantsData || applicantsData.length === 0 ? (
        <div className="text-center py-12 text-gray-400 text-lg">No Applicants Found</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {applicantsData.map((item, index) => (
            <div
              key={index}
              className="bg-white/70 backdrop-blur-md rounded-2xl shadow-2xl border border-indigo-200 p-6 flex flex-col gap-4 transition-transform hover:scale-105"
            >
              {/* Applicant Info */}
              <div>
                <h2 className="text-xl font-bold text-indigo-700">{item.applicant.name}</h2>
                <p className="text-gray-600">{item.applicant.email}</p>
                <p className="text-gray-600">{item.applicant.phone}</p>
              </div>

              {/* Job Info */}
              <div className="mt-2">
                <span className="text-sm font-semibold text-gray-800">Applied for:</span>{" "}
                <span className="text-indigo-600 font-medium">{item.job.title}</span>
              </div>

              {/* Application Date */}
              <div className="text-sm text-gray-500">
                Applied on:{" "}
                {new Date(item.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>

              {/* Resume Link */}
              <a
                href={`http://localhost:4000/uploads/${item.applicant.resume}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 font-semibold underline hover:text-blue-800"
              >
                View Resume
              </a>

              {/* Status Dropdown */}
              <select
                className="mt-2 text-sm font-semibold rounded-full px-3 py-1 bg-gray-100 text-gray-800 focus:outline-none"
                value={item.status || "pending"}
                onChange={(e) => handleStatusChange(item._id, e.target.value)}
              >
                <option value="pending">Pending</option>
                <option value="accepted">Accepted</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Applicants;
