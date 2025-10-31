// routes/stations.js
const express = require('express');
const router = express.Router();
const Station = require('../models/Station');
const auth = require('../middlewares/auth');
const admin = require('../middlewares/admin');
const geocodeAddress = require('../utils/geocode');

// Add a new station (admin only)
router.post('/', auth, admin, async (req, res) => {
  const { name, address, totalSlots } = req.body;

  try {
    const coordinates = await geocodeAddress(address);

    const newStation = new Station({
      name,
      address,
      coordinates,
      totalSlots
    });

    await newStation.save();
    res.status(201).json(newStation);
  } catch (err) {
    console.error('Error adding station:', err.message);
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
