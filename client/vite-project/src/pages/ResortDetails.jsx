import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import resorts from "../data/resortsData";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

const ResortDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find resort exactly like GardenDetails
  const resort = resorts.find(
    (item) => item.id === parseInt(id)
  );

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    guests: "",
    date: "",
    eventType: "",
  });

  if (!resort) {
    return (
      <div className="pt-32 text-center text-3xl">
        Resort Not Found
      </div>
    );
  }

  const amenities = [
    "Luxury Rooms",
    "Swimming Pool",
    "Spa Service",
    "Parking",
    "Catering",
    "Decoration",
    "DJ Setup",
    "Security",
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // IMPORTANT:
    // BookingSummary expects "garden"
    // So we pass resort inside garden
    navigate("/booking-summary", {
      state: {
        garden: resort,
        bookingData: formData,
      },
    });
  };

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HERO */}
      <div className="relative">
        <img
          src={resort.image}
          alt={resort.name}
          className="w-full h-[500px] object-cover"
        />

        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-5xl font-bold mb-4">
              {resort.name}
            </h1>

            <p className="text-xl">
              Premium Resort in {resort.location}
            </p>
          </div>
        </div>
      </div>

      {/* MAIN */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-10">

          {/* LEFT */}
          <div className="lg:col-span-2 space-y-8">

            {/* DETAILS */}
            <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-3xl font-bold mb-6">
                Resort Details
              </h2>

              <div className="grid md:grid-cols-2 gap-6">

                <div>
                  <p className="font-semibold">
                    Location
                  </p>
                  <p>{resort.location}</p>
                </div>

                <div>
                  <p className="font-semibold">
                    Capacity
                  </p>
                  <p>{resort.capacity}</p>
                </div>

                <div>
                  <p className="font-semibold">
                    Rooms
                  </p>
                  <p>{resort.rooms}</p>
                </div>

                <div>
                  <p className="font-semibold">
                    Parking
                  </p>
                  <p>{resort.parking}</p>
                </div>

              </div>
            </div>

            {/* DESCRIPTION */}
            <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-3xl font-bold mb-4">
                About Resort
              </h2>

              <p className="text-gray-600 leading-8">
                {resort.description}
              </p>
            </div>

            {/* AMENITIES */}
            <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-3xl font-bold mb-6">
                Amenities
              </h2>

              <div className="grid md:grid-cols-4 gap-4">
                {amenities.map((item, i) => (
                  <div
                    key={i}
                    className="border rounded-lg p-4 text-center hover:bg-[#c2a58b] hover:text-white transition"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT BOOKING */}
          <div>
            <div className="bg-white p-6 rounded-xl shadow sticky top-24">

              <h2 className="text-3xl font-bold mb-2">
                {resort.price}
              </h2>

              <p className="text-gray-500 mb-6">
                Starting Price
              </p>

              <form
                onSubmit={handleSubmit}
                className="space-y-4"
              >

                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className="w-full border p-3 rounded-lg"
                  required
                />

                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="w-full border p-3 rounded-lg"
                  required
                />

                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone"
                  className="w-full border p-3 rounded-lg"
                  required
                />

                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-lg"
                  required
                />

                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-lg"
                  required
                >
                  <option value="">
                    Select Event
                  </option>

                  <option>Wedding</option>
                  <option>Reception</option>
                  <option>Birthday</option>
                  <option>Corporate</option>
                  <option>Engagement</option>
                </select>

                <input
                  type="number"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  placeholder="Guests"
                  className="w-full border p-3 rounded-lg"
                  required
                />

                <button
                  type="submit"
                  className="w-full bg-[#c2a58b] text-white py-3 rounded-lg"
                >
                  Continue To Payment
                </button>

              </form>

            </div>
          </div>

        </div>

        {/* MAP */}
        <div className="bg-white p-6 rounded-xl shadow mt-10">

          <h2 className="text-3xl font-bold mb-6">
            Resort Location
          </h2>

          <MapContainer
            center={[
              resort.latitude,
              resort.longitude,
            ]}
            zoom={15}
            style={{
              height: "450px",
              width: "100%",
            }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker
              position={[
                resort.latitude,
                resort.longitude,
              ]}
            >
              <Popup>
                {resort.name}
              </Popup>
            </Marker>
          </MapContainer>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${resort.latitude},${resort.longitude}`}
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-6 bg-[#c2a58b] text-white px-6 py-3 rounded-lg"
          >
            Get Directions
          </a>

        </div>

      </div>
    </div>
  );
};

export default ResortDetails;