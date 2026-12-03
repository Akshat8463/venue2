import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

const AdminRevenue = () => {
  const [revenue, setRevenue] =
    useState(0);

  const [bookings, setBookings] =
    useState([]);

  useEffect(() => {
    const fetchRevenue =
      async () => {
        try {
          const token =
            localStorage.getItem(
              "token"
            );

          const headers = {
            Authorization: `Bearer ${token}`,
          };

          const [
            statsResponse,
            bookingsResponse,
          ] =
            await Promise.all([
              axios.get(
                "http://localhost:5000/api/bookings/admin/stats",
                {
                  headers,
                }
              ),

              axios.get(
                "http://localhost:5000/api/bookings/admin/all",
                {
                  headers,
                }
              ),
            ]);

          if (
            statsResponse.data
              .success
          ) {
            setRevenue(
              statsResponse.data
                .stats.revenue
            );
          }

          if (
            bookingsResponse.data
              .success
          ) {
            setBookings(
              bookingsResponse.data
                .bookings.filter(
                  (booking) =>
                    booking.status ===
                      "Confirmed" ||
                    booking.status ===
                      "Completed"
                )
            );
          }
        } catch (error) {
          console.log(error);
        }
      };

    fetchRevenue();
  }, []);

  return (
    <div>

      <h1 className="text-3xl font-bold">
        Revenue
      </h1>

      <p className="text-gray-500 mt-2 mb-8">
        Revenue generated from confirmed bookings.
      </p>

      <div className="bg-gray-900 text-white rounded-2xl p-8 mb-8">

        <p className="text-gray-400">
          Total Revenue
        </p>

        <h2 className="text-5xl font-bold mt-3">
          ₹
          {Number(
            revenue || 0
          ).toLocaleString()}
        </h2>

      </div>

      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">

        <div className="p-6 border-b">

          <h2 className="text-xl font-bold">
            Revenue Bookings
          </h2>

        </div>

        {bookings.length ===
        0 ? (
          <div className="p-10 text-center text-gray-500">
            No confirmed bookings yet.
          </div>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-gray-50">

                <tr>

                  <th className="text-left p-4">
                    Venue
                  </th>

                  <th className="text-left p-4">
                    Customer
                  </th>

                  <th className="text-left p-4">
                    Date
                  </th>

                  <th className="text-left p-4">
                    Amount
                  </th>

                </tr>

              </thead>

              <tbody>

                {bookings.map(
                  (booking) => (
                    <tr
                      key={
                        booking._id
                      }
                      className="border-t"
                    >

                      <td className="p-4 font-semibold">
                        {
                          booking.gardenName
                        }
                      </td>

                      <td className="p-4">
                        {
                          booking.name
                        }
                      </td>

                      <td className="p-4">
                        {new Date(
                          booking.date
                        ).toLocaleDateString(
                          "en-IN"
                        )}
                      </td>

                      <td className="p-4 font-bold">
                        ₹
                        {Number(
                          booking.totalAmount ||
                            0
                        ).toLocaleString()}
                      </td>

                    </tr>
                  )
                )}

              </tbody>

            </table>

          </div>
        )}

      </div>

    </div>
  );
};

export default AdminRevenue;