import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const BookingSummary = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { garden, bookingData } = location.state || {};

  /*
  ================================================
  CHECK BOOKING DATA
  ================================================
  */

  if (!garden || !bookingData) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl">
        No Booking Data Found
      </div>
    );
  }

  /*
  ================================================
  GET VENUE PRICE
  ================================================
  */

  const getPriceNumber = (price) => {
    if (!price) return 0;

    const numericPrice = String(price).replace(
      /[^0-9]/g,
      ""
    );

    return Number(numericPrice) || 0;
  };

  const totalAmount = getPriceNumber(
    garden.price
  );

  /*
  ================================================
  PAYMENT CALCULATION
  ================================================
  */

  const advanceAmount = Math.round(
    totalAmount * 0.05
  );

  const remainingAmount =
    totalAmount - advanceAmount;

  /*
  ================================================
  CONFIRM BOOKING
  ================================================
  */

  const handleConfirmBooking = async () => {
    try {
      /*
      --------------------------------------------
      GET TOKEN
      --------------------------------------------
      */

      const token =
        localStorage.getItem("token");

      if (!token) {
        alert(
          "Please login before booking."
        );

        return;
      }

      /*
      --------------------------------------------
      CHECK VENUE ID
      --------------------------------------------
      */

      if (!garden._id) {
        alert(
          "Venue ID is missing."
        );

        console.log(
          "Garden object:",
          garden
        );

        return;
      }

      /*
      --------------------------------------------
      REQUEST DATA
      --------------------------------------------
      */

      const bookingPayload = {
        gardenId: garden._id,

        gardenName: garden.name,

        totalAmount,

        advanceAmount,

        remainingAmount,

        ...bookingData,
      };

      console.log(
        "Booking Payload:",
        bookingPayload
      );

      /*
      --------------------------------------------
      API REQUEST
      --------------------------------------------
      */

      const response = await axios.post(
        "http://localhost:5000/api/bookings/create",

        bookingPayload,

        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(
        "Booking Response:",
        response.data
      );

      /*
      --------------------------------------------
      SUCCESS
      --------------------------------------------
      */

      if (response.data.success) {
        navigate(
          "/booking-success",
          {
            state: {
              garden,

              bookingData,

              totalAmount,

              advanceAmount,

              remainingAmount,

              booking:
                response.data.booking,
            },
          }
        );
      }
    } catch (error) {
      console.log(
        "Booking Error:",
        error.response?.data ||
          error.message
      );

      alert(
        error.response?.data?.message ||
          "Booking Failed"
      );
    }
  };

  /*
  ================================================
  UI
  ================================================
  */

  return (
    <div className="min-h-screen bg-gray-100 pt-32 px-6 pb-10">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-8">

        {/* PAGE TITLE */}

        <h1 className="text-4xl font-bold mb-8">
          Booking Summary
        </h1>

        <div className="grid md:grid-cols-2 gap-10">

          {/* =====================================
              CUSTOMER DETAILS
          ====================================== */}

          <div>
            <h2 className="text-2xl font-semibold mb-5">
              Customer Details
            </h2>

            <div className="space-y-3 text-gray-700">

              <p>
                <b>Name:</b>{" "}
                {bookingData.name}
              </p>

              <p>
                <b>Email:</b>{" "}
                {bookingData.email}
              </p>

              <p>
                <b>Phone:</b>{" "}
                {bookingData.phone}
              </p>

              <p>
                <b>Date:</b>{" "}
                {bookingData.date}
              </p>

              <p>
                <b>Guests:</b>{" "}
                {bookingData.guests}
              </p>

              <p>
                <b>Event:</b>{" "}
                {bookingData.eventType}
              </p>

            </div>
          </div>

          {/* =====================================
              VENUE DETAILS
          ====================================== */}

          <div>

            <h2 className="text-2xl font-semibold mb-5">
              Venue Details
            </h2>

            <img
              src={garden.image}
              alt={garden.name}
              className="rounded-lg h-56 w-full object-cover mb-4"
            />

            <div className="space-y-2 text-gray-700">

              <p>
                <b>Venue:</b>{" "}
                {garden.name}
              </p>

              <p>
                <b>Location:</b>{" "}
                {garden.location}
              </p>

              <p>
                <b>Capacity:</b>{" "}
                {garden.capacity}
              </p>

              {garden.rooms > 0 && (
                <p>
                  <b>Rooms:</b>{" "}
                  {garden.rooms}
                </p>
              )}

              {garden.parking && (
                <p>
                  <b>Parking:</b>{" "}
                  {garden.parking}
                </p>
              )}

            </div>
          </div>

        </div>

        {/* =======================================
            PAYMENT SUMMARY
        ======================================== */}

        <div className="border-t mt-8 pt-8">

          <h2 className="text-2xl font-bold mb-5">
            Payment Summary
          </h2>

          <div className="space-y-3 text-lg">

            <p>
              Total Venue Cost:

              <span className="font-bold ml-2">
                ₹
                {totalAmount.toLocaleString()}
              </span>
            </p>

            <p className="text-green-600 font-semibold">
              Advance Payment (5%):

              <span className="ml-2">
                ₹
                {advanceAmount.toLocaleString()}
              </span>
            </p>

            <p>
              Remaining Amount:

              <span className="font-bold ml-2">
                ₹
                {remainingAmount.toLocaleString()}
              </span>
            </p>

          </div>

          {/* =====================================
              CONFIRM BUTTON
          ====================================== */}

          <button
            onClick={handleConfirmBooking}
            className="w-full mt-8 bg-[#c2a58b] text-white py-4 rounded-lg text-lg font-semibold hover:bg-[#b39276] transition"
          >
            Confirm Booking
          </button>

        </div>

      </div>
    </div>
  );
};

export default BookingSummary;