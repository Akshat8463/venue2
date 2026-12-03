
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const AdminDashboard = () => {

  const { user, logout } = useAuth();


  // =====================================================
  // STATES
  // =====================================================

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalBookings: 0,
    pendingBookings: 0,
    revenue: 0,
  });

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");


  // =====================================================
  // FETCH DASHBOARD STATS
  // =====================================================

  const fetchStats = async () => {

    try {

      setError("");

      const token =
        localStorage.getItem("token");


      // -----------------------------------------------
      // TOKEN CHECK
      // -----------------------------------------------

      if (!token) {

        console.log(
          "TOKEN NOT FOUND IN LOCAL STORAGE"
        );

        setError(
          "Admin authentication token not found."
        );

        setLoading(false);

        return;
      }


      console.log(
        "Fetching admin dashboard stats..."
      );


      // -----------------------------------------------
      // API REQUEST
      // -----------------------------------------------

      const response = await axios.get(
        "http://localhost:5000/api/bookings/admin/stats",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );


      console.log(
        "ADMIN STATS RESPONSE:",
        response.data
      );


      // -----------------------------------------------
      // UPDATE STATE
      // -----------------------------------------------

      if (
        response.data &&
        response.data.success
      ) {

        const data =
          response.data.stats;


        setStats({
          totalUsers:
            Number(data.totalUsers) || 0,

          totalBookings:
            Number(data.totalBookings) || 0,

          pendingBookings:
            Number(data.pendingBookings) || 0,

          revenue:
            Number(data.revenue) || 0,
        });

      } else {

        setError(
          response.data?.message ||
          "Unable to load dashboard statistics."
        );

      }

    } catch (error) {

      console.error(
        "ADMIN DASHBOARD ERROR:",
        error
      );


      if (error.response) {

        console.error(
          "STATUS:",
          error.response.status
        );

        console.error(
          "DATA:",
          error.response.data
        );


        if (
          error.response.status === 401
        ) {

          setError(
            "Authentication failed. Please login again."
          );

        } else if (
          error.response.status === 403
        ) {

          setError(
            "You do not have admin permission."
          );

        } else {

          setError(
            error.response.data?.message ||
            "Server error while loading statistics."
          );

        }

      } else {

        setError(
          "Cannot connect to backend server."
        );
      }

    } finally {

      setLoading(false);

    }
  };


  // =====================================================
  // INITIAL LOAD + AUTO REFRESH
  // =====================================================

  useEffect(() => {

    // First API call
    fetchStats();


    // Refresh every 5 seconds
    const interval = setInterval(() => {

      fetchStats();

    }, 5000);


    // Cleanup interval
    return () => {

      clearInterval(interval);

    };

  }, []);


  // =====================================================
  // FORMAT REVENUE
  // =====================================================

  const formattedRevenue =
    Number(
      stats.revenue || 0
    ).toLocaleString("en-IN");


  // =====================================================
  // UI
  // =====================================================

  return (

    <div className="min-h-screen bg-gray-100 pt-28 px-6">

      <div className="max-w-7xl mx-auto">


        {/* =================================================
            HEADER
        ================================================= */}

        <div className="mb-8">

          <h1 className="text-4xl font-bold">
            Admin Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Welcome back, {user?.name}
          </p>

        </div>


        {/* =================================================
            ERROR MESSAGE
        ================================================= */}

        {error && (

          <div className="mb-6 bg-red-100 border border-red-300 text-red-700 px-5 py-4 rounded-xl">

            <p className="font-semibold">
              Dashboard Error
            </p>

            <p className="text-sm mt-1">
              {error}
            </p>

          </div>

        )}


        {/* =================================================
            STATS CARDS
        ================================================= */}

        <div className="grid md:grid-cols-4 gap-6">


          {/* =============================================
              TOTAL USERS
          ============================================= */}

          <div className="bg-white p-6 rounded-2xl shadow">

            <p className="text-gray-500">
              Total Users
            </p>

            <h2 className="text-4xl font-bold mt-2">

              {loading
                ? "..."
                : stats.totalUsers}

            </h2>

          </div>


          {/* =============================================
              TOTAL BOOKINGS
          ============================================= */}

          <div className="bg-white p-6 rounded-2xl shadow">

            <p className="text-gray-500">
              Total Bookings
            </p>

            <h2 className="text-4xl font-bold mt-2">

              {loading
                ? "..."
                : stats.totalBookings}

            </h2>

          </div>


          {/* =============================================
              PENDING BOOKINGS
          ============================================= */}

          <div className="bg-white p-6 rounded-2xl shadow">

            <p className="text-gray-500">
              Pending Bookings
            </p>

            <h2 className="text-4xl font-bold mt-2">

              {loading
                ? "..."
                : stats.pendingBookings}

            </h2>

          </div>


          {/* =============================================
              REVENUE
          ============================================= */}

          <div className="bg-white p-6 rounded-2xl shadow">

            <p className="text-gray-500">
              Revenue
            </p>

            <h2 className="text-4xl font-bold mt-2">

              {loading
                ? "..."
                : `₹${formattedRevenue}`}

            </h2>

          </div>

        </div>


        {/* =================================================
            REFRESH INFO
        ================================================= */}

        <div className="mt-4 text-sm text-gray-400">

          Dashboard automatically refreshes every 5 seconds.

        </div>


        {/* =================================================
            ADMIN INFORMATION
        ================================================= */}

        <div className="bg-white p-8 rounded-2xl shadow mt-8">

          <h2 className="text-2xl font-bold mb-4">
            Admin Information
          </h2>


          <p>
            <b>Name:</b>{" "}
            {user?.name || "N/A"}
          </p>


          <p className="mt-2">
            <b>Email:</b>{" "}
            {user?.email || "N/A"}
          </p>


          <p className="mt-2">

            <b>Role:</b>{" "}

            <span className="text-red-500 font-bold">
              {user?.role || "N/A"}
            </span>

          </p>


          <button
            onClick={logout}
            className="mt-6 bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>

        </div>

      </div>

    </div>

  );
};

export default AdminDashboard;

