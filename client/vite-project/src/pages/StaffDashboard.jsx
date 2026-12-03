
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const StaffDashboard = () => {
  const { user } = useAuth();

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalBookings: 0,
    pendingBookings: 0,
    confirmedBookings: 0,
    cancelledBookings: 0,
    completedBookings: 0,
    revenue: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/bookings/admin/stats",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        setStats(response.data.stats);
        setError("");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load dashboard statistics."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();

    const interval = setInterval(fetchStats, 10000);

    return () => clearInterval(interval);
  }, []);

  const cards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Total Bookings",
      value: stats.totalBookings,
      color: "bg-purple-50 text-purple-700",
    },
    {
      title: "Pending Bookings",
      value: stats.pendingBookings,
      color: "bg-yellow-50 text-yellow-700",
    },
    {
      title: "Confirmed Bookings",
      value: stats.confirmedBookings,
      color: "bg-green-50 text-green-700",
    },
    {
      title: "Cancelled Bookings",
      value: stats.cancelledBookings,
      color: "bg-red-50 text-red-700",
    },
    {
      title: "Completed Bookings",
      value: stats.completedBookings,
      color: "bg-indigo-50 text-indigo-700",
    },
  ];

  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Staff Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome, {user?.name}
        </p>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-600 rounded-xl">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-white rounded-2xl p-10 text-center">
          Loading dashboard...
        </div>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {cards.map((card) => (
              <div
                key={card.title}
                className="bg-white p-6 rounded-2xl border shadow-sm"
              >
                <p className="text-gray-500 text-sm">
                  {card.title}
                </p>

                <h2 className={`text-3xl font-bold mt-3 ${card.color.split(" ")[1]}`}>
                  {card.value}
                </h2>
              </div>
            ))}
          </div>

          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <p className="text-gray-500 font-medium">
              Total Revenue
            </p>

            <h2 className="text-3xl font-bold text-green-700 mt-3">
              ₹{Number(stats.revenue || 0).toLocaleString("en-IN")}
            </h2>

            <p className="text-xs text-gray-400 mt-2">
              Based on confirmed and completed bookings.
            </p>
          </div>
        </>
      )}

      <div className="bg-white p-6 rounded-2xl border shadow-sm">
        <h2 className="text-xl font-bold mb-3">
          Staff Information
        </h2>

        <p className="text-gray-600">
          Name: {user?.name}
        </p>

        <p className="text-gray-600 mt-2">
          Email: {user?.email}
        </p>

        <p className="text-gray-600 mt-2">
          Role: Staff
        </p>
      </div>

    </div>
  );
};

export default StaffDashboard;
