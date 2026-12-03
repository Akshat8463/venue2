import React, { useState, useEffect, useRef } from "react";

const venues = [
  {
    id: 1,
    title: "Royal Garden Hall",
    desc: "Elegant indoor venue with luxury decor.",
    price: "₹50K",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&auto=format&fit=crop",
    capacity: "500 Guests",
  },
  {
    id: 2,
    title: "Blossom Lawn",
    desc: "Open-air garden venue for grand weddings.",
    price: "₹35K",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&auto=format&fit=crop",
    capacity: "300 Guests",
  },
  {
    id: 3,
    title: "Elite Resort",
    desc: "Luxury destination wedding experience.",
    price: "₹75K",
    image:
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&auto=format&fit=crop",
    capacity: "400 Guests",
  },
  {
    id: 4,
    title: "Skyline Terrace",
    desc: "Modern rooftop venue with city views.",
    price: "₹25K",
    image:
      "https://thumbs.apts247.info/resize/?img=https://media.apts247.info/de/de87dce606ae40929872a9b77ad8340f/galleries/community/pool/1.jpg&w=710",
    capacity: "150 Guests",
  },
];

const Services = ({ onSelect }) => {
  const [selectedVenue, setSelectedVenue] = useState(null);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  const handleSelect = (venue) => {
    setSelectedVenue(venue);
    if (onSelect) onSelect(venue);
  };

  // 🔥 PROPER RE-TRIGGER EVERY SCROLL
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // reset first → then re-trigger
          setVisible(false);

          setTimeout(() => {
            setVisible(true);
          }, 100);
        }
      },
      {
        threshold: 0.3,
      }
    );

    const el = sectionRef.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-28 bg-gradient-to-b from-[#faf7f2] to-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADING */}
        <div
          className={`text-center mb-20 transition-all duration-700
          ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <span className="text-[#c2a58b] uppercase tracking-[4px] text-sm font-semibold">
            Luxury Venues
          </span>

          <h2 className="mt-4 text-5xl font-bold text-gray-900">
            Our Popular Venues
          </h2>

          <p className="mt-5 text-gray-500 text-lg max-w-2xl mx-auto">
            Explore premium marriage gardens, banquet halls and luxury resorts
            crafted for unforgettable celebrations.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {venues.map((venue, index) => (
            <div
              key={venue.id}
              onClick={() => handleSelect(venue)}
              className={`group bg-white rounded-3xl overflow-hidden border cursor-pointer
              transition-all duration-700 hover:-translate-y-3 hover:shadow-2xl
              ${
                selectedVenue?.id === venue.id
                  ? "border-[#c2a58b] shadow-xl"
                  : "border-gray-100"
              }
              ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 120}ms` }}
            >

              {/* IMAGE FIXED */}
              <div className="h-56 w-full overflow-hidden relative bg-gray-200">
                <img
                  src={venue.image}
                  alt={venue.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-black/20" />

                <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-xs font-semibold">
                  Popular
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-6">

                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900">
                    {venue.title}
                  </h3>

                  <span className="bg-[#f8f3ed] text-[#b39276] text-xs px-3 py-1 rounded-full">
                    {venue.capacity}
                  </span>
                </div>

                <p className="text-gray-500 text-sm mb-4">
                  {venue.desc}
                </p>

                <div className="flex items-center gap-1 mb-5">
                  ⭐⭐⭐⭐⭐
                  <span className="text-sm text-gray-400 ml-2">
                    (4.9)
                  </span>
                </div>

                <h4 className="text-2xl font-bold text-[#b39276]">
                  {venue.price}
                </h4>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;