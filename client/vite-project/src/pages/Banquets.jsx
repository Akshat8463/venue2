
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";

const Banquets = () => {
  const [banquets, setBanquets] = useState([]);
  const [priceRange, setPriceRange] = useState([50000, 150000]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Banquets from MongoDB
  useEffect(() => {
    const fetchBanquets = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          "http://localhost:5000/api/venues/type/banquet"
        );

        console.log("Banquet API Response:", response.data);

        if (response.data.success) {
          setBanquets(response.data.venues || []);
        } else {
          setError("Unable to load banquets.");
        }
      } catch (err) {
        console.error("Error fetching banquets:", err);
        setError(
          err.response?.data?.message || "Failed to load banquets."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBanquets();
  }, []);

  // Convert price into number
  const getPrice = (price) => {
    return Number(String(price || 0).replace(/[^0-9]/g, "")) || 0;
  };

  // Filter Banquets according to price
  const filteredBanquets = banquets.filter((hall) => {
    const price = getPrice(hall.price);

    return price >= priceRange[0] && price <= priceRange[1];
  });

  return (
    <div className="bg-gray-50 min-h-screen pt-24">
      <section className="text-center py-12">
        <h1 className="text-5xl font-bold mb-4">
          Banquets & Halls
        </h1>

        <p className="text-gray-600">
          Find premium indoor banquet halls for weddings, receptions and events.
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-8">

          {/* Sidebar */}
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
                min={50000}
                max={150000}
                step={5000}
                value={priceRange}
                onChange={setPriceRange}
              />

              <div className="flex justify-between mt-6">
                <span>
                  ₹{priceRange[0].toLocaleString("en-IN")}
                </span>

                <span>
                  ₹{priceRange[1].toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>

          {/* Cards */}
          <div className="lg:col-span-3">

            {loading ? (
              <div className="bg-white rounded-xl p-10 text-center">
                <h2 className="text-2xl font-bold">
                  Loading Banquets...
                </h2>
              </div>
            ) : error ? (
              <div className="bg-white rounded-xl p-10 text-center">
                <h2 className="text-2xl font-bold text-red-600">
                  {error}
                </h2>
              </div>
            ) : filteredBanquets.length === 0 ? (
              <div className="bg-white rounded-xl p-10 text-center">
                <h2 className="text-3xl font-bold">
                  No Banquets Found
                </h2>

                <p className="text-gray-500 mt-3">
                  Try changing your filter range.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-8">

                {filteredBanquets.map((hall) => (
                  <div
                    key={hall._id}
                    className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition"
                  >
                    <img
                      src={hall.image}
                      alt={hall.name}
                      className="h-64 w-full object-cover"
                    />

                    <div className="p-6">
                      <h2 className="text-2xl font-bold mb-2">
                        {hall.name}
                      </h2>

                      <p className="mb-2">
                        📍 {hall.location}
                      </p>

                      <p className="mb-2">
                        👥 {hall.capacity}
                      </p>

                      <p className="text-[#c2a58b] text-2xl font-bold mb-4">
                        ₹{getPrice(hall.price).toLocaleString("en-IN")}
                      </p>

                      <Link
                        to={`/banquets/${hall._id}`}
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

export default Banquets;
