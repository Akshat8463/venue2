import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

const AdminDashboard = () => {
  const [stats, setStats] =
    useState({
      totalBookings: 0,
      pendingBookings: 0,
      confirmedBookings: 0,
      cancelledBookings: 0,
      completedBookings: 0,
      revenue: 0,
    });

  const [users, setUsers] =
    useState(0);

  useEffect(() => {
    const fetchData =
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
            bookingResponse,
            userResponse,
          ] =
            await Promise.all([
              axios.get(
                "http://localhost:5000/api/bookings/admin/stats",
                {
                  headers,
                }
              ),

              axios.get(
                "http://localhost:5000/api/admin/user-count",
                {
                  headers,
                }
              ),
            ]);

          if (
            bookingResponse.data
              .success
          ) {
            setStats(
              bookingResponse.data
                .stats
            );
          }

          if (
            userResponse.data
              .success
          ) {
            setUsers(
              userResponse.data
                .totalUsers
            );
          }
        } catch (error) {
          console.log(error);
        }
      };

    fetchData();
  }, []);

  const cards = [
    {
      title: "Total Users",
      value: users,
    },

    {
      title: "Total Bookings",
      value: stats.totalBookings,
    },

    {
      title: "Pending",
      value: stats.pendingBookings,
    },

    {
      title: "Confirmed",
      value: stats.confirmedBookings,
    },

    {
      title: "Completed",
      value: stats.completedBookings,
    },

    {
      title: "Revenue",
      value: `₹${Number(
        stats.revenue || 0
      ).toLocaleString()}`,
    },
  ];

  return (
    <div>

      <div className="mb-8">

        <h1 className="text-3xl font-bold">
          Admin Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Manage YVENUE from one place.
        </p>

      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">

        {cards.map(
          (card) => (
            <div
              key={
                card.title
              }
              className="bg-white rounded-2xl border shadow-sm p-6"
            >

              <p className="text-gray-500">
                {card.title}
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {card.value}
              </h2>

            </div>
          )
        )}

      </div>

      <div className="bg-white border rounded-2xl p-6 mt-8">

        <h2 className="text-xl font-bold mb-4">
          Booking Overview
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          <div className="bg-yellow-50 p-4 rounded-xl">
            <p className="text-sm text-gray-500">
              Pending
            </p>
            <p className="text-2xl font-bold text-yellow-600">
              {
                stats.pendingBookings
              }
            </p>
          </div>

          <div className="bg-green-50 p-4 rounded-xl">
            <p className="text-sm text-gray-500">
              Confirmed
            </p>
            <p className="text-2xl font-bold text-green-600">
              {
                stats.confirmedBookings
              }
            </p>
          </div>

          <div className="bg-red-50 p-4 rounded-xl">
            <p className="text-sm text-gray-500">
              Cancelled
            </p>
            <p className="text-2xl font-bold text-red-600">
              {
                stats.cancelledBookings
              }
            </p>
          </div>

          <div className="bg-blue-50 p-4 rounded-xl">
            <p className="text-sm text-gray-500">
              Completed
            </p>
            <p className="text-2xl font-bold text-blue-600">
              {
                stats.completedBookings
              }
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;