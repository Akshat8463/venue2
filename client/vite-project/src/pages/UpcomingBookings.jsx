import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

const UpcomingBookings = () => {
  const [bookings, setBookings] =
    useState([]);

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
            const today =
              new Date();

            today.setHours(
              0,
              0,
              0,
              0
            );

            const upcoming =
              response.data.bookings.filter(
                (booking) =>
                  new Date(
                    booking.date
                  ) >= today &&
                  booking.status !==
                    "Cancelled"
              );

            setBookings(
              upcoming
            );
          }
        } catch (error) {
          console.log(error);
        }
      };

    fetchBookings();
  }, []);

  return (
    <div>

      <h1 className="text-3xl font-bold mb-2">
        Upcoming Bookings
      </h1>

      <p className="text-gray-500 mb-8">
        Your upcoming events.
      </p>

      {bookings.length ===
      0 ? (
        <div className="bg-white rounded-2xl border p-12 text-center">
          <h2 className="font-bold text-xl">
            No Upcoming Bookings
          </h2>
        </div>
      ) : (
        <div className="space-y-5">

          {bookings.map(
            (booking) => (
              <div
                key={
                  booking._id
                }
                className="bg-white border rounded-2xl p-6 shadow-sm"
              >

                <div className="flex justify-between gap-5">

                  <div>

                    <h2 className="text-xl font-bold">
                      {
                        booking.gardenName
                      }
                    </h2>

                    <p className="text-gray-500 mt-2">
                      {
                        booking.eventType
                      }
                    </p>

                    <p className="text-gray-500">
                      {new Date(
                        booking.date
                      ).toLocaleDateString(
                        "en-IN"
                      )}
                    </p>

                  </div>

                  <span className="h-fit px-4 py-2 rounded-full bg-green-100 text-green-700 font-semibold text-sm">
                    {
                      booking.status
                    }
                  </span>

                </div>

              </div>
            )
          )}

        </div>
      )}

    </div>
  );
};

export default UpcomingBookings;