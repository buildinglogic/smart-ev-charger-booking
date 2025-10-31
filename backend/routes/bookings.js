// backend/routes/bookings.js
const express = require('express');
const router  = express.Router();
const Booking = require('../models/Booking');
const Slot    = require('../models/Slot');
const auth    = require('../middlewares/auth');
const admin   = require('../middlewares/admin');

// Create a new booking (user)
router.post('/', auth, async (req, res) => {
  try {
    const { stationId, slotId } = req.body;
    // Ensure slot is still available
    const slot = await Slot.findById(slotId);
    if (!slot || slot.isBooked) {
      return res.status(400).json({ message: 'Slot not available' });
    }
    // Mark slot as booked
    slot.isBooked = true;
    await slot.save();
    // Save booking
    const booking = new Booking({
      user: req.user.userId,
      station: stationId,
      slot: slotId
    });
    await booking.save();
    res.status(201).json(booking);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get current user's bookings
router.get('/my', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.userId })
                                  .populate('station')
                                  .populate('slot');
    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: get all bookings
router.get('/', auth, admin, async (req, res) => {
  try {
    const bookings = await Booking.find()
                                  .populate('user', 'name email')
                                  .populate('station')
                                  .populate('slot');
    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
