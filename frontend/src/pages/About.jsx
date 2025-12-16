import { assets } from "../assets/assets";

const features = [
  {
    icon: (
      <svg
        className="w-6 h-6 text-purple-600"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4M7 7h.01M7 12h.01M7 17h.01"
        />
      </svg>
    ),
    text: "Thousands of verified job listings",
  },
  {
    icon: (
      <svg
        className="w-6 h-6 text-purple-600"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    text: "Easy application process",
  },
  {
    icon: (
      <svg
        className="w-6 h-6 text-purple-600"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 20l9-5-9-5-9 5 9 5z"
        />
      </svg>
    ),
    text: "Personalized job recommendations",
  },
  {
    icon: (
      <svg
        className="w-6 h-6 text-purple-600"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 12v.01M12 12a5 5 0 100-10 5 5 0 000 10z"
        />
      </svg>
    ),
    text: "Secure and trustworthy platform",
  },
];

const About = () => {
  return (
    <div className="py-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left section with fade-in */}
        <div className="animate-fadeIn rounded-lg overflow-hidden shadow-xl border border-purple-200">
          <img
            src={assets.hero_img}
            alt="About Job Portal"
            className="w-full object-cover"
          />
        </div>

        {/* Right section */}
        <div className="space-y-6">
          <h2 className="text-4xl font-extrabold bg-gradient-to-r from-purple-700 to-pink-500 bg-clip-text text-transparent">
            About Our Job Portal
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            We connect talented individuals with top employers worldwide. Our
            mission is to simplify the job search process, making it faster,
            smarter, and more accessible for everyone. Whether you're a job
            seeker or a company looking to hire, our platform offers the
            perfect solution.
          </p>
          <p className="text-gray-600 text-base leading-relaxed">
            Explore thousands of job listings, apply seamlessly, and take your
            career to the next level with our modern and intuitive platform.
          </p>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="mt-16 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-10 shadow-lg border border-purple-300">
        <h3 className="text-3xl text-purple-800 font-semibold mb-8 text-center">
          Why Choose Us?
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {features.map(({ icon, text }, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-default"
            >
              <div className="p-2 bg-purple-100 rounded-full">{icon}</div>
              <p className="text-gray-700 font-medium">{text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Custom animation */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease forwards;
        }
      `}</style>
    </div>
  );
};

export default About;
