
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// =====================================
// AUTHENTICATION
// =====================================

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authorization token missing or invalid.",
      });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Token missing.",
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    const user = await User.findById(decoded.id).select("-password");

    if (!user || user.isActive === false) {
      return res.status(401).json({
        success: false,
        message: "Account not found or deactivated.",
      });
    }

    // Role is always taken from database
    req.user = user;

    next();

  } catch (error) {
    console.log("Auth middleware error:", error.message);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token.",
    });
  }
};

// =====================================
// ROLE-BASED ACCESS
// =====================================

const allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated.",
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to access this resource.",
      });
    }

    next();
  };
};

// =====================================
// ADMIN ONLY
// =====================================

const adminOnly = allowRoles("admin");

// =====================================
// STAFF ONLY
// =====================================

const staffOnly = allowRoles("staff");

module.exports = {
  protect,
  adminOnly,
  staffOnly,
  allowRoles,
};
