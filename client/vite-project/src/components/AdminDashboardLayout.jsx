import React from "react";

import {
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import {
  FaTachometerAlt,
  FaCalendarAlt,
  FaUsers,
  FaBuilding,
  FaChartLine,
  FaSignOutAlt,
  FaUserTie,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

const AdminDashboardLayout =
  () => {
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
        path: "/admin",
        icon: <FaTachometerAlt />,
      },

      {
        name: "All Bookings",
        path: "/admin/bookings",
        icon: <FaCalendarAlt />,
      },

      {
        name: "Users",
        path: "/admin/users",
        icon: <FaUsers />,
      },

      {
        name: "Venues",
        path: "/admin/venues",
        icon: <FaBuilding />,
      },
{
  name: "Staff Management",
  path: "/admin/staff",
  icon: <FaUserTie />,
},
      {
        name: "Revenue",
        path: "/admin/revenue",
        icon: <FaChartLine />,
      },
    ];

    return (
      <div className="min-h-screen bg-gray-100 pt-24">

        <div className="max-w-7xl mx-auto px-6 py-8">

          <div className="grid lg:grid-cols-[250px_1fr] gap-8">

            {/* SIDEBAR */}

            <aside className="bg-white rounded-2xl shadow-sm border h-fit overflow-hidden">

              <div className="p-6 bg-gray-600 text-white">

                <div className="h-14 w-14 rounded-full bg-[#c2a58b] flex items-center justify-center font-bold text-xl mb-3">
                  {user?.name
                    ?.split(" ")
                    .map(
                      (n) =>
                        n[0]
                    )
                    .join("")
                    .toUpperCase()}
                </div>

                <h2 className="font-bold">
                  {user?.name}
                </h2>

                <p className="text-gray-400 text-sm truncate">
                  {user?.email}
                </p>

                <span className="inline-block mt-3 text-xs bg-green-500 px-3 py-1 rounded-full">
                  ADMIN
                </span>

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
                        "/admin"
                      }
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-xl mb-1 transition ${
                          isActive
                            ? "bg-gray-900 text-white"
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
                  className="w-full flex items-center gap-3 px-4 py-3 mt-3 text-red-500 hover:bg-red-50 rounded-xl"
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

export default AdminDashboardLayout;