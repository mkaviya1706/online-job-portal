import React, { useState, useEffect } from "react";

const testimonials = [
  {
    id: 1,
    name: "Donald Jackman",
    role: "Content Creator",
    img: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=100",
    review:
      "I've been using imagify for nearly two years, and it has been incredibly user-friendly, making my work much easier.",
  },
  {
    id: 2,
    name: "Sophia Brown",
    role: "UI/UX Designer",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "The platform helped me find amazing design resources. Absolutely love the simplicity and effectiveness!",
  },
  {
    id: 3,
    name: "Michael Carter",
    role: "Software Engineer",
    img: "https://randomuser.me/api/portraits/men/46.jpg",
    review:
      "Imagify has been a game-changer in my workflow. The speed and efficiency are unmatched.",
  },
];

const TestimonialSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);

  // Auto slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setFade(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      setFade(true);
    }, 300);
  };

  const prevSlide = () => {
    setFade(false);
    setTimeout(() => {
      setCurrentIndex((prev) =>
        prev === 0 ? testimonials.length - 1 : prev - 1
      );
      setFade(true);
    }, 300);
  };

  return (
    <div className="py-16 bg-gradient-to-br from-red-50 via-white to-pink-50">
      <h1 className="text-3xl md:text-5xl font-extrabold text-center mb-12">
        <span className="bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
          ❤️ What Our Users Say
        </span>
      </h1>

      <div className="relative flex items-center justify-center">
        {/* Slide Container */}
        <div
          className={`w-96 transform transition-all duration-700 ${
            fade ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5"
          }`}
        >
          <div className="group text-sm border border-gray-200 rounded-2xl bg-white shadow-lg overflow-hidden transition-transform duration-500 hover:scale-105 hover:shadow-2xl">
            <div className="flex items-center gap-4 px-5 py-4 bg-gradient-to-r from-red-500/10 to-pink-500/10">
              {/* Profile with Glow */}
              <div className="relative">
                <div className="absolute inset-0 rounded-full animate-pulse bg-gradient-to-r from-pink-400 to-red-400 opacity-30 blur-md"></div>
                <img
                  className="relative h-12 w-12 rounded-full ring-2 ring-red-400 group-hover:ring-pink-500 transition-all"
                  src={testimonials[currentIndex].img}
                  alt={testimonials[currentIndex].name}
                />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-gray-800">
                  {testimonials[currentIndex].name}
                </h1>
                <p className="text-gray-600 text-sm">
                  {testimonials[currentIndex].role}
                </p>
              </div>
            </div>
            <div className="p-5">
              {/* Stars */}
              <div className="flex gap-0.5">
                {Array(5)
                  .fill("")
                  .map((_, i) => (
                    <svg
                      key={i}
                      width="22"
                      height="20"
                      viewBox="0 0 22 20"
                      className="text-red-400"
                    >
                      <path
                        d="M10.525.464a.5.5 0 0 1 .95 0l2.107 6.482a.5.5 0 0 0 .475.346h6.817a.5.5 0 0 1 .294.904l-5.515 4.007a.5.5 0 0 0-.181.559l2.106 6.483a.5.5 0 0 1-.77.559l-5.514-4.007a.5.5 0 0 0-.588 0l-5.514 4.007a.5.5 0 0 1-.77-.56l2.106-6.482a.5.5 0 0 0-.181-.56L.832 8.197a.5.5 0 0 1 .294-.904h6.817a.5.5 0 0 0 .475-.346z"
                        fill="url(#grad)"
                      />
                      <defs>
                        <linearGradient id="grad" x1="0" x2="1" y1="0" y2="1">
                          <stop offset="0%" stopColor="#FF512F" />
                          <stop offset="100%" stopColor="#DD2476" />
                        </linearGradient>
                      </defs>
                    </svg>
                  ))}
              </div>

              {/* Review with fade-in */}
              <p
                key={testimonials[currentIndex].id}
                className="text-gray-600 mt-5 italic relative before:content-['❝'] before:text-2xl before:text-red-400 before:mr-1 animate-fadeIn"
              >
                {testimonials[currentIndex].review}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-5 bg-red-500 text-white px-3 py-2 rounded-full hover:bg-pink-500 shadow-md"
        >
          ‹
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-5 bg-red-500 text-white px-3 py-2 rounded-full hover:bg-pink-500 shadow-md"
        >
          ›
        </button>
      </div>

      {/* Dots */}
      <div className="flex justify-center mt-6 gap-2">
        {testimonials.map((_, i) => (
          <div
            key={i}
            className={`h-3 w-3 rounded-full cursor-pointer transition-all ${
              i === currentIndex ? "bg-red-500 scale-110" : "bg-gray-300"
            }`}
            onClick={() => setCurrentIndex(i)}
          />
        ))}
      </div>
    </div>
  );
};

export default TestimonialSlider;
