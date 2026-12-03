
import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/staff";

const AdminStaff = () => {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const getHeaders = () => ({
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  });

  // GET STAFF LIST
  const fetchStaff = async () => {
    try {
      setLoading(true);

      const response = await axios.get(API_URL, {
        headers: getHeaders(),
      });

      if (response.data.success) {
        setStaff(response.data.staff);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load staff."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  // CREATE STAFF
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const response = await axios.post(
        `${API_URL}/create`,
        formData,
        { headers: getHeaders() }
      );

      setSuccess(response.data.message);

      setFormData({
        name: "",
        email: "",
        phone: "",
        password: "",
      });

      await fetchStaff();
    } catch (err) {
      setError(
        err.response?.data?.message || "Staff creation failed."
      );
    } finally {
      setSaving(false);
    }
  };

  // ACTIVATE / DEACTIVATE STAFF
  const toggleStatus = async (id, currentStatus) => {
    try {
      setError("");
      setSuccess("");

      const response = await axios.patch(
        `${API_URL}/${id}/status`,
        { isActive: !currentStatus },
        { headers: getHeaders() }
      );

      setSuccess(response.data.message);
      await fetchStaff();
    } catch (err) {
      setError(
        err.response?.data?.message || "Status update failed."
      );
    }
  };

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Staff Management
        </h1>

        <p className="text-gray-500 mt-2">
          Create and manage your venue staff accounts.
        </p>
      </div>

      {/* MESSAGES */}
      {error && (
        <div className="p-4 rounded-xl bg-red-50 text-red-600">
          {error}
        </div>
      )}

      {success && (
        <div className="p-4 rounded-xl bg-green-50 text-green-700">
          {success}
        </div>
      )}

      {/* CREATE STAFF FORM */}
      <div className="bg-white rounded-2xl border shadow-sm p-6">

        <h2 className="text-xl font-bold mb-6">
          Create New Staff
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-2 gap-5"
        >

          <input
            type="text"
            placeholder="Staff Name"
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
            className="border rounded-xl p-3 outline-none focus:border-gray-700"
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={(e) =>
              setFormData({
                ...formData,
                email: e.target.value,
              })
            }
            className="border rounded-xl p-3 outline-none focus:border-gray-700"
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={(e) =>
              setFormData({
                ...formData,
                phone: e.target.value,
              })
            }
            className="border rounded-xl p-3 outline-none focus:border-gray-700"
            required
          />

          <input
            type="password"
            placeholder="Temporary Password (min 6 characters)"
            value={formData.password}
            onChange={(e) =>
              setFormData({
                ...formData,
                password: e.target.value,
              })
            }
            minLength={6}
            className="border rounded-xl p-3 outline-none focus:border-gray-700"
            required
          />

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={saving}
              className="bg-gray-900 text-white px-8 py-3 rounded-xl hover:bg-gray-700 disabled:opacity-50"
            >
              {saving ? "Creating..." : "+ Create Staff"}
            </button>
          </div>

        </form>
      </div>

      {/* STAFF LIST */}
      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">

        <div className="p-6 border-b flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold">
              All Staff Members
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Total Staff: {staff.length}
            </p>
          </div>

          <button
            onClick={fetchStaff}
            className="px-4 py-2 border rounded-lg hover:bg-gray-50"
          >
            Refresh
          </button>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-gray-50 text-gray-600 text-sm">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Status</th>
                <th className="p-4">Joined</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-500">
                    Loading staff...
                  </td>
                </tr>
              ) : staff.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-500">
                    No staff members found.
                  </td>
                </tr>
              ) : (
                staff.map((member) => (
                  <tr key={member._id} className="border-t">

                    <td className="p-4 font-semibold">
                      {member.name}
                    </td>

                    <td className="p-4 text-gray-600">
                      {member.email}
                    </td>

                    <td className="p-4 text-gray-600">
                      {member.phone}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          member.isActive
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {member.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="p-4 text-gray-500">
                      {new Date(member.createdAt).toLocaleDateString("en-IN")}
                    </td>

                    <td className="p-4">
                      <button
                        onClick={() =>
                          toggleStatus(member._id, member.isActive)
                        }
                        className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                          member.isActive
                            ? "bg-red-50 text-red-600 hover:bg-red-100"
                            : "bg-green-50 text-green-700 hover:bg-green-100"
                        }`}
                      >
                        {member.isActive ? "Deactivate" : "Activate"}
                      </button>
                    </td>

                  </tr>
                ))
              )}
            </tbody>

          </table>
        </div>
      </div>

    </div>
  );
};

export default AdminStaff;
