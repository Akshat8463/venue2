const express = require("express");

const User = require("../models/User");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

const router = express.Router();

// =====================================================
// GET ALL USERS
// =====================================================

router.get(
  "/users",
  protect,
  adminOnly,
  async (req, res) => {
    try {
      const users =
        await User.find()
          .select("-password")
          .sort({
            createdAt: -1,
          });

      res.json({
        success: true,
        users,
      });
    } catch (error) {
      console.log(error);

      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);

// =====================================================
// GET USER COUNT
// =====================================================

router.get(
  "/user-count",
  protect,
  adminOnly,
  async (req, res) => {
    try {
      const totalUsers =
        await User.countDocuments();

      const totalAdmins =
        await User.countDocuments({
          role: "admin",
        });

      const totalNormalUsers =
        await User.countDocuments({
          role: "user",
        });

      res.json({
        success: true,

        totalUsers,
        totalAdmins,
        totalNormalUsers,
      });
    } catch (error) {
      console.log(error);

      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);

module.exports = router;