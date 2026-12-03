import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/venues";

const emptyForm = {
  name: "",
  type: "garden",
  location: "",
  price: "",
  capacity: "",
  rooms: "",
  halls: "",
  parking: "",
  latitude: "",
  longitude: "",
  rating: "",
  bookings: "",
  image: "",
  gallery: "",
  description: "",
  highlights: "",
  nearby: "",
};

const AdminVenues = () => {
  const [venues, setVenues] = useState([]);

  const [activeTab, setActiveTab] = useState("all");

  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);

  const [editingVenue, setEditingVenue] = useState(null);

  const [formData, setFormData] = useState(emptyForm);

  const [saving, setSaving] = useState(false);

  /*
  ==================================================
  GET TOKEN
  ==================================================
  */

  const getToken = () => {
    return localStorage.getItem("token");
  };

  /*
  ==================================================
  FETCH VENUES
  ==================================================
  */

  const fetchVenues = async () => {
    try {
      setLoading(true);

      const response = await axios.get(API_URL);

      if (response.data.success) {
        setVenues(response.data.venues);
      }
    } catch (error) {
      console.log("Fetch venues error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to load venues."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVenues();
  }, []);

  /*
  ==================================================
  FORM INPUT
  ==================================================
  */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /*
  ==================================================
  OPEN ADD MODAL
  ==================================================
  */

  const openAddModal = () => {
    setEditingVenue(null);

    setFormData(emptyForm);

    setShowModal(true);
  };

  /*
  ==================================================
  OPEN EDIT MODAL
  ==================================================
  */

  const openEditModal = (venue) => {
    setEditingVenue(venue);

    setFormData({
      name: venue.name || "",
      type: venue.type || "garden",
      location: venue.location || "",
      price: venue.price || "",
      capacity: venue.capacity || "",
      rooms: venue.rooms || "",
      halls: venue.halls || "",
      parking: venue.parking || "",
      latitude: venue.latitude || "",
      longitude: venue.longitude || "",
      rating: venue.rating || "",
      bookings: venue.bookings || "",
      image: venue.image || "",
      gallery: Array.isArray(venue.gallery)
        ? venue.gallery.join("\n")
        : "",
      description: venue.description || "",
      highlights: Array.isArray(
        venue.highlights
      )
        ? venue.highlights.join("\n")
        : "",
      nearby: Array.isArray(venue.nearby)
        ? venue.nearby.join("\n")
        : "",
    });

    setShowModal(true);
  };

  /*
  ==================================================
  CLOSE MODAL
  ==================================================
  */

  const closeModal = () => {
    setShowModal(false);

    setEditingVenue(null);

    setFormData(emptyForm);
  };

  /*
  ==================================================
  PREPARE ARRAY
  ==================================================
  */

  const convertToArray = (value) => {
    return value
      .split("\n")
      .map((item) => item.trim())
      .filter((item) => item !== "");
  };

  /*
  ==================================================
  ADD / UPDATE VENUE
  ==================================================
  */

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const token = getToken();

      if (!token) {
        alert("Please login again.");
        return;
      }

      const payload = {
        name: formData.name,
        type: formData.type,
        location: formData.location,
        price: formData.price,
        capacity: formData.capacity,

        rooms: Number(formData.rooms) || 0,

        halls: Number(formData.halls) || 0,

        parking: formData.parking,

        latitude:
          Number(formData.latitude) || 0,

        longitude:
          Number(formData.longitude) || 0,

        rating:
          Number(formData.rating) || 0,

        bookings:
          Number(formData.bookings) || 0,

        image: formData.image,

        gallery: convertToArray(
          formData.gallery
        ),

        description: formData.description,

        highlights: convertToArray(
          formData.highlights
        ),

        nearby: convertToArray(
          formData.nearby
        ),
      };

      let response;

      /*
      UPDATE
      */

      if (editingVenue) {
        response = await axios.put(
          `${API_URL}/admin/${editingVenue._id}`,
          payload,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      }

      /*
      CREATE
      */

      else {
        response = await axios.post(
          `${API_URL}/admin/create`,
          payload,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      }

      if (response.data.success) {
        alert(
          editingVenue
            ? "Venue updated successfully."
            : "Venue added successfully."
        );

        closeModal();

        fetchVenues();
      }
    } catch (error) {
      console.log(
        "Save venue error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  /*
  ==================================================
  DELETE VENUE
  ==================================================
  */

  const handleDelete = async (id, name) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${name}"?`
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const token = getToken();

      if (!token) {
        alert("Please login again.");
        return;
      }

      const response = await axios.delete(
        `${API_URL}/admin/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        alert(
          "Venue deleted successfully."
        );

        fetchVenues();
      }
    } catch (error) {
      console.log(
        "Delete venue error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Failed to delete venue."
      );
    }
  };

  /*
  ==================================================
  FILTER
  ==================================================
  */

  const filteredVenues =
    activeTab === "all"
      ? venues
      : venues.filter(
          (venue) =>
            venue.type === activeTab
        );

  /*
  ==================================================
  VENUE TYPE LABEL
  ==================================================
  */

  const getTypeLabel = (type) => {
    if (type === "garden")
      return "Garden";

    if (type === "resort")
      return "Resort";

    if (type === "banquet")
      return "Banquet";

    return type;
  };

  /*
  ==================================================
  UI
  ==================================================
  */

  return (
    <div className="p-4 md:p-8">

      {/* HEADER */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Venue Management
          </h1>

          <p className="text-gray-500 mt-1">
            Add, edit and manage your wedding venues.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="bg-[#c2a58b] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#b39478] transition"
        >
          + Add Venue
        </button>

      </div>

      {/* TABS */}

      <div className="flex flex-wrap gap-3 mb-8">

        <button
          onClick={() =>
            setActiveTab("all")
          }
          className={`px-5 py-2 rounded-full font-medium transition ${
            activeTab === "all"
              ? "bg-[#c2a58b] text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          All ({venues.length})
        </button>

        <button
          onClick={() =>
            setActiveTab("garden")
          }
          className={`px-5 py-2 rounded-full font-medium transition ${
            activeTab === "garden"
              ? "bg-[#c2a58b] text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          Gardens (
          {
            venues.filter(
              (v) => v.type === "garden"
            ).length
          }
          )
        </button>

        <button
          onClick={() =>
            setActiveTab("resort")
          }
          className={`px-5 py-2 rounded-full font-medium transition ${
            activeTab === "resort"
              ? "bg-[#c2a58b] text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          Resorts (
          {
            venues.filter(
              (v) => v.type === "resort"
            ).length
          }
          )
        </button>

        <button
          onClick={() =>
            setActiveTab("banquet")
          }
          className={`px-5 py-2 rounded-full font-medium transition ${
            activeTab === "banquet"
              ? "bg-[#c2a58b] text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          Banquets (
          {
            venues.filter(
              (v) =>
                v.type === "banquet"
            ).length
          }
          )
        </button>

      </div>

      {/* LOADING */}

      {loading && (
        <div className="flex justify-center py-20">

          <div className="animate-spin h-10 w-10 border-4 border-[#c2a58b] border-t-transparent rounded-full"></div>

        </div>
      )}

      {/* EMPTY */}

      {!loading &&
        filteredVenues.length === 0 && (
          <div className="bg-white rounded-2xl shadow-sm border p-12 text-center">

            <div className="text-5xl mb-4">
              🏛️
            </div>

            <h2 className="text-xl font-semibold text-gray-800">
              No Venues Added
            </h2>

            <p className="text-gray-500 mt-2 mb-6">
              Start by adding your first{" "}
              {activeTab === "all"
                ? "venue"
                : getTypeLabel(activeTab)}
              .
            </p>

            <button
              onClick={openAddModal}
              className="bg-[#c2a58b] text-white px-6 py-3 rounded-xl font-semibold"
            >
              + Add Venue
            </button>

          </div>
        )}

      {/* VENUES */}

      {!loading &&
        filteredVenues.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {filteredVenues.map(
              (venue) => (
                <div
                  key={venue._id}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm border hover:shadow-lg transition"
                >

                  {/* IMAGE */}

                  <div className="relative h-52">

                    <img
                      src={venue.image}
                      alt={venue.name}
                      className="w-full h-full object-cover"
                    />

                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-semibold">
                      {getTypeLabel(
                        venue.type
                      )}
                    </div>

                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm">
                      ⭐{" "}
                      {venue.rating || "N/A"}
                    </div>

                  </div>

                  {/* CONTENT */}

                  <div className="p-5">

                    <h2 className="text-xl font-bold text-gray-800">
                      {venue.name}
                    </h2>

                    <p className="text-gray-500 mt-1">
                      📍 {venue.location}
                    </p>

                    <div className="mt-4 space-y-2 text-sm text-gray-600">

                      <p>
                        💰{" "}
                        <span className="font-semibold text-gray-800">
                          {venue.price}
                        </span>
                      </p>

                      <p>
                        👥{" "}
                        {venue.capacity}
                      </p>

                      {venue.rooms > 0 && (
                        <p>
                          🛏️{" "}
                          {venue.rooms} Rooms
                        </p>
                      )}

                      {venue.halls > 0 && (
                        <p>
                          🏛️{" "}
                          {venue.halls} Halls
                        </p>
                      )}

                      {venue.parking && (
                        <p>
                          🚗{" "}
                          {venue.parking}
                        </p>
                      )}

                    </div>

                    {/* BUTTONS */}

                    <div className="flex gap-3 mt-5">

                      <button
                        onClick={() =>
                          openEditModal(
                            venue
                          )
                        }
                        className="flex-1 border border-[#c2a58b] text-[#a8896e] py-2.5 rounded-lg font-semibold hover:bg-[#c2a58b] hover:text-white transition"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(
                            venue._id,
                            venue.name
                          )
                        }
                        className="flex-1 bg-red-50 text-red-600 py-2.5 rounded-lg font-semibold hover:bg-red-600 hover:text-white transition"
                      >
                        Delete
                      </button>

                    </div>

                  </div>

                </div>
              )
            )}

          </div>
        )}

      {/* ==================================================
          ADD / EDIT MODAL
      ================================================== */}

      {showModal && (
        <div className="fixed inset-0 z-[9999] bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl">

            {/* MODAL HEADER */}

            <div className="sticky top-0 bg-white border-b px-6 py-5 flex items-center justify-between z-10">

              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {editingVenue
                    ? "Edit Venue"
                    : "Add New Venue"}
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Fill in the venue details below.
                </p>
              </div>

              <button
                onClick={closeModal}
                className="text-2xl text-gray-500 hover:text-black"
              >
                ×
              </button>

            </div>

            {/* FORM */}

            <form
              onSubmit={handleSubmit}
              className="p-6"
            >

              {/* BASIC */}

              <h3 className="text-lg font-bold mb-4 text-gray-800">
                Basic Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Venue Name"
                  required
                  className="input-style"
                />

                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="input-style"
                >
                  <option value="garden">
                    Garden
                  </option>

                  <option value="resort">
                    Resort
                  </option>

                  <option value="banquet">
                    Banquet
                  </option>
                </select>

                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Location"
                  required
                  className="input-style"
                />

                <input
                  type="text"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="Price e.g. ₹80,000"
                  required
                  className="input-style"
                />

                <input
                  type="text"
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleChange}
                  placeholder="Capacity e.g. 100 - 1000 Guests"
                  required
                  className="input-style"
                />

                <input
                  type="text"
                  name="parking"
                  value={formData.parking}
                  onChange={handleChange}
                  placeholder="Parking e.g. 200 Cars"
                  className="input-style"
                />

              </div>

              {/* ROOMS / HALLS */}

              <h3 className="text-lg font-bold mt-8 mb-4 text-gray-800">
                Venue Facilities
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

                <input
                  type="number"
                  name="rooms"
                  value={formData.rooms}
                  onChange={handleChange}
                  placeholder="Rooms"
                  min="0"
                  className="input-style"
                />

                <input
                  type="number"
                  name="halls"
                  value={formData.halls}
                  onChange={handleChange}
                  placeholder="Halls"
                  min="0"
                  className="input-style"
                />

                <input
                  type="number"
                  name="rating"
                  value={formData.rating}
                  onChange={handleChange}
                  placeholder="Rating"
                  min="0"
                  max="5"
                  step="0.1"
                  className="input-style"
                />

                <input
                  type="number"
                  name="bookings"
                  value={formData.bookings}
                  onChange={handleChange}
                  placeholder="Bookings"
                  min="0"
                  className="input-style"
                />

              </div>

              {/* LOCATION */}

              <h3 className="text-lg font-bold mt-8 mb-4 text-gray-800">
                Map Coordinates
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <input
                  type="number"
                  name="latitude"
                  value={formData.latitude}
                  onChange={handleChange}
                  placeholder="Latitude"
                  step="any"
                  className="input-style"
                />

                <input
                  type="number"
                  name="longitude"
                  value={formData.longitude}
                  onChange={handleChange}
                  placeholder="Longitude"
                  step="any"
                  className="input-style"
                />

              </div>

              {/* IMAGE */}

              <h3 className="text-lg font-bold mt-8 mb-4 text-gray-800">
                Images
              </h3>

              <div className="space-y-4">

                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="Main Image URL"
                  required
                  className="input-style w-full"
                />

                <textarea
                  name="gallery"
                  value={formData.gallery}
                  onChange={handleChange}
                  placeholder={`Gallery Image URLs - one per line

https://example.com/image1.jpg
https://example.com/image2.jpg`}
                  rows="5"
                  className="input-style w-full"
                />

              </div>

              {/* DESCRIPTION */}

              <h3 className="text-lg font-bold mt-8 mb-4 text-gray-800">
                Description
              </h3>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Venue description"
                rows="5"
                className="input-style w-full"
              />

              {/* HIGHLIGHTS */}

              <h3 className="text-lg font-bold mt-8 mb-4 text-gray-800">
                Highlights
              </h3>

              <textarea
                name="highlights"
                value={formData.highlights}
                onChange={handleChange}
                placeholder={`One highlight per line

Premium Decoration
Bridal Room
Premium Catering`}
                rows="5"
                className="input-style w-full"
              />

              {/* NEARBY */}

              <h3 className="text-lg font-bold mt-8 mb-4 text-gray-800">
                Nearby Places
              </h3>

              <textarea
                name="nearby"
                value={formData.nearby}
                onChange={handleChange}
                placeholder={`One place per line

Railway Station - 5 KM
Airport - 8 KM`}
                rows="5"
                className="input-style w-full"
              />

              {/* BUTTONS */}

              <div className="flex justify-end gap-3 mt-8 pt-5 border-t">

                <button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-3 rounded-xl border font-semibold hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="px-8 py-3 rounded-xl bg-[#c2a58b] text-white font-semibold hover:bg-[#b39478] disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingVenue
                    ? "Update Venue"
                    : "Add Venue"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* INPUT STYLE */}

      <style>
        {`
          .input-style {
            width: 100%;
            padding: 12px 14px;
            border: 1px solid #e5e7eb;
            border-radius: 10px;
            outline: none;
            transition: 0.2s;
            background: white;
          }

          .input-style:focus {
            border-color: #c2a58b;
            box-shadow: 0 0 0 3px rgba(194, 165, 139, 0.15);
          }
        `}
      </style>

    </div>
  );
};

export default AdminVenues;