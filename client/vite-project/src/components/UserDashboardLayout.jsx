import React from "react";
import {
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import {
  FaTachometerAlt,
  FaUser,
  FaCalendarCheck,
  FaClock,
  FaHistory,
  FaSignOutAlt,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

const UserDashboardLayout = () => {
  const {
    user,
    logout,
  } = useAuth();

  const navigate =
    useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FaTachometerAlt />,
    },

    {
      name: "Profile",
      path: "/dashboard/profile",
      icon: <FaUser />,
    },

    {
      name: "My Bookings",
      path: "/dashboard/bookings",
      icon: <FaCalendarCheck />,
    },

    {
      name: "Upcoming Bookings",
      path: "/dashboard/upcoming",
      icon: <FaClock />,
    },

    {
      name: "Past Bookings",
      path: "/dashboard/past",
      icon: <FaHistory />,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <div className="max-w-7xl mx-auto px-6 py-8">

        <div className="grid lg:grid-cols-[250px_1fr] gap-8">

          {/* SIDEBAR */}

          <aside className="bg-white rounded-2xl shadow-sm border h-fit overflow-hidden">

            <div className="p-6 bg-[#c2a58b] text-white">

              <div className="h-14 w-14 bg-white text-[#c2a58b] rounded-full flex items-center justify-center text-xl font-bold mb-3">
                {user?.name
                  ?.split(" ")
                  .map(
                    (n) => n[0]
                  )
                  .join("")
                  .toUpperCase()}
              </div>

              <h2 className="font-bold text-lg">
                {user?.name}
              </h2>

              <p className="text-sm opacity-90 truncate">
                {user?.email}
              </p>

            </div>

            <nav className="p-3">

              {menuItems.map(
                (item) => (
                  <NavLink
                    key={
                      item.path
                    }
                    to={
                      item.path
                    }
                    end={
                      item.path ===
                      "/dashboard"
                    }
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3 rounded-xl mb-1 transition ${
                        isActive
                          ? "bg-[#c2a58b] text-white"
                          : "text-gray-600 hover:bg-gray-100"
                      }`
                    }
                  >
                    {item.icon}
                    <span>
                      {item.name}
                    </span>
                  </NavLink>
                )
              )}

              <button
                onClick={
                  handleLogout
                }
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition mt-3"
              >
                <FaSignOutAlt />
                Logout
              </button>

            </nav>

          </aside>

          {/* CONTENT */}

          <main>
            <Outlet />
          </main>

        </div>

      </div>
    </div>
  );
};

export default UserDashboardLayout;