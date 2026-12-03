import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";
import axios from "axios";

const Gardens = () => {
  const [gardens, setGardens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [priceRange, setPriceRange] = useState([
    50000,
    200000,
  ]);

  // ================================
  // FETCH GARDENS FROM MONGODB
  // ================================
  useEffect(() => {
    const fetchGardens = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          "http://localhost:5000/api/venues/type/garden"
        );

        console.log("Garden API Response:", response.data);

        if (response.data.success) {
          console.log(
            "MongoDB Gardens:",
            response.data.venues
          );

          setGardens(response.data.venues);
        } else {
          setError("Unable to load gardens.");
        }
      } catch (err) {
        console.error("Fetch gardens error:", err);

        setError(
          err.response?.data?.message ||
            "Failed to load gardens."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchGardens();
  }, []);

  // ================================
  // CONVERT PRICE TO NUMBER
  // ================================
  const getPriceNumber = (price) => {
    if (!price) return 0;

    // Handles:
    // ₹80,000
    // 80000
    // ₹ 80,000
    // 80,000
    // ₹80,000 per day

    const numericPrice = String(price).replace(
      /[^0-9]/g,
      ""
    );

    return Number(numericPrice) || 0;
  };

  // ================================
  // PRICE FILTER
  // ================================
  const filteredGardens = gardens.filter((garden) => {
    const price = getPriceNumber(garden.price);

    return (
      price >= priceRange[0] &&
      price <= priceRange[1]
    );
  });

  // ================================
  // CLEAR FILTERS
  // ================================
  const clearFilters = () => {
    setPriceRange([50000, 200000]);
  };

  // ================================
  // LOADING
  // ================================
  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#c2a58b] border-t-transparent rounded-full animate-spin mx-auto"></div>

          <p className="mt-4 text-gray-600 text-lg">
            Loading gardens...
          </p>
        </div>
      </div>
    );
  }

  // ================================
  // ERROR
  // ================================
  if (error) {
    return (
      <div className="bg-gray-50 min-h-screen pt-24 flex items-center justify-center px-6">
        <div className="bg-white rounded-2xl shadow-lg p-10 text-center max-w-lg w-full">
          <div className="text-5xl mb-4">
            ⚠️
          </div>

          <h2 className="text-2xl font-bold text-gray-800">
            Failed to Load Gardens
          </h2>

          <p className="text-red-500 mt-3">
            {error}
          </p>

          <p className="text-gray-500 mt-4">
            Please make sure your backend server is running.
          </p>

          <button
            onClick={() => window.location.reload()}
            className="mt-6 bg-[#c2a58b] text-white px-6 py-3 rounded-lg hover:bg-[#b39276] transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // ================================
  // MAIN UI
  // ================================
  return (
    <div className="bg-gray-50 min-h-screen pt-24">

      {/* ================================
          PAGE HEADER
      ================================= */}
      <section className="text-center py-10 px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">
          Explore Premium Gardens
        </h1>

        <p className="text-gray-600 text-lg">
          Find the perfect wedding venue for your
          special occasion.
        </p>
      </section>

      {/* ================================
          MAIN CONTENT
      ================================= */}
      <div className="max-w-7xl mx-auto px-6 pb-16">

        <div className="grid lg:grid-cols-4 gap-8">

          {/* ================================
              FILTER SIDEBAR
          ================================= */}
          <div>
            <div className="bg-white rounded-2xl shadow p-6 sticky top-24">

              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold">
                  Filters
                </h2>

                <button
                  onClick={clearFilters}
                  className="text-red-500 font-semibold hover:text-red-700"
                >
                  Clear All
                </button>
              </div>

              {/* PRICE */}
              <div>
                <h3 className="font-semibold text-xl mb-8">
                  Price
                </h3>

                <Slider
                  range
                  min={0}
                  max={500000}
                  step={5000}
                  value={priceRange}
                  onChange={setPriceRange}
                />

                <div className="flex justify-between gap-3 mt-6">

                  <span className="bg-gray-100 px-4 py-2 rounded-full font-bold text-sm">
                    ₹{priceRange[0].toLocaleString()}
                  </span>

                  <span className="bg-gray-100 px-4 py-2 rounded-full font-bold text-sm">
                    ₹{priceRange[1].toLocaleString()}
                  </span>

                </div>
              </div>
            </div>
          </div>

          {/* ================================
              GARDENS
          ================================= */}
          <div className="lg:col-span-3">

            {/* RESULT COUNT */}
            <div className="mb-6">
              <p className="text-gray-600">
                Showing{" "}
                <span className="font-bold text-gray-800">
                  {filteredGardens.length}
                </span>{" "}
                garden
                {filteredGardens.length !== 1
                  ? "s"
                  : ""}
              </p>
            </div>

            {/* NO GARDENS */}
            {filteredGardens.length === 0 ? (
              <div className="bg-white rounded-2xl shadow p-12 text-center">

                <div className="text-6xl mb-5">
                  🌿
                </div>

                <h2 className="text-3xl font-bold">
                  No Gardens Found
                </h2>

                <p className="text-gray-500 mt-3">
                  Try changing your price filter.
                </p>

                <button
                  onClick={clearFilters}
                  className="mt-6 bg-[#c2a58b] text-white px-6 py-3 rounded-lg hover:bg-[#b39276] transition"
                >
                  Clear Filters
                </button>

              </div>
            ) : (

              /* ================================
                 GARDEN CARDS
              ================================= */
              <div className="grid md:grid-cols-2 gap-8">

                {filteredGardens.map((garden) => (

                  <div
                    key={garden._id}
                    className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition duration-300"
                  >

                    {/* IMAGE */}
                    <div className="relative">

                      <img
                        src={garden.image}
                        alt={garden.name}
                        className="h-64 w-full object-cover"
                      />

                      {/* RATING */}
                      {garden.rating > 0 && (
                        <div className="absolute top-4 right-4 bg-white px-3 py-2 rounded-full shadow font-semibold">
                          ⭐ {garden.rating}
                        </div>
                      )}

                    </div>

                    {/* CONTENT */}
                    <div className="p-6">

                      {/* NAME */}
                      <h2 className="text-2xl font-bold mb-3">
                        {garden.name}
                      </h2>

                      {/* LOCATION */}
                      <p className="text-gray-600 mb-2">
                        📍 {garden.location}
                      </p>

                      {/* CAPACITY */}
                      <p className="text-gray-600 mb-2">
                        👥 {garden.capacity}
                      </p>

                      {/* ROOMS */}
                      {garden.rooms > 0 && (
                        <p className="text-gray-600 mb-2">
                          🛏️ {garden.rooms} Rooms
                        </p>
                      )}

                      {/* PARKING */}
                      {garden.parking && (
                        <p className="text-gray-600 mb-4">
                          🚗 {garden.parking}
                        </p>
                      )}

                      {/* PRICE */}
                      <p className="text-[#c2a58b] text-2xl font-bold mb-5">
                        {garden.price}
                      </p>

                      {/* DETAILS BUTTON */}
                      <Link
                        to={`/gardens/${garden._id}`}
                        className="block text-center bg-[#c2a58b] text-white py-3 rounded-lg hover:bg-[#b39276] transition font-semibold"
                      >
                        View Details
                      </Link>

                    </div>
                  </div>

                ))}

              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Gardens;