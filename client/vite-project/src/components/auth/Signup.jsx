import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import signimg from "../../assets/login-bg.jpg"
import axios from "axios";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
        }
      );

    signup(
  response.data.user,
  response.data.token
);

navigate("/dashboard");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Signup failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#151515] text-white flex">

      {/* ================================================= */}
      {/* LEFT IMAGE */}
      {/* ================================================= */}

      <div className="hidden lg:block lg:w-[55%] relative overflow-hidden">

        <img
          src={signimg}
          alt="Signup background"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/25"></div>

        {/* Brand */}
        <div className="absolute top-10 left-12 z-10">
          <h1 className="text-3xl font-bold tracking-[0.25em]">
            YV<span className="font-light">enue</span>
          </h1>

         
        </div>
      </div>


      {/* ================================================= */}
      {/* RIGHT SIGNUP */}
      {/* ================================================= */}

      <div className="w-full lg:w-[45%] min-h-screen flex items-center justify-center px-8 sm:px-12 lg:px-16 xl:px-24 py-10 overflow-y-auto">

        <div className="w-full max-w-[440px]">

          {/* BACK BUTTON */}
          <button
            onClick={() => navigate(-1)}
            className="mb-10 text-gray-400 hover:text-white transition text-3xl font-light"
          >
            ←
          </button>


          {/* LOGO */}
          <div className="mb-12">

            <h1 className="text-4xl font-bold tracking-[0.2em]">
              YV<span className="font-light">enue</span>
            </h1>

           

          </div>


          {/* TITLE */}
          <div className="mb-8">

            <h2 className="text-2xl font-medium tracking-wide">
              CREATE ACCOUNT
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              Create your account to book your perfect venue
            </p>

          </div>


          {/* ERROR */}
          {error && (
            <div className="mb-6 border border-red-500/40 bg-red-500/10 text-red-300 px-4 py-3 text-sm">
              {error}
            </div>
          )}


          {/* ================================================= */}
          {/* FORM */}
          {/* ================================================= */}

          <form onSubmit={handleSubmit}>

            {/* NAME */}
            <div className="mb-6">

              <input
                name="name"
                type="text"
                required
                placeholder="full name"
                value={formData.name}
                onChange={handleChange}
                className="
                  w-full
                  bg-transparent
                  border-0
                  border-b
                  border-gray-500
                  focus:border-white
                  outline-none
                  py-3
                  text-white
                  placeholder-gray-400
                  transition
                "
              />

            </div>


            {/* EMAIL */}
            <div className="mb-6">

              <input
                name="email"
                type="email"
                required
                placeholder="email"
                value={formData.email}
                onChange={handleChange}
                className="
                  w-full
                  bg-transparent
                  border-0
                  border-b
                  border-gray-500
                  focus:border-white
                  outline-none
                  py-3
                  text-white
                  placeholder-gray-400
                  transition
                "
              />

            </div>


            {/* PHONE */}
            <div className="mb-6">

              <input
                name="phone"
                type="tel"
                required
                placeholder="phone number"
                value={formData.phone}
                onChange={handleChange}
                className="
                  w-full
                  bg-transparent
                  border-0
                  border-b
                  border-gray-500
                  focus:border-white
                  outline-none
                  py-3
                  text-white
                  placeholder-gray-400
                  transition
                "
              />

            </div>


            {/* PASSWORD */}
            <div className="mb-6">

              <input
                name="password"
                type="password"
                required
                placeholder="password"
                value={formData.password}
                onChange={handleChange}
                className="
                  w-full
                  bg-transparent
                  border-0
                  border-b
                  border-gray-500
                  focus:border-white
                  outline-none
                  py-3
                  text-white
                  placeholder-gray-400
                  transition
                "
              />

            </div>


            {/* CONFIRM PASSWORD */}
            <div className="mb-3">

              <input
                name="confirmPassword"
                type="password"
                required
                placeholder="confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="
                  w-full
                  bg-transparent
                  border-0
                  border-b
                  border-gray-500
                  focus:border-white
                  outline-none
                  py-3
                  text-white
                  placeholder-gray-400
                  transition
                "
              />

            </div>


            {/* SIGNUP BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="
                w-full
                py-4
                mt-8
                rounded-full
                bg-gray-200
                text-black
                font-medium
                hover:bg-white
                transition
                disabled:opacity-50
                disabled:cursor-not-allowed
              "
            >
              {loading
                ? "Creating Account..."
                : "Sign Up"}
            </button>


            {/* LOGIN LINK */}
            <p className="text-center text-sm text-gray-400 mt-7">

              Already have an account?{" "}

              <Link
                to="/login"
                className="text-white font-medium hover:underline"
              >
                Login
              </Link>

            </p>

          </form>

        </div>

      </div>

    </div>
  );
};

export default Signup;