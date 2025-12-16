import { assets, heroData } from "../assets/assets";
import React from "react";

const Hero = () => {
  return (
    <div className="py-16 bg-gradient-to-b from-[#F1F2F4] to-white">
      {/* main flex container */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 max-w-7xl mx-auto px-4">
        {/* left content */}
        <div className="max-w-[480px] w-full flex flex-col gap-6 animate-fadeIn">
          <h1 className="text-3xl md:text-5xl font-extrabold bg-gradient-to-r from-purple-700 to-pink-500 text-transparent bg-clip-text leading-tight">
            Find a job that suits your interest & skills.
          </h1>
          <p className="text-base text-gray-700 leading-relaxed">
            Find your dream job or hire top talent effortlessly with our modern job portal platform.
          </p>
          <button className="w-max px-6 py-2 rounded-full bg-purple-600 text-white hover:bg-purple-700 transition">
            Get Started
          </button>
        </div>

        {/* right image */}
        <div className="flex justify-center w-full max-w-md animate-slideIn">
          <img
            src={assets.hero_img}
            alt="Hero"
            className="w-full h-auto rounded-2xl shadow-xl border border-purple-100"
          />
        </div>
      </div>

      {/* stats cards */}
      <div className="flex flex-wrap items-center justify-center gap-6 mt-16 px-4">
        {heroData.map((item) => (
          <div
            key={item._id}
            className="bg-white hover:shadow-2xl shadow-md transition-all duration-300 rounded-xl w-[270px] h-[112px] flex items-center gap-5 justify-center p-5 border border-gray-100 hover:scale-105"
          >
            <img src={item.icon} alt={item.title} className="w-12 h-12" />
            <div className="flex flex-col gap-1 text-left">
              <p className="text-2xl font-bold text-gray-900">{item.count}</p>
              <p className="text-gray-600 font-medium">{item.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(40px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .animate-fadeIn {
          animation: fadeIn 1s ease-in-out forwards;
        }
        .animate-slideIn {
          animation: slideIn 1s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Hero;
