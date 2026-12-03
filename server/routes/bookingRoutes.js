
const express = require("express");
const mongoose = require("mongoose");

const Booking = require("../models/Booking");
const Venue = require("../models/Venue");
const User = require("../models/User");

const {
  protect,
  adminOnly,
  allowRoles,
} = require("../middleware/authMiddleware");

const router = express.Router();


// =====================================================
// CREATE BOOKING
// =====================================================

router.post("/create", protect, async (req, res) => {
  try {
    const {
      gardenId,
      gardenName,
      name,
      email,
      phone,
      guests,
      date,
      eventType,
      totalAmount,
      advanceAmount,
      remainingAmount,
    } = req.body;

    if (!gardenId) {
      return res.status(400).json({
        success: false,
        message: "Venue ID is required.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(gardenId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid venue ID.",
      });
    }

    if (!date) {
      return res.status(400).json({
        success: false,
        message: "Booking date is required.",
      });
    }

    const selectedDate = new Date(date);

    if (isNaN(selectedDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking date.",
      });
    }

    const venue = await Venue.findById(gardenId);

    if (!venue) {
      return res.status(404).json({
        success: false,
        message: "Venue not found.",
      });
    }

    const startOfDay = new Date(selectedDate);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(selectedDate);
    endOfDay.setHours(23, 59, 59, 999);

    const existingBooking = await Booking.findOne({
      gardenId: gardenId,

      date: {
        $gte: startOfDay,
        $lte: endOfDay,
      },

      status: {
        $in: ["Pending", "Confirmed"],
      },
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: "This date is already booked for this venue.",
      });
    }

    const booking = await Booking.create({
      userId: req.user._id,

      gardenId: gardenId,

      gardenName: gardenName || venue.name,

      name: name || req.user.name,

      email: (email || req.user.email)
        .toLowerCase()
        .trim(),

      phone: phone || req.user.phone,

      guests: Number(guests) || 0,

      date: selectedDate,

      eventType: eventType || "Wedding",

      totalAmount: Number(totalAmount) || 0,

      advanceAmount: Number(advanceAmount) || 0,

      remainingAmount: Number(remainingAmount) || 0,

      status: "Pending",
    });

    res.status(201).json({
      success: true,
      message: "Booking created successfully.",
      booking,
    });

  } catch (error) {
    console.log("Create booking error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


// =====================================================
// GET BOOKED DATES
// =====================================================

router.get("/calendar/:gardenId", async (req, res) => {
  try {
    const { gardenId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(gardenId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid venue ID.",
      });
    }

    const bookings = await Booking.find({
      gardenId: gardenId,

      status: {
        $in: ["Pending", "Confirmed"],
      },
    });

    const bookedDates = bookings.map((booking) => {
      const date = new Date(booking.date);

      return date.toISOString().split("T")[0];
    });

    res.json({
      success: true,
      bookedDates,
    });

  } catch (error) {
    console.log("Calendar error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


// =====================================================
// GET MY BOOKINGS
// =====================================================

router.get("/my-bookings", protect, async (req, res) => {
  try {
    const bookings = await Booking.find({
      userId: req.user._id,
    })
      .populate(
        "gardenId",
        "name type location image price capacity"
      )
      .sort({
        date: -1,
      });

    res.json({
      success: true,
      bookings,
    });

  } catch (error) {
    console.log("My bookings error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


// =====================================================
// ADMIN - GET ALL BOOKINGS
// =====================================================

router.get("/admin/all", protect, allowRoles("admin", "staff"),
  async (req, res) => {
    try {
      const bookings = await Booking.find()
        .populate(
          "userId",
          "name email phone role"
        )
        .populate(
          "gardenId",
          "name type location image price capacity"
        )
        .sort({
          createdAt: -1,
        });

      res.json({
        success: true,
        bookings,
      });

    } catch (error) {
      console.log("Admin all bookings error:", error);

      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);


// =====================================================
// ADMIN - UPDATE BOOKING STATUS
// =====================================================

router.patch(
  "/admin/:id/status",
  protect,
  adminOnly,
  async (req, res) => {
    try {
      const { status } = req.body;

      const allowedStatuses = [
        "Pending",
        "Confirmed",
        "Cancelled",
        "Completed",
      ];

      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking status.",
        });
      }

      const booking = await Booking.findById(
        req.params.id
      );

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: "Booking not found.",
        });
      }

      booking.status = status;

      await booking.save();

      res.json({
        success: true,
        message: "Booking status updated successfully.",
        booking,
      });

    } catch (error) {
      console.log(
        "Update booking status error:",
        error
      );

      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);


// =====================================================
// ADMIN - DASHBOARD STATS
// =====================================================

router.get(
  "/admin/stats",
 protect,
allowRoles("admin", "staff"),
  async (req, res) => {
    try {

      // -----------------------------------------------
      // TOTAL USERS
      // Admin ko count nahi karenge
      // -----------------------------------------------

      const totalUsers = await User.countDocuments({
        role: "user",
      });


      // -----------------------------------------------
      // TOTAL BOOKINGS
      // -----------------------------------------------

      const totalBookings =
        await Booking.countDocuments();


      // -----------------------------------------------
      // PENDING BOOKINGS
      // -----------------------------------------------

      const pendingBookings =
        await Booking.countDocuments({
          status: "Pending",
        });


      // -----------------------------------------------
      // CONFIRMED BOOKINGS
      // -----------------------------------------------

      const confirmedBookings =
        await Booking.countDocuments({
          status: "Confirmed",
        });


      // -----------------------------------------------
      // CANCELLED BOOKINGS
      // -----------------------------------------------

      const cancelledBookings =
        await Booking.countDocuments({
          status: "Cancelled",
        });


      // -----------------------------------------------
      // COMPLETED BOOKINGS
      // -----------------------------------------------

      const completedBookings =
        await Booking.countDocuments({
          status: "Completed",
        });


      // -----------------------------------------------
      // REVENUE
      //
      // Confirmed + Completed bookings ka
      // totalAmount revenue me count hoga
      // -----------------------------------------------

      const revenueData =
        await Booking.aggregate([
          {
            $match: {
              status: {
                $in: [
                  "Confirmed",
                  "Completed",
                ],
              },
            },
          },

          {
            $group: {
              _id: null,

              revenue: {
                $sum: "$totalAmount",
              },
            },
          },
        ]);


      const revenue =
        revenueData.length > 0
          ? revenueData[0].revenue
          : 0;


      // -----------------------------------------------
      // SEND RESPONSE
      // -----------------------------------------------

      res.json({
        success: true,

        stats: {
          totalUsers,
          totalBookings,
          pendingBookings,
          confirmedBookings,
          cancelledBookings,
          completedBookings,
          revenue,
        },
      });

    } catch (error) {

      console.log(
        "Admin stats error:",
        error
      );

      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);


module.exports = router;