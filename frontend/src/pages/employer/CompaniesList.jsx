import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const CompaniesList = () => {
  const { navigate, axios } = useContext(AppContext);
  const [companyData, setCompanyData] = useState([]);

  const fetchCompanies = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:4000/company/get-employer-companies"
      );
      if (data.success) {
        setCompanyData(data.companies);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Error fetching companies");
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const handleDelete = async (id) => {
    try {
      const { data } = await axios.delete(
        `http://localhost:4000/company/delete/${id}`
      );
      if (data.success) {
        setCompanyData(companyData.filter((c) => c._id !== id));
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="min-h-screen py-16 px-4 bg-gradient-to-b from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-extrabold text-indigo-700 drop-shadow-md">
            🏢 Companies
          </h2>
          <button
            onClick={() => navigate("/employer/add-company")}
            className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-full shadow-lg hover:from-purple-500 hover:to-indigo-500 transition-transform hover:scale-105"
          >
            Add Company
          </button>
        </div>

        {companyData.length === 0 ? (
          <div className="text-center py-12 text-gray-400 text-lg">
            No Companies Found
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {companyData.map((company) => (
              <div
                key={company._id}
                className="bg-white/70 backdrop-blur-md rounded-2xl shadow-2xl border border-indigo-200 p-6 flex flex-col items-center transition-transform hover:scale-105"
              >
                <div className="w-24 h-24 flex items-center justify-center border rounded-full overflow-hidden mb-4 bg-white shadow-md">
                  <img
                    src={`http://localhost:4000/uploads/${company.logo}`}
                    alt="Company Logo"
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-indigo-700 mb-2">
                  {company.name}
                </h3>
                <p className="text-gray-600 text-center mb-4">{company.about}</p>
                <button
                  onClick={() => handleDelete(company._id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-full shadow-lg transition-transform hover:scale-105"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CompaniesList;
