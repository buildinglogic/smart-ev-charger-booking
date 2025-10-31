// backend/models/Slot.js
const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema({
  station:  { type: mongoose.Schema.Types.ObjectId, ref: 'Station', required: true },
  time:     { type: Date, required: true },
  isBooked: { type: Boolean, default: false }
});

module.exports = mongoose.model('Slot', slotSchema);
