import React from "react";
import { howWorks } from "../assets/assets";

const HowWorks = () => {
  return (
    <div className="py-16 bg-[#F1F2F4]">
      {/* Section Title */}
      <h1 className="text-2xl md:text-5xl font-bold text-gray-800 text-center relative inline-block">
        How JobPilot works
        <span className="absolute left-1/2 -bottom-2 transform -translate-x-1/2 w-1/3 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></span>
      </h1>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-16 px-6">
        {howWorks.map((item, index) => (
          <div
            key={index}
            className="relative flex flex-col items-center justify-center gap-4 bg-white rounded-2xl shadow-md p-8 transition-transform duration-500 hover:scale-105 hover:shadow-2xl hover:rotate-1"
          >
            {/* Step Number */}
            <span className="absolute -top-4 left-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white w-10 h-10 flex items-center justify-center rounded-full font-bold shadow-md">
              {index + 1}
            </span>

            {/* Icon */}
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-6 rounded-full shadow-inner">
              <img src={item.icon} alt="" className="w-12 h-12" />
            </div>

            {/* Title + Desc */}
            <div className="text-center text-gray-800">
              <h4 className="text-lg font-semibold">{item.title}</h4>
              <p className="text-sm text-gray-600 mt-2">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HowWorks;
