const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db.js");

dotenv.config();

connectDB();

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

/*
ROUTES
*/

app.use(
  "/api/auth",
  require("./routes/authRoutes")
);

app.use(
  "/api/users",
  require("./routes/userRoutes")
);

app.use(
  "/api/bookings",
  require("./routes/bookingRoutes")
);

app.use(
  "/api/admin",
  require("./routes/adminRoutes")
);
app.use(
  "/api/staff",
  require("./routes/staffRoutes")
);
app.use(
  "/api/venues",
  require("./routes/venueRoutes")
);
/*
HOME
*/

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "YVENUE API is running.",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server Running On Port ${PORT}`
  );
});