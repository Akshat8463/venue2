import { useState, useEffect } from "react";

import {
  FaBars,
  FaTimes,
  FaChevronDown,
  FaUser,
  FaCalendarCheck,
  FaTachometerAlt,
  FaSignOutAlt,
} from "react-icons/fa";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const Header = () => {
  const [mobileOpen, setMobileOpen] =
    useState(false);

  const [mobileServiceOpen, setMobileServiceOpen] =
    useState(false);

  const [scrolled, setScrolled] =
    useState(false);

  const {
    user,
    logout,
  } = useAuth();

  const navigate =
    useNavigate();

  const getInitials = (
    name = ""
  ) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  useEffect(() => {
    const handleScroll =
      () => {
        setScrolled(
          window.scrollY > 20
        );
      };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  const linkStyle =
    "relative text-gray-700 font-medium transition duration-300 hover:text-[#c2a58b] group";

  const underline =
    "absolute left-0 -bottom-1 h-[2px] w-0 bg-[#c2a58b] transition-all duration-300 group-hover:w-full";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      {/* OFFER */}

      <div className="w-full bg-[#c2a58b] text-white text-sm py-2 text-center font-medium">
        🎉 Special Offer: Book now & get up to 20% discount on premium venues!
      </div>

      {/* HEADER */}

      <header
        className={`w-full z-50 transition-all duration-300 ${
          scrolled
            ? "sticky top-0 bg-white/70 backdrop-blur-lg shadow-md border-b border-white/20"
            : "bg-white"
        }`}
      >

        <div className="max-w-7xl mx-auto px-6">

          <div className="h-20 flex items-center justify-between">

            {/* LOGO */}

            <Link
              to="/"
              className="text-3xl font-serif font-bold text-[#c2a58b]"
            >
              YVENUE
            </Link>

            {/* DESKTOP MENU */}

            <nav className="hidden lg:flex items-center gap-10">

              <Link
                to="/"
                className={linkStyle}
              >
                Home
                <span
                  className={underline}
                />
              </Link>

              <Link
                to="/about"
                className={linkStyle}
              >
                About Us
                <span
                  className={underline}
                />
              </Link>

              {/* SERVICES */}

              <div className="relative group z-50">

                <div className="flex items-center gap-2 text-gray-700 font-medium cursor-pointer hover:text-[#c2a58b] transition">

                  Services

                  <FaChevronDown
                    size={12}
                    className="group-hover:rotate-180 transition duration-300"
                  />

                </div>

                <div className="absolute left-0 top-10 w-60 bg-white rounded-xl shadow-xl border opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 z-[999]">

                  <Link
                    to="/gardens"
                    className="block px-5 py-3 hover:bg-gray-100 hover:text-[#c2a58b]"
                  >
                    Gardens
                  </Link>

                  <Link
                    to="/resorts"
                    className="block px-5 py-3 hover:bg-gray-100 hover:text-[#c2a58b]"
                  >
                    Resorts
                  </Link>

                  <Link
                    to="/banquets"
                    className="block px-5 py-3 hover:bg-gray-100 hover:text-[#c2a58b]"
                  >
                    Banquets / Halls
                  </Link>

                </div>

              </div>

            </nav>

            {/* RIGHT */}

            <div className="flex items-center gap-4">

              {user ? (

                <div className="relative group">

                  {/* AVATAR */}

                  <button className="h-10 w-10 bg-[#c2a58b] text-white flex items-center justify-center rounded-full font-bold cursor-pointer">

                    {getInitials(
                      user.name
                    )}

                  </button>

                  {/* DROPDOWN */}

                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 z-[999]">

                    {/* USER INFO */}

                    <div className="px-4 py-4 border-b">

                      <p className="font-semibold truncate">
                        {user.name}
                      </p>

                      <p className="text-sm text-gray-500 truncate">
                        {user.email}
                      </p>

                      {user.role ===
                        "admin" && (
                        <span className="inline-block mt-2 text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full font-bold">
                          ADMIN
                        </span>
                      )}

                    </div>

                    {/* DASHBOARD */}

                    <Link
                      to={
                        user.role ===
                        "admin"
                          ? "/admin"
                          : "/dashboard"
                      }
                      className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100"
                    >

                      <FaTachometerAlt />

                      {user.role ===
                      "admin"
                        ? "Admin Dashboard"
                        : "Dashboard"}

                    </Link>

                    {/* PROFILE */}

                    {user.role !==
                      "admin" && (
                      <Link
                        to="/dashboard/profile"
                        className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100"
                      >
                        <FaUser />
                        Profile
                      </Link>
                    )}

                    {/* BOOKINGS */}

                    {user.role !==
                      "admin" && (
                      <Link
                        to="/dashboard/bookings"
                        className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100"
                      >
                        <FaCalendarCheck />
                        My Bookings
                      </Link>
                    )}

                    {/* LOGOUT */}

                    <button
                      onClick={
                        handleLogout
                      }
                      className="w-full flex items-center gap-3 text-left px-4 py-3 border-t text-red-500 hover:bg-red-50"
                    >

                      <FaSignOutAlt />

                      Logout

                    </button>

                  </div>

                </div>

              ) : (

                <Link
                  to="/login"
                  className="px-5 py-2 border border-[#c2a58b] text-[#c2a58b] rounded-lg hover:bg-[#c2a58b] hover:text-white transition"
                >
                  Login
                </Link>

              )}

              {/* MOBILE */}

              <button
                className="lg:hidden"
                onClick={() =>
                  setMobileOpen(
                    !mobileOpen
                  )
                }
              >
                {mobileOpen ? (
                  <FaTimes size={24} />
                ) : (
                  <FaBars size={24} />
                )}
              </button>

            </div>

          </div>

        </div>

        {/* MOBILE MENU */}

        {mobileOpen && (
          <div className="lg:hidden border-t bg-white">

            <div className="flex flex-col py-4">

              <Link
                className="px-4 py-3"
                to="/"
                onClick={() =>
                  setMobileOpen(
                    false
                  )
                }
              >
                Home
              </Link>

              <Link
                className="px-4 py-3"
                to="/about"
                onClick={() =>
                  setMobileOpen(
                    false
                  )
                }
              >
                About
              </Link>

              <button
                onClick={() =>
                  setMobileServiceOpen(
                    !mobileServiceOpen
                  )
                }
                className="w-full px-4 py-3 flex justify-between"
              >
                Services

                <FaChevronDown
                  className={`transition ${
                    mobileServiceOpen
                      ? "rotate-180"
                      : ""
                  }`}
                />

              </button>

              {mobileServiceOpen && (
                <div className="bg-gray-50">

                  <Link
                    className="block px-8 py-3"
                    to="/gardens"
                  >
                    Gardens
                  </Link>

                  <Link
                    className="block px-8 py-3"
                    to="/resorts"
                  >
                    Resorts
                  </Link>

                  <Link
                    className="block px-8 py-3"
                    to="/banquets"
                  >
                    Banquets
                  </Link>

                </div>
              )}

              <Link
                className="px-4 py-3"
                to="/contact"
              >
                Contact
              </Link>

            </div>

          </div>
        )}

      </header>
    </>
  );
};

export default Header;