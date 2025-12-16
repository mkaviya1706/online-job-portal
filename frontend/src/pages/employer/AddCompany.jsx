import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const AddCompany = () => {
  const { navigate, axios } = useContext(AppContext);

  const [companyData, setCompanyData] = useState({
    name: "",
    about: "",
    logo: null,
  });

  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    setCompanyData({ ...companyData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setCompanyData({ ...companyData, logo: selectedFile });
    if (selectedFile) setPreview(URL.createObjectURL(selectedFile));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formPayload = new FormData();
      formPayload.append("name", companyData.name);
      formPayload.append("about", companyData.about);
      formPayload.append("logo", companyData.logo);

      const { data } = await axios.post("http://localhost:4000/company/add", formPayload, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (data.success) {
        toast.success(data.message);
        navigate("/employer");
      } else toast.error(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Server Error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-indigo-200 p-8 space-y-6"
      >
        {/* Heading */}
        <h2 className="text-3xl font-extrabold text-center
          bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent drop-shadow-md">
          🏢 Register a New Company
        </h2>

        {/* Logo Preview */}
        <div className="flex flex-col items-center">
          {preview ? (
            <img
              src={preview}
              alt="Company Logo"
              className="w-28 h-28 rounded-full border-4 border-indigo-500 shadow-lg transition-transform transform hover:scale-105"
            />
          ) : (
            <div className="w-28 h-28 rounded-full bg-indigo-200 flex items-center justify-center text-indigo-500 text-4xl font-bold shadow-inner mb-4">
              ?
            </div>
          )}

          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="mt-4 block w-full text-sm text-gray-500
              file:mr-4 file:py-2 file:px-4
              file:rounded-full file:border-0
              file:text-sm file:font-semibold
              file:bg-indigo-50 file:text-indigo-700
              hover:file:bg-indigo-100 cursor-pointer"
          />
        </div>

        {/* Company Name */}
        <div className="flex flex-col">
          <label className="mb-2 text-indigo-700 font-semibold">Company Name</label>
          <input
            type="text"
            name="name"
            value={companyData.name}
            onChange={handleChange}
            placeholder="Enter company name"
            className="px-4 py-3 border-2 border-indigo-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-300 transition duration-300"
            required
          />
        </div>

        {/* About Company */}
        <div className="flex flex-col">
          <label className="mb-2 text-indigo-700 font-semibold">About</label>
          <textarea
            name="about"
            value={companyData.about}
            onChange={handleChange}
            rows="4"
            placeholder="Describe the company"
            className="px-4 py-3 border-2 border-indigo-300 rounded-xl resize-none focus:outline-none focus:ring-4 focus:ring-indigo-300 transition duration-300"
            required
          ></textarea>
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <button
            type="submit"
            className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-indigo-700 transition duration-300 transform hover:-translate-y-1"
          >
            Add Company
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCompany;
