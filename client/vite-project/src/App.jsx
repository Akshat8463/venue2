
import React from "react";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import StaffRoute from "./components/StaffRoute";
import UserRoute from "./components/UserRoute";
import StaffDashboardLayout from "./components/StaffDashboardLayout";
import StaffDashboard from "./pages/StaffDashboard";
import StaffBookings from "./pages/StaffBookings";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";

import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";
import Footer from "./components/Footer";

import {
  AuthProvider,
  useAuth,
} from "./context/AuthContext";

import ProtectedRoute from "./context/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

import AdminStaff from "./pages/AdminStaff";

import UserDashboardLayout from "./components/UserDashboardLayout";
import AdminDashboardLayout from "./components/AdminDashboardLayout";

import UserDashboard from "./pages/UserDashboard";
import UserProfile from "./pages/UserProfile";
import MyBookings from "./pages/MyBookings";
import UpcomingBookings from "./pages/UpcomingBookings";
import PastBookings from "./pages/PastBookings";

import AdminDashboard from "./pages/AdminDashboard";
import AdminBookings from "./pages/AdminBookings";
import AdminUsers from "./pages/AdminUsers";
import AdminVenues from "./pages/AdminVenues";
import AdminRevenue from "./pages/AdminRevenue";

import GardenDetails from "./pages/GardenDetails";
import Gardens from "./pages/Gardens";

import Contact from "./components/auth/Contact";

import Resorts from "./pages/Resorts";
import ResortDetails from "./pages/ResortDetails";

import BanquetDetails from "./pages/BanquetDetails";
import Banquets from "./pages/Banquets";

import About from "./components/About";
import ScrollToTop from "./components/ScrollToTop";
import Categories from "./components/Categories";

import BookingSummary from "./pages/BookingSummary";
import BookingSuccess from "./pages/BookingSuccess";

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-12 w-12 border-4 border-[#c2a58b] border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <Router>
      <ScrollToTop />

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">

        <Header />

        <Routes>

          {/* ================= HOME ================= */}

          <Route
            path="/"
            element={
              <>
                <Hero />
                <Services />

                <div id="categories">
                  <Categories />
                </div>
              </>
            }
          />

          <Route
            path="/service"
            element={<Services />}
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />


          {/* ================= USER DASHBOARD ================= */}

          <Route
            path="/dashboard"
            element={
              <UserRoute>
                <UserDashboardLayout />
              </UserRoute>
            }
          >
            <Route
              index
              element={<UserDashboard />}
            />

            <Route
              path="profile"
              element={<UserProfile />}
            />

            <Route
              path="bookings"
              element={<MyBookings />}
            />

            <Route
              path="upcoming"
              element={<UpcomingBookings />}
            />

            <Route
              path="past"
              element={<PastBookings />}
            />
          </Route>


          {/* ================= STAFF DASHBOARD ================= */}

          <Route
            path="/staff"
            element={
              <StaffRoute>
                <StaffDashboardLayout />
              </StaffRoute>
            }
          >
            <Route
              index
              element={<StaffDashboard />}
            />

            <Route
              path="bookings"
              element={<StaffBookings />}
            />
          </Route>


          {/* ================= ADMIN DASHBOARD ================= */}

          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboardLayout />
              </AdminRoute>
            }
          >
            <Route
              index
              element={<AdminDashboard />}
            />

            <Route
              path="bookings"
              element={<AdminBookings />}
            />

            <Route
              path="users"
              element={<AdminUsers />}
            />

            {/* ADMIN STAFF MANAGEMENT */}

            <Route
              path="staff"
              element={<AdminStaff />}
            />

            <Route
              path="venues"
              element={<AdminVenues />}
            />

            <Route
              path="revenue"
              element={<AdminRevenue />}
            />
          </Route>


          {/* ================= VENUES ================= */}

          <Route
            path="/gardens"
            element={
              <ProtectedRoute>
                <Gardens />
              </ProtectedRoute>
            }
          />

          <Route
            path="/gardens/:id"
            element={
              <ProtectedRoute>
                <GardenDetails />
              </ProtectedRoute>
            }
          />

          <Route
            path="/resorts"
            element={
              <ProtectedRoute>
                <Resorts />
              </ProtectedRoute>
            }
          />

          <Route
            path="/resorts/:id"
            element={
              <ProtectedRoute>
                <ResortDetails />
              </ProtectedRoute>
            }
          />

          <Route
            path="/banquets"
            element={
              <ProtectedRoute>
                <Banquets />
              </ProtectedRoute>
            }
          />

          <Route
            path="/banquets/:id"
            element={
              <ProtectedRoute>
                <BanquetDetails />
              </ProtectedRoute>
            }
          />


          {/* ================= BOOKING ================= */}

          <Route
            path="/booking-summary"
            element={
              <ProtectedRoute>
                <BookingSummary />
              </ProtectedRoute>
            }
          />

          <Route
            path="/booking-success"
            element={
              <ProtectedRoute>
                <BookingSuccess />
              </ProtectedRoute>
            }
          />


          {/* ================= AUTH ================= */}

          <Route
            path="/login"
            element={
              user ? (
                <Navigate
                  to={
                    user.role === "admin"
                      ? "/admin"
                      : user.role === "staff"
                      ? "/staff"
                      : "/dashboard"
                  }
                  replace
                />
              ) : (
                <Login />
              )
            }
          />

          <Route
            path="/signup"
            element={
              user ? (
                <Navigate
                  to={
                    user.role === "admin"
                      ? "/admin"
                      : user.role === "staff"
                      ? "/staff"
                      : "/dashboard"
                  }
                  replace
                />
              ) : (
                <Signup />
              )
            }
          />


          {/* ================= FALLBACK ================= */}

          <Route
            path="*"
            element={
              <Navigate
                to="/"
                replace
              />
            }
          />

        </Routes>

        {!["/login", "/signup"].includes(
          window.location.pathname
        ) && <Footer />}

      </div>
    </Router>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
