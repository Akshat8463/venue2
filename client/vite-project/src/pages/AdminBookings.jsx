import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

const AdminBookings = () => {
  const [bookings, setBookings] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const fetchBookings =
    async () => {
      try {
        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await axios.get(
            "http://localhost:5000/api/bookings/admin/all",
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

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus =
    async (
      bookingId,
      status
    ) => {
      try {
        const token =
          localStorage.getItem(
            "token"
          );

        await axios.patch(
          `http://localhost:5000/api/bookings/admin/${bookingId}/status`,
          {
            status,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        fetchBookings();
      } catch (error) {
        alert(
          error.response?.data
            ?.message ||
            "Failed to update status."
        );
      }
    };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-10 text-center">
        Loading bookings...
      </div>
    );
  }

  return (
    <div>

      <h1 className="text-3xl font-bold">
        All Bookings
      </h1>

      <p className="text-gray-500 mt-2 mb-8">
        Manage all customer bookings.
      </p>

      <div className="space-y-5">

        {bookings.length ===
        0 ? (
          <div className="bg-white rounded-2xl border p-10 text-center">
            No bookings found.
          </div>
        ) : (
          bookings.map(
            (booking) => (
              <div
                key={
                  booking._id
                }
                className="bg-white rounded-2xl border shadow-sm p-6"
              >

                <div className="grid lg:grid-cols-4 gap-6">

                  {/* CUSTOMER */}

                  <div>

                    <p className="text-xs uppercase text-gray-400 font-bold">
                      Customer
                    </p>

                    <h2 className="font-bold mt-2">
                      {booking.name}
                    </h2>

                    <p className="text-sm text-gray-500">
                      {booking.email}
                    </p>

                    <p className="text-sm text-gray-500">
                      {booking.phone}
                    </p>

                  </div>

                  {/* VENUE */}

                  <div>

                    <p className="text-xs uppercase text-gray-400 font-bold">
                      Venue
                    </p>

                    <h2 className="font-bold mt-2">
                      {
                        booking.gardenName
                      }
                    </h2>

                    <p className="text-sm text-gray-500">
                      {
                        booking.eventType
                      }
                    </p>

                  </div>

                  {/* DATE */}

                  <div>

                    <p className="text-xs uppercase text-gray-400 font-bold">
                      Booking
                    </p>

                    <p className="font-semibold mt-2">
                      {new Date(
                        booking.date
                      ).toLocaleDateString(
                        "en-IN"
                      )}
                    </p>

                    <p className="text-sm text-gray-500">
                      Guests:{" "}
                      {
                        booking.guests
                      }
                    </p>

                    <p className="font-bold mt-2">
                      ₹
                      {Number(
                        booking.totalAmount ||
                          0
                      ).toLocaleString()}
                    </p>

                  </div>

                  {/* STATUS */}

                  <div>

                    <p className="text-xs uppercase text-gray-400 font-bold mb-2">
                      Status
                    </p>

                    <select
                      value={
                        booking.status
                      }
                      onChange={(e) =>
                        updateStatus(
                          booking._id,
                          e.target.value
                        )
                      }
                      className="w-full border rounded-lg px-3 py-2"
                    >

                      <option value="Pending">
                        Pending
                      </option>

                      <option value="Confirmed">
                        Confirmed
                      </option>

                      <option value="Cancelled">
                        Cancelled
                      </option>

                      <option value="Completed">
                        Completed
                      </option>

                    </select>

                  </div>

                </div>

              </div>
            )
          )
        )}

      </div>

    </div>
  );
};

export default AdminBookings;