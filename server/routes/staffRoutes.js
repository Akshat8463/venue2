
const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("../models/User");
const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

const router = express.Router();

// =====================================
// GET ALL STAFF
// GET /api/staff
// =====================================

router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const staff = await User.find({
      role: "staff",
    })
      .select("-password")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      staff,
    });
  } catch (error) {
    console.log("Get staff error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// =====================================
// CREATE STAFF
// POST /api/staff/create
// =====================================

router.post("/create", protect, adminOnly, async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters.",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const staff = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      password: hashedPassword,
      role: "staff",
      isActive: true,
    });

    res.status(201).json({
      success: true,
      message: "Staff account created successfully.",
      staff: {
        _id: staff._id,
        name: staff.name,
        email: staff.email,
        phone: staff.phone,
        role: staff.role,
        isActive: staff.isActive,
        createdAt: staff.createdAt,
      },
    });
  } catch (error) {
    console.log("Create staff error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// =====================================
// ACTIVATE / DEACTIVATE STAFF
// PATCH /api/staff/:id/status
// =====================================

router.patch("/:id/status", protect, adminOnly, async (req, res) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid staff ID.",
      });
    }

    if (typeof isActive !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isActive must be true or false.",
      });
    }

    const staff = await User.findOne({
      _id: id,
      role: "staff",
    });

    if (!staff) {
      return res.status(404).json({
        success: false,
        message: "Staff not found.",
      });
    }

    staff.isActive = isActive;
    await staff.save();

    res.json({
      success: true,
      message: isActive
        ? "Staff account activated."
        : "Staff account deactivated.",
      staff: {
        _id: staff._id,
        name: staff.name,
        email: staff.email,
        phone: staff.phone,
        role: staff.role,
        isActive: staff.isActive,
      },
    });
  } catch (error) {
    console.log("Update staff status error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
