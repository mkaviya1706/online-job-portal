import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const AddCategory = () => {
  const { navigate, axios } = useContext(AppContext);
  const [categoryData, setCategoryData] = useState({ name: "", logo: null });
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    setCategoryData({ ...categoryData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCategoryData({ ...categoryData, logo: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", categoryData.name);
      formData.append("logo", categoryData.logo);

      const { data } = await axios.post(
        "http://localhost:4000/category/add",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (data.success) {
        toast.success(data.message);
        navigate("/admin");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-indigo-50 to-pink-50 p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 md:p-10 flex flex-col items-center transition-transform hover:scale-[1.02]"
      >
        <h2 className="text-3xl font-bold text-indigo-700 mb-6 drop-shadow-md">
          Add New Category
        </h2>

        {/* Logo Preview */}
        {preview && (
          <div className="mb-4 flex justify-center w-full">
            <img
              src={preview}
              alt="Preview"
              className="w-28 h-28 rounded-full border-4 border-indigo-300 shadow-lg object-cover transition-transform hover:scale-105"
            />
          </div>
        )}

        {/* File Input */}
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="mb-4 w-full text-sm text-gray-500
          file:mr-4 file:py-2 file:px-4
          file:rounded-full file:border-0
          file:text-sm file:font-semibold
          file:bg-gradient-to-r from-indigo-200 to-purple-200
          file:text-indigo-700 hover:file:scale-105 cursor-pointer"
        />

        {/* Category Name */}
        <input
          type="text"
          name="name"
          value={categoryData.name}
          onChange={handleChange}
          placeholder="Enter category name"
          className="w-full mb-6 border-2 border-indigo-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-4 focus:ring-indigo-200 transition duration-300 text-gray-700 font-medium"
          required
        />

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
        >
          Add Category
        </button>
      </form>
    </div>
  );
};

export default AddCategory;
