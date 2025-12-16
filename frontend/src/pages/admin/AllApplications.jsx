import { useEffect, useState } from "react";
import axios from "axios";

const AllApplications = () => {
  const [applicantsData, setApplicantsData] = useState([]);

  useEffect(() => {
    const fetchAllApplications = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:4000/application/all-applications",
          { withCredentials: true }
        );
        if (data.success) {
          setApplicantsData(data.applications);
        }
      } catch (error) {
        console.error("Error fetching applications:", error);
      }
    };
    fetchAllApplications();
  }, []);

  // Status badge style
  const statusColor = (status) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-yellow-100 text-yellow-800";
    }
  };

  return (
    <div className="py-16 px-4 max-w-7xl mx-auto bg-gradient-to-b from-purple-100/50 to-indigo-50 min-h-screen">
      <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-12 text-center">
        🎯 All Applicants
      </h1>

      {!applicantsData || applicantsData.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg italic">No Applicants Found</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {applicantsData.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition duration-300"
            >
              {/* Applicant Name */}
              <h2 className="text-xl font-bold text-gray-800">
                {item.applicant?.name}
              </h2>

              {/* Email + Phone */}
              <p className="text-gray-600">{item.applicant?.email}</p>
              <p className="text-gray-600">{item.applicant?.phone}</p>

              {/* Job Applied */}
              <p className="mt-4 font-semibold text-gray-700">
                Applied for:{" "}
                <span className="text-indigo-600">
                  {item.job?.title}
                </span>
              </p>

              {/* Applied Date */}
              <p className="text-gray-500 text-sm mt-1">
                Applied on:{" "}
                {new Date(item.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>

              {/* Resume Link */}
              <a
                href={`http://localhost:4000/uploads/${item.applicant?.resume}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 font-medium underline mt-3 inline-block"
              >
                View Resume
              </a>

              {/* Status */}
              <div className="mt-5">
                <span
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold ${statusColor(
                    item.status
                  )}`}
                >
                  {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllApplications;
