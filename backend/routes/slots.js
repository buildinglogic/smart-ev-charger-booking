// backend/routes/slots.js
const express = require('express');
const router  = express.Router();
const Slot    = require('../models/Slot');
const auth    = require('../middlewares/auth');
const admin   = require('../middlewares/admin');

// Admin: create a new slot for a station
router.post('/', auth, admin, async (req, res) => {
  try {
    const { stationId, time } = req.body;
    const slot = new Slot({ station: stationId, time });
    await slot.save();
    res.status(201).json(slot);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Public: list all available (unbooked) slots for a station
router.get('/station/:stationId', async (req, res) => {
  try {
    const slots = await Slot.find({ station: req.params.stationId, isBooked: false });
    res.json(slots);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
