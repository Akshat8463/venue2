import React, { useEffect, useRef, useState } from "react";
import {
  FaUsers,
  FaBuilding,
  FaCalendarCheck,
  FaStar,
} from "react-icons/fa";
import { motion, useInView } from "framer-motion";

/* =========================
   COUNTER COMPONENT (ON VIEW)
========================= */
const Counter = ({ end, startTrigger, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startTrigger) return;

    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        start = end;
        clearInterval(timer);
      }

      setCount(Math.floor(start));
    }, 16);

    return () => clearInterval(timer);
  }, [startTrigger, end]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

/* =========================
   ABOUT PAGE
========================= */
const About = () => {
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-100px" });

  return (
    <div className="bg-white min-h-screen pt-20">

      {/* HERO */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">

        <motion.img
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2 }}
          src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1600"
          alt="hero"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white px-6"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            About YVENUE
          </h1>

          <p className="max-w-3xl mx-auto text-lg md:text-xl">
            Simplifying venue discovery and booking for weddings,
            receptions, corporate events, and celebrations.
          </p>
        </motion.div>
      </section>

      {/* STORY */}
      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-8">
              Our Story
            </h2>

            <p className="text-gray-600 leading-8 mb-6">
              YVENUE is built to simplify venue booking experience for weddings,
              receptions, birthdays, and corporate events.
            </p>

            <p className="text-gray-600 leading-8">
              We connect premium gardens, resorts, banquet halls, and marriage halls
              into one seamless platform.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200"
              alt="story"
              className="rounded-3xl shadow-xl"
            />
          </motion.div>

        </div>
      </section>

      {/* STATS (SCROLL TRIGGERED COUNTERS) */}
      <section ref={statsRef} className="bg-[#f8f5f2] py-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 rounded-3xl text-center shadow"
            >
              <FaBuilding className="mx-auto text-[#c2a58b]" size={40} />
              <h3 className="text-4xl font-bold mt-4 text-[#c2a58b]">
                <Counter end={500} suffix="+" startTrigger={statsInView} />
              </h3>
              <p className="text-gray-500 mt-2">Listed Venues</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white p-8 rounded-3xl text-center shadow"
            >
              <FaUsers className="mx-auto text-[#c2a58b]" size={40} />
              <h3 className="text-4xl font-bold mt-4 text-[#c2a58b]">
                <Counter end={10000} suffix="+" startTrigger={statsInView} />
              </h3>
              <p className="text-gray-500 mt-2">Happy Customers</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-8 rounded-3xl text-center shadow"
            >
              <FaCalendarCheck className="mx-auto text-[#c2a58b]" size={40} />
              <h3 className="text-4xl font-bold mt-4 text-[#c2a58b]">
                <Counter end={2500} suffix="+" startTrigger={statsInView} />
              </h3>
              <p className="text-gray-500 mt-2">Successful Events</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white p-8 rounded-3xl text-center shadow"
            >
              <FaStar className="mx-auto text-[#c2a58b]" size={40} />
              <h3 className="text-4xl font-bold mt-4 text-[#c2a58b]">
                4.9
              </h3>
              <p className="text-gray-500 mt-2">Average Rating</p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="max-w-7xl mx-auto px-6 py-24">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-16"
        >
          Why Choose YVENUE?
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {[
            "Premium Venues",
            "Easy Booking",
            "Trusted Partners",
            "Transparent Pricing",
            "Customer Support",
            "Multiple Categories",
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="border rounded-3xl p-8 hover:shadow-xl transition"
            >
              <h3 className="text-2xl font-bold mb-4">{item}</h3>
              <p className="text-gray-600">
                Smooth and trusted venue booking experience.
              </p>
            </motion.div>
          ))}

        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#c2a58b] py-24 text-center text-white">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold mb-6">
            Ready To Find Your Perfect Venue?
          </h2>

          <p className="max-w-2xl mx-auto mb-8 text-lg">
            Explore premium venues and make your events unforgettable.
          </p>

          <button className="bg-white text-[#c2a58b] px-10 py-4 rounded-xl font-semibold hover:scale-105 transition">
            Explore Venues
          </button>
        </motion.div>

      </section>

    </div>
  );
};

export default About;