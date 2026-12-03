require("dotenv").config();

const mongoose = require("mongoose");

const Booking = require("../models/Booking");
const User = require("../models/User");

const migrateBookings = async () => {
  try {
    /*
    CONNECT DATABASE
    */

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected.");

    /*
    FIND OLD BOOKINGS
    */

    const bookings = await Booking.find({
      $or: [
        {
          userId: {
            $exists: false,
          },
        },
        {
          userId: null,
        },
      ],
    });

    console.log(
      `Found ${bookings.length} old bookings.`
    );

    let updated = 0;
    let notFound = 0;

    /*
    MATCH BOOKING EMAIL WITH USER EMAIL
    */

    for (const booking of bookings) {
      if (!booking.email) {
        notFound++;
        continue;
      }

      const email = booking.email
        .toLowerCase()
        .trim();

      const user = await User.findOne({
        email,
      });

      if (!user) {
        console.log(
          `User not found for booking: ${email}`
        );

        notFound++;

        continue;
      }

      booking.userId = user._id;

      await booking.save();

      updated++;

      console.log(
        `Updated booking ${booking._id} -> ${user.email}`
      );
    }

    console.log("--------------------------------");
    console.log("Migration completed.");
    console.log(`Updated: ${updated}`);
    console.log(`Not found: ${notFound}`);
    console.log("--------------------------------");

    await mongoose.disconnect();

    process.exit(0);
  } catch (error) {
    console.error(
      "Migration error:",
      error
    );

    process.exit(1);
  }
};

migrateBookings();