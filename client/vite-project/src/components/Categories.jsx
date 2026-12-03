import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

/* ---------------- COUNTER ---------------- */
const Counter = ({ end, trigger }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;

    let start = 0;
    const duration = 1200;
    const step = 20;
    const increment = end / (duration / step);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        start = end;
        clearInterval(timer);
      }

      setCount(Math.floor(start));
    }, step);

    return () => clearInterval(timer);
  }, [trigger, end]);

  return (
    <h3 className="text-5xl font-bold text-[#c2a58b]">
      {count}+
    </h3>
  );
};

const Categories = () => {
  const [setRef, visible] = useScrollAnimation();
  const [setBannerRef, bannerVisible] = useScrollAnimation();
  const [setVideoRef, videoVisible] = useScrollAnimation();

  const categories = [
    {
      id: 1,
      name: "Gardens",
      img: "https://i.pinimg.com/control1/736x/01/32/a5/0132a538854511b45e73439a62364935.jpg",
      desc: "Beautiful outdoor venues for weddings and events.",
      route: "/gardens",
    },
    {
      id: 2,
      name: "Resorts",
      img: "https://i.pinimg.com/736x/58/75/5d/58755da31f50b84c455b6dfdada7abb4.jpg",
      desc: "Luxury destination venues with premium facilities.",
      route: "/resorts",
    },
    {
      id: 3,
      name: "Banquet Halls",
      img: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3",
      desc: "Elegant indoor spaces for grand celebrations.",
      route: "/banquets",
    },
    {
      id: 4,
      name: "Marriage Halls",
      img: "https://i.pinimg.com/1200x/cc/44/78/cc44782474373089dde7457438c63683.jpg",
      desc: "Traditional and modern wedding halls.",
      route: "/halls",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">

      {/* HERO */}
      <section className="pt-36 pb-16 text-center px-6">
        <h1 className="text-5xl font-bold mb-4">
          Explore Venues
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Browse premium gardens, resorts, banquet halls and marriage venues.
        </p>
      </section>

      {/* ---------------- CARDS (FIRST) ---------------- */}
      <section ref={setRef} className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={cat.route}
              className={`group bg-[#181818] rounded-3xl overflow-hidden border border-white/10 hover:border-[#c2a58b] transition-all duration-700 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <div className="h-56 overflow-hidden">
                <img
                  src={cat.img}
                  className="h-full w-full object-cover group-hover:scale-110 transition duration-700"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold group-hover:text-[#c2a58b]">
                  {cat.name}
                </h3>

                <p className="text-gray-400 text-sm mt-2">
                  {cat.desc}
                </p>

                <span className="inline-block mt-4 text-[#c2a58b] font-semibold">
                  Explore →
                </span>
              </div>
            </Link>
          ))}

        </div>
      </section>

      {/* ---------------- BANNER (AFTER CARDS) ---------------- */}
      <section
        ref={setBannerRef}
        className={`max-w-6xl mx-auto px-6 mb-20 transition-all duration-700 ${
          bannerVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <div className="relative rounded-3xl overflow-hidden h-[300px]">

          <img
            src="https://plus.unsplash.com/premium_photo-1664530452329-42682d3a73a7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dmVudWU0fGVufDB8fDB8fHww"
            className="absolute w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/60" />

          <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6 text-white">

            <h2 className="text-3xl md:text-5xl font-bold">
              Ready to book your perfect venue?
            </h2>

            <p className="text-gray-300 mt-4 max-w-2xl">
              Luxury venues for weddings, receptions & celebrations.
            </p>

            {/* <button className="mt-6 bg-[#c2a58b] px-6 py-3 rounded-xl font-semibold">
              Explore Now →
            </button> */}

          </div>
        </div>
      </section>

      {/* ---------------- VIDEO (AFTER BANNER) ---------------- */}
      {/* ---------------- VIDEO GALLERY (4 VIDEOS) ---------------- */}
<section
  ref={setVideoRef}
  className={`max-w-7xl mx-auto px-6 mb-24 transition-all duration-700 ${
    videoVisible
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-10"
  }`}
>
  <div className="text-center mb-12">
    <h2 className="text-4xl md:text-5xl font-bold text-white">
      Moments We Help You Celebrate
    </h2>

    <p className="text-gray-400 mt-4">
      Weddings, Birthdays, Receptions & Private Parties — All in One Place
    </p>
  </div>

  {/* GRID */}
  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

    {/* Wedding */}
    <div className="rounded-2xl overflow-hidden border border-white/10 group hover:scale-[1.03] transition duration-500">
      <video
        autoPlay
        muted
        loop
        className="h-64 w-full object-cover"
      >
        <source
          src="https://www.pexels.com/download/video/29766220/"
          type="video/mp4"
        />
      </video>

      <div className="p-4 bg-[#181818]">
        <h3 className="text-lg font-bold text-white group-hover:text-[#c2a58b]">
          Wedding Celebration
        </h3>
      </div>
    </div>

    {/* Birthday */}
    <div className="rounded-2xl overflow-hidden border border-white/10 group hover:scale-[1.03] transition duration-500">
      <video
        autoPlay
        muted
        loop
        className="h-64 w-full object-cover"
      >
        <source
          src="https://www.pexels.com/download/video/18039506/"
          type="video/mp4"
        />
      </video>

      <div className="p-4 bg-[#181818]">
        <h3 className="text-lg font-bold text-white group-hover:text-[#c2a58b]">
          Birthday Party
        </h3>
      </div>
    </div>

    {/* Reception */}
    <div className="rounded-2xl overflow-hidden border border-white/10 group hover:scale-[1.03] transition duration-500">
      <video
        autoPlay
        muted
        loop
        className="h-64 w-full object-cover"
      >
        <source
          src="https://www.pexels.com/download/video/34538434/"
          type="video/mp4"
        />
      </video>

      <div className="p-4 bg-[#181818]">
        <h3 className="text-lg font-bold text-white group-hover:text-[#c2a58b]">
          Reception Event
        </h3>
      </div>
    </div>

    {/* Party */}
    <div className="rounded-2xl overflow-hidden border border-white/10 group hover:scale-[1.03] transition duration-500">
      <video
        autoPlay
        muted
        loop
        className="h-64 w-full object-cover"
      >
        <source
          src="https://www.pexels.com/download/video/30077981/"
          type="video/mp4"
        />
      </video>

      <div className="p-4 bg-[#181818]">
        <h3 className="text-lg font-bold text-white group-hover:text-[#c2a58b]">
          Private Party
        </h3>
      </div>
    </div>

  </div>
</section>

      {/* ---------------- STATS ---------------- */}
      <section className="bg-[#181818] py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center">

          <div>
            <Counter end={500} trigger={visible} />
            <p className="text-gray-400 mt-2">Premium Venues</p>
          </div>

          <div>
            <Counter end={10000} trigger={visible} />
            <p className="text-gray-400 mt-2">Successful Bookings</p>
          </div>

          <div>
            <h3 className="text-5xl font-bold text-[#c2a58b]">
              24/7
            </h3>
            <p className="text-gray-400 mt-2">Customer Support</p>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Categories;