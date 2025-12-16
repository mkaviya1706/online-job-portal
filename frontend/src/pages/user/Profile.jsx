import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, axios, setUser } = useContext(AppContext);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    education: '',
    experience: '',
    skills: '',
    about: '',
    profileImage: null,
    resume: null,
  });

  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        location: user.location || '',
        education: user.education || '',
        experience: user.experience || '',
        skills: user.skills || '',
        about: user.about || '',
        profileImage: user.image || null,
        resume: user.resume || null,
      });
      if (user.image) {
        setPreview(`http://localhost:4000/uploads/${user.image}`);
      }
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files && files[0]) {
      setFormData((prev) => ({
        ...prev,
        [name]: files[0],
      }));

      if (name === 'profileImage') {
        const reader = new FileReader();
        reader.onloadend = () => setPreview(reader.result);
        reader.readAsDataURL(files[0]);
      }
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user || !user._id) {
      toast.error('User not logged in');
      return;
    }

    try {
      const formPayload = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        formPayload.append(key, value);
      });

      const response = await axios.put(
        `http://localhost:4000/user/update-profile/${user._id}`,
        formPayload,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      const { data } = response;

      if (data.success) {
        setUser(data.user);
        toast.success(data.message);
      } else {
        toast.error('Update failed');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Server error');
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-8 bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-3xl shadow-2xl border border-indigo-200">
      <h2 className="text-4xl font-extrabold mb-8 text-center text-indigo-700 tracking-wide drop-shadow-md">
        My Profile
      </h2>
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Profile Image Preview */}
        <div className="flex flex-col items-center">
          {preview ? (
            <img
              src={preview}
              alt="Preview"
              className="w-32 h-32 object-cover rounded-full shadow-lg border-4 border-indigo-500 transition-transform transform hover:scale-105"
            />
          ) : formData.profileImage && typeof formData.profileImage === 'string' ? (
            <img
              src={`http://localhost:4000/uploads/${formData.profileImage}`}
              alt="Uploaded"
              className="w-32 h-32 object-cover rounded-full shadow-lg border-4 border-indigo-500"
            />
          ) : (
            <div className="w-32 h-32 rounded-full bg-indigo-200 flex items-center justify-center text-indigo-500 text-6xl font-bold shadow-inner">
              ?
            </div>
          )}

          <label
            htmlFor="profileImage"
            className="mt-4 cursor-pointer inline-block bg-indigo-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-indigo-700 transition"
          >
            Change Profile Image
          </label>
          <input
            type="file"
            name="profileImage"
            id="profileImage"
            onChange={handleChange}
            className="hidden"
            accept="image/*"
          />
        </div>

        {/* Form Inputs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { name: 'name', label: 'Full Name', type: 'text' },
            { name: 'email', label: 'Email', type: 'email' },
            { name: 'phone', label: 'Phone Number', type: 'tel' },
            { name: 'location', label: 'Location', type: 'text' },
            { name: 'education', label: 'Education', type: 'text' },
            { name: 'skills', label: 'Skills', type: 'text', placeholder: 'Node.js, MongoDB' },
          ].map(({ name, label, type, placeholder }) => (
            <div key={name} className="flex flex-col">
              <label
                htmlFor={name}
                className="mb-2 text-indigo-700 font-semibold tracking-wide"
              >
                {label}
              </label>
              <input
                id={name}
                type={type}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                placeholder={placeholder}
                className="px-4 py-3 border-2 border-indigo-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-300 transition duration-300"
                required={name === 'name' || name === 'email'}
              />
            </div>
          ))}

          {/* Experience */}
          <div className="md:col-span-2 flex flex-col">
            <label
              htmlFor="experience"
              className="mb-2 text-indigo-700 font-semibold tracking-wide"
            >
              Experience
            </label>
            <textarea
              id="experience"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              rows="3"
              className="px-4 py-3 border-2 border-indigo-300 rounded-xl resize-none focus:outline-none focus:ring-4 focus:ring-indigo-300 transition duration-300"
              placeholder="Describe your experience here..."
            ></textarea>
          </div>

          {/* About */}
          <div className="md:col-span-2 flex flex-col">
            <label
              htmlFor="about"
              className="mb-2 text-indigo-700 font-semibold tracking-wide"
            >
              About Me
            </label>
            <textarea
              id="about"
              name="about"
              value={formData.about}
              onChange={handleChange}
              rows="5"
              className="px-4 py-3 border-2 border-indigo-300 rounded-xl resize-none focus:outline-none focus:ring-4 focus:ring-indigo-300 transition duration-300"
              placeholder="Tell us something about yourself..."
            ></textarea>
          </div>

          {/* Resume Upload */}
          <div className="md:col-span-2 flex flex-col">
            <label
              htmlFor="resume"
              className="mb-2 text-indigo-700 font-semibold tracking-wide"
            >
              Resume (PDF/DOC)
            </label>
            <input
              type="file"
              name="resume"
              id="resume"
              onChange={handleChange}
              className="border-2 border-indigo-300 rounded-xl px-4 py-2 cursor-pointer hover:border-indigo-500 transition duration-300"
              accept=".pdf,.doc,.docx"
            />
            {formData.resume && typeof formData.resume === 'string' && (
              <a
                href={`http://localhost:4000/uploads/${formData.resume}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-indigo-600 font-semibold underline hover:text-indigo-900"
              >
                View Resume
              </a>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <div className="text-center mt-6">
          <button
            type="submit"
            className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold tracking-wide shadow-lg hover:bg-indigo-700 transition duration-300 transform hover:-translate-y-1"
          >
            Update Profile
          </button>
        </div>
      </form>
    </div>
  );
};

export default Profile;
