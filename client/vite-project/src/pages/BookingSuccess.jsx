import React from "react";
import { Link, useLocation } from "react-router-dom";

const BookingSuccess = () => {
  const location = useLocation();

  const data = location.state;

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center px-6">

      <div className="bg-white p-10 rounded-xl shadow-lg max-w-xl w-full text-center">

        <div className="text-6xl mb-5">
          🎉
        </div>

        <h1 className="text-4xl font-bold mb-4">
          Booking Confirmed
        </h1>

        <p className="text-gray-600 mb-8">
          Your booking request has been submitted successfully.
        </p>

        {data && (
          <div className="bg-gray-50 rounded-lg p-5 text-left mb-6">

            <p><b>Venue:</b> {data.garden.name}</p>

            <p><b>Name:</b> {data.bookingData.name}</p>

            <p>
              <b>Advance Amount:</b>
              ₹{data.advanceAmount.toLocaleString()}
            </p>

          </div>
        )}

        <Link
          to="/"
          className="inline-block bg-[#c2a58b] text-white px-8 py-3 rounded-lg"
        >
          Go To Home
        </Link>

      </div>

    </div>
  );
};

export default BookingSuccess;