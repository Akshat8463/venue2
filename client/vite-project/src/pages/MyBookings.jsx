import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

const MyBookings = () => {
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

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-10 text-center">
        Loading bookings...
      </div>
    );
  }

  return (
    <div>

      <h1 className="text-3xl font-bold mb-2">
        My Bookings
      </h1>

      <p className="text-gray-500 mb-8">
        View all your venue bookings.
      </p>

      {bookings.length ===
      0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border">

          <h2 className="text-xl font-bold">
            No Bookings Found
          </h2>

          <p className="text-gray-500 mt-2">
            You haven't made any
            bookings yet.
          </p>

        </div>
      ) : (
        <div className="space-y-5">

          {bookings.map(
            (booking) => (
              <div
                key={
                  booking._id
                }
                className="bg-white rounded-2xl border shadow-sm p-6"
              >

                <div className="flex flex-col md:flex-row md:justify-between gap-5">

                  <div>

                    <h2 className="text-xl font-bold">
                      {
                        booking.gardenName
                      }
                    </h2>

                    <p className="text-gray-500 mt-2">
                      Event:{" "}
                      {
                        booking.eventType
                      }
                    </p>

                    <p className="text-gray-500">
                      Guests:{" "}
                      {
                        booking.guests
                      }
                    </p>

                    <p className="text-gray-500">
                      Date:{" "}
                      {new Date(
                        booking.date
                      ).toLocaleDateString(
                        "en-IN"
                      )}
                    </p>

                  </div>

                  <div className="md:text-right">

                    <span
                      className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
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

                    <p className="text-xl font-bold mt-4">
                      ₹
                      {Number(
                        booking.totalAmount ||
                          0
                      ).toLocaleString()}
                    </p>

                  </div>

                </div>

              </div>
            )
          )}

        </div>
      )}

    </div>
  );
};

export default MyBookings;