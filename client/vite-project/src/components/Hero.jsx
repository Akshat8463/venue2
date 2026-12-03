import React, { useEffect, useState } from "react";

const heroImages = [
  "https://images.unsplash.com/photo-1568530873454-e4103a0b3c71?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YmFucXVldHMlMjBoYWxsc3xlbnwwfHwwfHx8MA%3D%3D",
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1920",
  "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=1920",
  "hhttps://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmVzb3J0fGVufDB8fDB8fHww",
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === heroImages.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const scrollToCategories = () => {
    const section = document.getElementById("categories");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative h-screen overflow-hidden">

      {/* Background Images */}
      {heroImages.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            current === index ? "opacity-100" : "opacity-0"
          }`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}

      <div className="absolute inset-0 bg-black/60" />

    {/* CONTENT */}
<div className="relative z-10 h-full flex items-center">
  <div className="max-w-7xl mx-auto px-6 w-full text-white">

    {/* TAGLINE */}
    <p className="uppercase tracking-[5px] text-[#d4b08c] mb-6 font-semibold
      opacity-0 animate-fadeInUp delay-100">
      Premium Event & Garden Booking Platform
    </p>

    {/* HEADING */}
    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8
      opacity-0 animate-fadeInUp delay-300">
      Book Stunning Venues
      <br />
      For Your Special Moments
    </h1>

    {/* DESCRIPTION */}
    <p className="text-lg md:text-xl text-gray-200 mb-12 max-w-2xl
      opacity-0 animate-fadeInUp delay-500 leading-relaxed">
      Discover and book gardens, banquet halls, resorts and wedding venues
      at your own pace with a seamless experience designed for elegance.
    </p>

    {/* BUTTONS */}
    <div className="flex flex-wrap gap-5
      opacity-0 animate-fadeInUp delay-700">

      <button className="bg-[#c2a58b] px-8 py-4 rounded-xl font-semibold
        transition-all duration-300 hover:scale-105 hover:shadow-lg">
        Welcome 
      </button>

      <button
        onClick={scrollToCategories}
        className="border border-white px-8 py-4 rounded-xl font-semibold
        transition-all duration-300 hover:bg-white hover:text-black hover:scale-105">
        Book Venue →
      </button>

    </div>

  </div>
</div>
    </section>
  );
};

export default Hero;