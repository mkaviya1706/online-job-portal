import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const statusColors = {
  Pending: 'bg-yellow-100 text-yellow-800',
  Approved: 'bg-green-100 text-green-800',
  Rejected: 'bg-red-100 text-red-800',
};

const MyApplications = () => {
  const { axios, navigate } = useContext(AppContext);
  const [appliedJobs, setAppliedJobs] = useState([]);

  const fetchAppliedJobs = async () => {
    try {
      const { data } = await axios.get("http://localhost:4000/application/student-applications");

      if (data.success) {
        setAppliedJobs(data.applications);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch applied jobs");
    }
  };

  useEffect(() => {
    fetchAppliedJobs();
  }, []);

  return (
    <div className="py-16 px-6 max-w-7xl mx-auto bg-gradient-to-b from-purple-100 via-purple-50 to-white rounded-3xl shadow-xl">
      <h1 className="text-4xl font-extrabold text-purple-800 mb-12 text-center tracking-wide drop-shadow-md">
        My Applied Jobs
      </h1>

      {!appliedJobs || appliedJobs.length === 0 ? (
        <div className="text-center py-24 text-purple-400 space-y-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="mx-auto h-20 w-20 opacity-50"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 10h3m4 0h10M9 21v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4h6zm7-6h.01M7 10V6a2 2 0 012-2h6a2 2 0 012 2v4"
            />
          </svg>
          <p className="text-lg font-semibold">No Jobs Applied</p>
          <p>Your job applications will appear here once you start applying.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-lg border border-purple-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-purple-200">
              <thead className="bg-purple-50">
                <tr>
                  {[
                    'Job Details',
                    'Company',
                    'Type',
                    'Location',
                    'Salary',
                    'Status',
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-8 py-4 text-left text-sm font-semibold text-purple-600 uppercase tracking-wider"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="bg-white divide-y divide-purple-100">
                {appliedJobs.map((job, index) => (
                  <tr
                    key={job._id || index}
                    className="hover:bg-purple-50 cursor-pointer transition-colors duration-300 ease-in-out"
                    onClick={() => navigate(`/job-details/${job._id}`)}
                    title={`View details of ${job.job.title}`}
                  >
                    <td className="px-8 py-4 whitespace-nowrap max-w-xs">
                      <div className="font-semibold text-purple-900 text-lg truncate" title={job.job.title}>
                        {job.job.title}
                      </div>
                      <div className="text-sm text-purple-500 mt-1 truncate" title={job.job.description}>
                        {job.job.description
                          ? job.job.description.length > 60
                            ? job.job.description.slice(0, 60) + '...'
                            : job.job.description
                          : 'No description'}
                      </div>
                    </td>

                    <td className="px-8 py-4 whitespace-nowrap font-medium text-purple-800">
                      {job.employer.name}
                    </td>

                    <td className="px-8 py-4 whitespace-nowrap text-sm text-purple-700">
                      <span className="inline-block px-3 py-1 rounded-full bg-purple-200 font-semibold">
                        {job.job.type}
                      </span>
                    </td>

                    <td className="px-8 py-4 whitespace-nowrap text-purple-700">
                      {job.job.location}
                    </td>

                    <td className="px-8 py-4 whitespace-nowrap font-semibold text-purple-900">
                      {job.job.salary ? job.job.salary : 'Not specified'}
                    </td>

                    <td className="px-8 py-4 whitespace-nowrap">
                      <span
                        className={`inline-block px-3 py-1 text-sm font-semibold rounded-full ${
                          statusColors[job.status] || 'bg-gray-200 text-gray-700'
                        }`}
                      >
                        {job.status || 'Pending'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyApplications;
