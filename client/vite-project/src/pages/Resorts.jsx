
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";
import axios from "axios";

const Resorts = () => {
  const [resorts, setResorts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [priceRange, setPriceRange] = useState([
    100000,
    300000,
  ]);

  // FETCH RESORTS FROM MONGODB
  useEffect(() => {
    const fetchResorts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          "http://localhost:5000/api/venues/type/resort"
        );

        console.log("Resort API Response:", response.data);

        if (response.data.success) {
          setResorts(response.data.venues || []);
        } else {
          setError("Unable to load resorts.");
        }
      } catch (err) {
        console.error("Fetch resorts error:", err);

        setError(
          err.response?.data?.message ||
            "Failed to load resorts."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchResorts();
  }, []);

  // CONVERT PRICE TO NUMBER
  const getPriceNumber = (price) => {
    if (!price) return 0;

    return (
      Number(String(price).replace(/[^0-9]/g, "")) || 0
    );
  };

  // FILTER RESORTS
  const filteredResorts = resorts.filter((resort) => {
    const price = getPriceNumber(resort.price);

    return (
      price >= priceRange[0] &&
      price <= priceRange[1]
    );
  });

  // LOADING
  if (loading) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <p className="text-xl text-gray-600">
          Loading resorts...
        </p>
      </div>
    );
  }

  // ERROR
  if (error) {
    return (
      <div className="min-h-screen pt-32 text-center px-6">
        <h2 className="text-3xl font-bold">
          Failed to Load Resorts
        </h2>

        <p className="text-red-500 mt-4">
          {error}
        </p>

        <button
          onClick={() => window.location.reload()}
          className="mt-6 bg-[#c2a58b] text-white px-6 py-3 rounded-lg"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pt-24">
      <section className="text-center py-12">
        <h1 className="text-5xl font-bold mb-4">
          Premium Wedding Resorts
        </h1>

        <p className="text-gray-600">
          Discover luxury resorts for destination weddings.
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-8">

          {/* SIDEBAR */}
          <div>
            <div className="bg-white p-6 rounded-2xl shadow sticky top-24">
              <h2 className="text-3xl font-bold mb-8">
                Filters
              </h2>

              <h3 className="font-semibold mb-8">
                Price
              </h3>

              <Slider
                range
                min={0}
                max={500000}
                step={10000}
                value={priceRange}
                onChange={setPriceRange}
              />

              <div className="flex justify-between mt-6">
                <span>
                  ₹{priceRange[0].toLocaleString()}
                </span>

                <span>
                  ₹{priceRange[1].toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* RESORT CARDS */}
          <div className="lg:col-span-3">

            <p className="text-gray-600 mb-6">
              Showing{" "}
              <b>{filteredResorts.length}</b> resorts
            </p>

            {filteredResorts.length === 0 ? (
              <div className="bg-white rounded-xl p-10 text-center">
                <h2 className="text-3xl font-bold">
                  No Resorts Found
                </h2>

                <p className="text-gray-500 mt-3">
                  No resorts are available in this price range.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-8">

                {filteredResorts.map((resort) => (
                  <div
                    key={resort._id}
                    className="bg-white rounded-2xl overflow-hidden shadow"
                  >
                    <img
                      src={resort.image}
                      alt={resort.name}
                      className="h-64 w-full object-cover"
                    />

                    <div className="p-6">
                      <h2 className="text-2xl font-bold mb-2">
                        {resort.name}
                      </h2>

                      <p className="mb-2">
                        📍 {resort.location}
                      </p>

                      <p className="mb-2">
                        👥 {resort.capacity}
                      </p>

                      <p className="text-[#c2a58b] font-bold text-2xl mb-4">
                        {resort.price}
                      </p>

                      <Link
                        to={`/resorts/${resort._id}`}
                        className="block text-center bg-[#c2a58b] text-white py-3 rounded-lg"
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

export default Resorts;
