import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import {
  FaCalendarCheck,
  FaClock,
  FaHistory,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

const UserDashboard = () => {
  const { user } = useAuth();

  const [bookings, setBookings] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const fetchBookings =
      async () => {
        try {
          const token =
            localStorage.getItem(
              "token"
            );

          const response =
            await axios.get(
              "http://localhost:5000/api/bookings/my-bookings",
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            );

          if (
            response.data.success
          ) {
            setBookings(
              response.data.bookings
            );
          }
        } catch (error) {
          console.log(error);
        } finally {
          setLoading(false);
        }
      };

    fetchBookings();
  }, []);

  const today = new Date();
  today.setHours(
    0,
    0,
    0,
    0
  );

  const upcoming =
    bookings.filter(
      (booking) =>
        new Date(
          booking.date
        ) >= today &&
        booking.status !==
          "Cancelled"
    );

  const past =
    bookings.filter(
      (booking) =>
        new Date(
          booking.date
        ) < today ||
        booking.status ===
          "Completed"
    );

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-10 text-center">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div>

      {/* HEADER */}

      <div className="mb-8">

        <h1 className="text-3xl font-bold text-gray-800">
          Welcome, {user?.name} 👋
        </h1>

        <p className="text-gray-500 mt-2">
          Manage your bookings and
          profile from your dashboard.
        </p>

      </div>

      {/* CARDS */}

      <div className="grid md:grid-cols-3 gap-5">

        <div className="bg-white rounded-2xl p-6 shadow-sm border">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-gray-500">
                Total Bookings
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {bookings.length}
              </h2>
            </div>

            <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <FaCalendarCheck />
            </div>

          </div>

        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-gray-500">
                Upcoming
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {upcoming.length}
              </h2>
            </div>

            <div className="h-12 w-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
              <FaClock />
            </div>

          </div>

        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-gray-500">
                Past
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {past.length}
              </h2>
            </div>

            <div className="h-12 w-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <FaHistory />
            </div>

          </div>

        </div>

      </div>

      {/* RECENT BOOKINGS */}

      <div className="bg-white rounded-2xl shadow-sm border mt-8 p-6">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-xl font-bold">
            Recent Bookings
          </h2>

        </div>

        {bookings.length ===
        0 ? (
          <div className="text-center py-10 text-gray-500">
            You don't have any
            bookings yet.
          </div>
        ) : (
          <div className="space-y-4">

            {bookings
              .slice(0, 5)
              .map(
                (booking) => (
                  <div
                    key={
                      booking._id
                    }
                    className="border rounded-xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
                  >

                    <div>
                      <h3 className="font-bold">
                        {
                          booking.gardenName
                        }
                      </h3>

                      <p className="text-sm text-gray-500">
                        {new Date(
                          booking.date
                        ).toLocaleDateString(
                          "en-IN"
                        )}
                      </p>
                    </div>

                    <span
                      className={`px-4 py-2 rounded-full text-sm font-semibold ${
                        booking.status ===
                        "Confirmed"
                          ? "bg-green-100 text-green-700"
                          : booking.status ===
                            "Cancelled"
                          ? "bg-red-100 text-red-700"
                          : booking.status ===
                            "Completed"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {
                        booking.status
                      }
                    </span>

                  </div>
                )
              )}

          </div>
        )}

      </div>

    </div>
  );
};

export default UserDashboard;