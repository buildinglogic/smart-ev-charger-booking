// backend/models/Booking.js
const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  station:  { type: mongoose.Schema.Types.ObjectId, ref: 'Station', required: true },
  slot:     { type: mongoose.Schema.Types.ObjectId, ref: 'Slot', required: true },
  status:   { type: String, enum: ['booked','charging','completed'], default: 'booked' },
  createdAt:{ type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', bookingSchema);
