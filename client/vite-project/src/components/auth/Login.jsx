import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import loginimg from "../../assets/login-bg.jpg"
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../components/auth/firebase";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  // EMAIL LOGIN
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email: formData.email,
          password: formData.password,
        }
      );

      login(
  response.data.user,
  response.data.token
);

const role = response.data.user.role;

if (role === "admin") {
  navigate("/admin");
} else if (role === "staff") {
  navigate("/staff");
} else {
  navigate("/dashboard");
}
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  // GOOGLE LOGIN
  const handleGoogleLogin = async () => {
    try {
      setError("");

      const result = await signInWithPopup(auth, provider);

      const user = {
        name: result.user.displayName,
        email: result.user.email,
      };

      login(user, "google-token");
      navigate("/");
    } catch (err) {
      setError("Google login failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#151515] text-white flex">

      {/* ================= LEFT IMAGE ================= */}
      <div className="hidden lg:block lg:w-[55%] relative overflow-hidden">

        {/* IMAGE */}
        <img
          src={loginimg}
          alt="Login background"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/25"></div>

        {/* OPTIONAL BRAND */}
        <div className="absolute top-10 left-12 z-10">
          <h1 className="text-3xl font-bold tracking-[0.25em]">
            YV<span className="font-light">enue</span>
          </h1>

          
        </div>
      </div>

      {/* ================= RIGHT LOGIN ================= */}
      <div className="w-full lg:w-[45%] min-h-screen flex items-center justify-center px-8 sm:px-12 lg:px-16 xl:px-24">

        <div className="w-full max-w-[440px]">

          {/* BACK BUTTON */}
          <button
            onClick={() => navigate(-1)}
            className="mb-16 text-gray-400 hover:text-white transition text-3xl font-light"
          >
            ←
          </button>

          {/* LOGO */}
          <div className="mb-16">
            <h1 className="text-4xl font-bold tracking-[0.2em]">
              YV<span className="font-light">enue</span>
            </h1>

          
          </div>

          {/* TITLE */}
          <div className="mb-10">
            <h2 className="text-2xl font-medium tracking-wide">
              LOGIN PAGE
            </h2>
          </div>

          {/* ERROR */}
          {error && (
            <div className="mb-6 border border-red-500/40 bg-red-500/10 text-red-300 px-4 py-3 text-sm">
              {error}
            </div>
          )}

          {/* FORM */}
          <form onSubmit={handleSubmit}>

            {/* EMAIL */}
            <div className="mb-7">
              <input
                type="email"
                placeholder="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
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
                required
              />
            </div>

            {/* PASSWORD */}
            <div className="mb-2">
              <input
                type="password"
                placeholder="password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    password: e.target.value,
                  })
                }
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
                required
              />
            </div>

            {/* FORGOT PASSWORD */}
            {/* <div className="flex justify-end mb-8">
              <Link
                to="/forgot-password"
                className="text-sm text-gray-400 hover:text-white transition flex items-center gap-2"
              >
                forgot password
                <span className="text-lg">→</span>
              </Link>
            </div> */}

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="
                w-full
                py-4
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
              {loading ? "Signing In..." : "Login"}
            </button>

          </form>

          {/* SIGNUP */}
          <p className="text-center text-sm text-gray-400 mt-7">
            Don't have an account,{" "}
            <Link
              to="/signup"
              className="text-white font-medium hover:underline"
            >
              Register here now
            </Link>
          </p>

          {/* SOCIAL LOGIN */}
          <div className="mt-7">
{/* 
            <p className="text-center text-sm text-gray-400 mb-5">
              or Login with Social Accounts
            </p> */}

            {/* <div className="flex justify-center">

              <button
                onClick={handleGoogleLogin}
                type="button"
                title="Continue with Google"
                className="
                  w-12
                  h-12
                  rounded-full
                  flex
                  items-center
                  justify-center
                  bg-white
                  hover:scale-105
                  transition
                "
              >
                <span className="text-xl font-bold">
                  G
                </span>
              </button>

            </div> */}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;