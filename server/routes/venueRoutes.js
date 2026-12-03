const express = require("express");

const Venue = require("../models/Venue");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

const router = express.Router();

/*
==================================================
GET ALL VENUES
==================================================
*/

router.get("/", async (req, res) => {
  try {
    const venues = await Venue.find({
      isActive: true,
    }).sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      venues,
    });
  } catch (error) {
    console.log("Get venues error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/*
==================================================
GET VENUES BY TYPE
==================================================
*/

router.get("/type/:type", async (req, res) => {
  try {
    const { type } = req.params;

    const allowedTypes = [
      "garden",
      "resort",
      "banquet",
    ];

    if (!allowedTypes.includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Invalid venue type.",
      });
    }

    const venues = await Venue.find({
      type,
      isActive: true,
    }).sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      venues,
    });
  } catch (error) {
    console.log("Get venues by type error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/*
==================================================
GET SINGLE VENUE
==================================================
*/

router.get("/:id", async (req, res) => {
  try {
    const venue = await Venue.findById(
      req.params.id
    );

    if (!venue) {
      return res.status(404).json({
        success: false,
        message: "Venue not found.",
      });
    }

    res.json({
      success: true,
      venue,
    });
  } catch (error) {
    console.log("Get single venue error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/*
==================================================
ADMIN - ADD VENUE
==================================================
*/

router.post(
  "/admin/create",
  protect,
  adminOnly,
  async (req, res) => {
    try {
      const {
        name,
        type,
        location,
        price,
        capacity,
        rooms,
        halls,
        parking,
        latitude,
        longitude,
        rating,
        bookings,
        image,
        gallery,
        description,
        highlights,
        nearby,
      } = req.body;

      if (
        !name ||
        !type ||
        !location ||
        !price ||
        !capacity ||
        !image
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Name, type, location, price, capacity and image are required.",
        });
      }

      const allowedTypes = [
        "garden",
        "resort",
        "banquet",
      ];

      if (!allowedTypes.includes(type)) {
        return res.status(400).json({
          success: false,
          message: "Invalid venue type.",
        });
      }

      const venue = await Venue.create({
        name,
        type,
        location,
        price,
        capacity,
        rooms: Number(rooms) || 0,
        halls: Number(halls) || 0,
        parking: parking || "",
        latitude: Number(latitude) || 0,
        longitude: Number(longitude) || 0,
        rating: Number(rating) || 0,
        bookings: Number(bookings) || 0,
        image,
        gallery: Array.isArray(gallery)
          ? gallery
          : [],
        description: description || "",
        highlights: Array.isArray(highlights)
          ? highlights
          : [],
        nearby: Array.isArray(nearby)
          ? nearby
          : [],
        isActive: true,
      });

      res.status(201).json({
        success: true,
        message: "Venue added successfully.",
        venue,
      });
    } catch (error) {
      console.log("Create venue error:", error);

      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);

/*
==================================================
ADMIN - UPDATE VENUE
==================================================
*/

router.put(
  "/admin/:id",
  protect,
  adminOnly,
  async (req, res) => {
    try {
      const venue = await Venue.findById(
        req.params.id
      );

      if (!venue) {
        return res.status(404).json({
          success: false,
          message: "Venue not found.",
        });
      }

      const {
        name,
        type,
        location,
        price,
        capacity,
        rooms,
        halls,
        parking,
        latitude,
        longitude,
        rating,
        bookings,
        image,
        gallery,
        description,
        highlights,
        nearby,
      } = req.body;

      if (type) {
        const allowedTypes = [
          "garden",
          "resort",
          "banquet",
        ];

        if (!allowedTypes.includes(type)) {
          return res.status(400).json({
            success: false,
            message: "Invalid venue type.",
          });
        }

        venue.type = type;
      }

      if (name !== undefined)
        venue.name = name;

      if (location !== undefined)
        venue.location = location;

      if (price !== undefined)
        venue.price = price;

      if (capacity !== undefined)
        venue.capacity = capacity;

      if (rooms !== undefined)
        venue.rooms = Number(rooms) || 0;

      if (halls !== undefined)
        venue.halls = Number(halls) || 0;

      if (parking !== undefined)
        venue.parking = parking;

      if (latitude !== undefined)
        venue.latitude = Number(latitude) || 0;

      if (longitude !== undefined)
        venue.longitude =
          Number(longitude) || 0;

      if (rating !== undefined)
        venue.rating = Number(rating) || 0;

      if (bookings !== undefined)
        venue.bookings =
          Number(bookings) || 0;

      if (image !== undefined)
        venue.image = image;

      if (gallery !== undefined)
        venue.gallery = Array.isArray(gallery)
          ? gallery
          : [];

      if (description !== undefined)
        venue.description = description;

      if (highlights !== undefined)
        venue.highlights =
          Array.isArray(highlights)
            ? highlights
            : [];

      if (nearby !== undefined)
        venue.nearby = Array.isArray(nearby)
          ? nearby
          : [];

      await venue.save();

      res.json({
        success: true,
        message: "Venue updated successfully.",
        venue,
      });
    } catch (error) {
      console.log("Update venue error:", error);

      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);

/*
==================================================
ADMIN - DELETE VENUE
==================================================
*/

router.delete(
  "/admin/:id",
  protect,
  adminOnly,
  async (req, res) => {
    try {
      const venue = await Venue.findById(
        req.params.id
      );

      if (!venue) {
        return res.status(404).json({
          success: false,
          message: "Venue not found.",
        });
      }

      await Venue.findByIdAndDelete(
        req.params.id
      );

      res.json({
        success: true,
        message: "Venue deleted successfully.",
      });
    } catch (error) {
      console.log("Delete venue error:", error);

      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);

module.exports = router;