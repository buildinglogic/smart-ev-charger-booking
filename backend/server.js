require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");

const app = express();

// Connect to DB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json()); // To parse JSON in request bodies

// Default Route
app.get("/", (req, res) => {
  res.send("🚗 Smart EV API Running");
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

const stationRoutes = require('./routes/stations');
app.use('/api/stations', stationRoutes);

const slotRoutes = require('./routes/slots');
app.use('/api/slots', slotRoutes);

const bookingRoutes = require('./routes/bookings');
app.use('/api/bookings', bookingRoutes);




