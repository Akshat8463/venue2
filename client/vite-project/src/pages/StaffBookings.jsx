
import React, { useEffect, useState } from "react";

const StaffBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/bookings/admin/all",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load bookings");
      }

      const list = Array.isArray(data)
        ? data
        : data.bookings || data.data || [];

      setBookings(list);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  if (loading) {
    return <div style={{ padding: "30px" }}>Loading bookings...</div>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h2>All Bookings</h2>
      <p>View all customer bookings.</p>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!error && bookings.length === 0 && (
        <p>No bookings found.</p>
      )}

      {bookings.length > 0 && (
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginTop: "20px",
            }}
          >
            <thead>
              <tr>
                {["Customer", "Venue", "Date", "Amount", "Status"].map(
                  (heading) => (
                    <th
                      key={heading}
                      style={{
                        padding: "12px",
                        borderBottom: "1px solid #ddd",
                        textAlign: "left",
                      }}
                    >
                      {heading}
                    </th>
                  )
                )}
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id}>
                  <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                    {booking.userId?.name ||
                      booking.user?.name ||
                      booking.customerName ||
                      booking.name ||
                      "N/A"}
                  </td>

                  <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                    {booking.gardenId?.name ||
                      booking.venue?.name ||
                      booking.gardenName ||
                      booking.venueName ||
                      "N/A"}
                  </td>

                  <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                    {booking.date
                      ? new Date(booking.date).toLocaleDateString()
                      : booking.bookingDate
                      ? new Date(booking.bookingDate).toLocaleDateString()
                      : "N/A"}
                  </td>

                  <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                    ₹{booking.totalAmount ?? booking.amount ?? 0}
                  </td>

                  <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                    {booking.status || "Pending"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StaffBookings;
