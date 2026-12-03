import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Calendar from "react-calendar";

import "react-calendar/dist/Calendar.css";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

const GardenDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // ==========================================
  // GARDEN STATE
  // ==========================================

  const [garden, setGarden] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  // ==========================================
  // FORM DATA
  // ==========================================

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    guests: "",
    date: "",
    eventType: "",
  });

  // ==========================================
  // BOOKED DATES
  // ==========================================

  const [bookedDates, setBookedDates] = useState([]);

  // ==========================================
  // FETCH GARDEN FROM MONGODB
  // ==========================================

  useEffect(() => {
    const fetchGarden = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `http://localhost:5000/api/venues/${id}`
        );

        if (response.data.success) {
          const venue = response.data.venue;

          // Make sure this is actually a garden
          if (venue.type !== "garden") {
            setError("Garden not found.");
            return;
          }

          setGarden(venue);
        }
      } catch (err) {
        console.log("Fetch garden error:", err);

        setError(
          err.response?.data?.message ||
            "Failed to load garden."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchGarden();
  }, [id]);

  // ==========================================
  // LOAD BOOKED DATES
  // ==========================================

  useEffect(() => {
    const fetchBookedDates = async () => {
      if (!garden?._id) return;

      try {
        const response = await axios.get(
          `http://localhost:5000/api/bookings/calendar/${garden._id}`
        );

        if (response.data.success) {
          setBookedDates(
            response.data.bookedDates || []
          );
        }
      } catch (error) {
        console.log(
          "Error fetching booked dates:",
          error
        );
      }
    };

    fetchBookedDates();
  }, [garden]);

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="pt-32 min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">

          <div className="w-12 h-12 border-4 border-[#c2a58b] border-t-transparent rounded-full animate-spin mx-auto"></div>

          <p className="mt-4 text-gray-600">
            Loading garden...
          </p>

        </div>
      </div>
    );
  }

  // ==========================================
  // ERROR / NOT FOUND
  // ==========================================

  if (error || !garden) {
    return (
      <div className="pt-32 min-h-screen bg-gray-50 flex items-center justify-center px-6">

        <div className="bg-white rounded-2xl shadow p-10 text-center">

          <div className="text-5xl mb-4">
            🏡
          </div>

          <h2 className="text-3xl font-bold">
            Garden Not Found
          </h2>

          <p className="text-gray-500 mt-3">
            {error ||
              "The garden you are looking for does not exist."}
          </p>

        </div>

      </div>
    );
  }

  // ==========================================
  // AMENITIES
  // ==========================================

  const defaultAmenities = [
    "Parking",
    "AC Rooms",
    "Power Backup",
    "Catering",
    "Decoration",
    "DJ Setup",
    "Bridal Room",
    "Security",
  ];

  const amenities =
    garden.highlights &&
    garden.highlights.length > 0
      ? garden.highlights
      : defaultAmenities;

  // ==========================================
  // FORM CHANGE
  // ==========================================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================================
  // DATE FORMAT
  // ==========================================

  const formatDate = (date) => {
    const year = date.getFullYear();

    const month = String(
      date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
      date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  // ==========================================
  // CHECK BOOKED DATE
  // ==========================================

  const isBooked = (date) => {
    const formattedDate =
      formatDate(date);

    return bookedDates.includes(
      formattedDate
    );
  };

  // ==========================================
  // DATE SELECT
  // ==========================================

  const handleDateChange = (date) => {
    const formattedDate =
      formatDate(date);

    if (bookedDates.includes(formattedDate)) {
      return;
    }

    setFormData({
      ...formData,
      date: formattedDate,
    });
  };

  // ==========================================
  // SUBMIT
  // ==========================================

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.date) {
      alert(
        "Please select a booking date."
      );

      return;
    }

    if (
      bookedDates.includes(
        formData.date
      )
    ) {
      alert(
        "This date is already booked."
      );

      return;
    }

    navigate("/booking-summary", {
      state: {
        garden,
        bookingData: formData,
      },
    });
  };

  // ==========================================
  // TODAY
  // ==========================================

  const today = new Date();

  today.setHours(
    0,
    0,
    0,
    0
  );

  // ==========================================
  // MAIN UI
  // ==========================================

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* =====================================
          HERO
      ===================================== */}

      <div className="relative">

        <img
          src={garden.image}
          alt={garden.name}
          className="w-full h-[500px] object-cover"
        />

        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">

          <div className="text-center text-white px-4">

            <h1 className="text-5xl font-bold mb-4">
              {garden.name}
            </h1>

            <p className="text-xl">
              Premium Venue in{" "}
              {garden.location}
            </p>

          </div>

        </div>

      </div>

      {/* =====================================
          MAIN
      ===================================== */}

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid lg:grid-cols-3 gap-10">

          {/* =================================
              LEFT
          ================================= */}

          <div className="lg:col-span-2 space-y-8">

            {/* DETAILS */}

            <div className="bg-white p-6 rounded-xl shadow">

              <h2 className="text-3xl font-bold mb-6">
                Venue Details
              </h2>

              <div className="grid md:grid-cols-2 gap-6">

                <div>
                  <p className="font-semibold">
                    Location
                  </p>

                  <p>
                    {garden.location}
                  </p>
                </div>

                <div>
                  <p className="font-semibold">
                    Capacity
                  </p>

                  <p>
                    {garden.capacity}
                  </p>
                </div>

                <div>
                  <p className="font-semibold">
                    Parking
                  </p>

                  <p>
                    {garden.parking ||
                      "Not specified"}
                  </p>
                </div>

                <div>
                  <p className="font-semibold">
                    Rooms
                  </p>

                  <p>
                    {garden.rooms || 0}
                  </p>
                </div>

                <div>
                  <p className="font-semibold">
                    Rating
                  </p>

                  <p>
                    ⭐ {garden.rating || "N/A"}
                  </p>
                </div>

              </div>

            </div>

            {/* DESCRIPTION */}

            <div className="bg-white p-6 rounded-xl shadow">

              <h2 className="text-3xl font-bold mb-4">
                About Garden
              </h2>

              <p className="text-gray-600 leading-8">
                {garden.description ||
                  "No description available for this venue."}
              </p>

            </div>

            {/* HIGHLIGHTS / AMENITIES */}

            <div className="bg-white p-6 rounded-xl shadow">

              <h2 className="text-3xl font-bold mb-6">
                Amenities
              </h2>

              <div className="grid md:grid-cols-4 gap-4">

                {amenities.map(
                  (item, i) => (
                    <div
                      key={i}
                      className="border rounded-lg p-4 text-center hover:bg-[#c2a58b] hover:text-white transition"
                    >
                      {item}
                    </div>
                  )
                )}

              </div>

            </div>

            {/* GALLERY */}

            {garden.gallery &&
              garden.gallery.length > 0 && (
                <div className="bg-white p-6 rounded-xl shadow">

                  <h2 className="text-3xl font-bold mb-6">
                    Gallery
                  </h2>

                  <div className="grid md:grid-cols-2 gap-4">

                    {garden.gallery.map(
                      (image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt={`${garden.name} ${index + 1}`}
                          className="w-full h-64 object-cover rounded-xl"
                        />
                      )
                    )}

                  </div>

                </div>
              )}

            {/* NEARBY */}

            {garden.nearby &&
              garden.nearby.length > 0 && (
                <div className="bg-white p-6 rounded-xl shadow">

                  <h2 className="text-3xl font-bold mb-6">
                    Nearby Places
                  </h2>

                  <div className="grid md:grid-cols-2 gap-4">

                    {garden.nearby.map(
                      (place, index) => (
                        <div
                          key={index}
                          className="border rounded-lg p-4"
                        >
                          📍 {place}
                        </div>
                      )
                    )}

                  </div>

                </div>
              )}

          </div>

          {/* =================================
              RIGHT BOOKING
          ================================= */}

          <div>

            <div className="bg-white p-6 rounded-xl shadow sticky top-24">

              <h2 className="text-3xl font-bold mb-2">
                {garden.price}
              </h2>

              <p className="text-gray-500 mb-6">
                Starting Price
              </p>

              <form
                onSubmit={handleSubmit}
                className="space-y-4"
              >

                {/* NAME */}

                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className="w-full border p-3 rounded-lg"
                  required
                />

                {/* EMAIL */}

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="w-full border p-3 rounded-lg"
                  required
                />

                {/* PHONE */}

                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone"
                  className="w-full border p-3 rounded-lg"
                  required
                />

                {/* CALENDAR */}

                <div>

                  <label className="block font-semibold mb-3">
                    Select Booking Date
                  </label>

                  <div className="border border-gray-200 rounded-2xl p-4 bg-white shadow-sm">

                    <Calendar
                      onChange={
                        handleDateChange
                      }

                      value={
                        formData.date
                          ? new Date(
                              formData.date +
                                "T00:00:00"
                            )
                          : null
                      }

                      minDate={today}

                      tileClassName={({
                        date,
                        view,
                      }) => {

                        if (
                          view === "month" &&
                          isBooked(date)
                        ) {
                          return "booked-date";
                        }

                        if (
                          view === "month" &&
                          date >= today &&
                          !isBooked(date)
                        ) {
                          return "available-date";
                        }

                        return null;
                      }}
                    />

                  </div>

                  {/* LEGEND */}

                  <div className="flex items-center gap-6 mt-4 text-xs text-gray-500">

                    <div className="flex items-center gap-2">

                      <span className="w-4 h-4 bg-green-500 rounded-full"></span>

                      <span>
                        Available
                      </span>

                    </div>

                    <div className="flex items-center gap-2">

                      <span className="w-4 h-4 bg-red-500 rounded-full"></span>

                      <span>
                        Booked
                      </span>

                    </div>

                  </div>

                  {/* SELECTED DATE */}

                  {formData.date && (
                    <div className="mt-4 bg-green-50 border border-green-200 p-3 rounded-lg">

                      <p className="font-semibold text-green-700">
                        Selected Date
                      </p>

                      <p>
                        {formData.date}
                      </p>

                    </div>
                  )}

                </div>

                {/* EVENT */}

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

                  <option value="Wedding">
                    Wedding
                  </option>

                  <option value="Reception">
                    Reception
                  </option>

                  <option value="Birthday">
                    Birthday
                  </option>

                  <option value="Corporate">
                    Corporate
                  </option>

                  <option value="Engagement">
                    Engagement
                  </option>

                </select>

                {/* GUESTS */}

                <input
                  type="number"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  placeholder="Guests"
                  min="1"
                  className="w-full border p-3 rounded-lg"
                  required
                />

                {/* SUBMIT */}

                <button
                  type="submit"
                  className="w-full bg-[#c2a58b] text-white py-3 rounded-lg hover:bg-[#b39276] transition"
                >
                  Continue To Payment
                </button>

              </form>

            </div>

          </div>

        </div>

        {/* =====================================
            MAP
        ===================================== */}

        <div className="bg-white p-6 rounded-xl shadow mt-10">

          <h2 className="text-3xl font-bold mb-6">
            Venue Location
          </h2>

          {garden.latitude &&
          garden.longitude ? (
            <>
              <MapContainer
                center={[
                  garden.latitude,
                  garden.longitude,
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
                    garden.latitude,
                    garden.longitude,
                  ]}
                >

                  <Popup>
                    {garden.name}
                  </Popup>

                </Marker>

              </MapContainer>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${garden.latitude},${garden.longitude}`}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-6 bg-[#c2a58b] text-white px-6 py-3 rounded-lg"
              >
                Get Directions
              </a>
            </>
          ) : (
            <p className="text-gray-500">
              Location coordinates are not available.
            </p>
          )}

        </div>

      </div>

    </div>
  );
};

export default GardenDetails;