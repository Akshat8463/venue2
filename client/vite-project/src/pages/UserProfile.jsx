import React, {
  useState,
} from "react";

import axios from "axios";

import { useAuth } from "../context/AuthContext";

const UserProfile = () => {
  const {
    user,
    login,
  } = useAuth();

  const [name, setName] =
    useState(user?.name || "");

  const [phone, setPhone] =
    useState(user?.phone || "");

  const [loading, setLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const token =
        localStorage.getItem(
          "token"
        );

      const response =
        await axios.put(
          "http://localhost:5000/api/users/profile",
          {
            name,
            phone,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

      if (
        response.data.success
      ) {
        login(
          response.data.user,
          token
        );

        setMessage(
          "Profile updated successfully."
        );
      }
    } catch (error) {
      setMessage(
        error.response?.data
          ?.message ||
          "Profile update failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>

      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        My Profile
      </h1>

      <p className="text-gray-500 mb-8">
        Manage your account information.
      </p>

      <div className="bg-white rounded-2xl shadow-sm border p-8 max-w-2xl">

        {message && (
          <div className="bg-green-50 text-green-700 border border-green-200 rounded-lg p-3 mb-6">
            {message}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <div>
            <label className="block font-semibold mb-2">
              Full Name
            </label>

            <input
              value={name}
              onChange={(e) =>
                setName(
                  e.target.value
                )
              }
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#c2a58b]"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Email
            </label>

            <input
              value={user?.email || ""}
              disabled
              className="w-full border rounded-lg px-4 py-3 bg-gray-100 text-gray-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Phone
            </label>

            <input
              value={phone}
              onChange={(e) =>
                setPhone(
                  e.target.value
                )
              }
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#c2a58b]"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Account Type
            </label>

            <input
              value={
                user?.role
              }
              disabled
              className="w-full border rounded-lg px-4 py-3 bg-gray-100 capitalize"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-[#c2a58b] hover:bg-[#b39276] text-white px-6 py-3 rounded-lg font-semibold"
          >
            {loading
              ? "Saving..."
              : "Save Changes"}
          </button>

        </form>

      </div>

    </div>
  );
};

export default UserProfile;