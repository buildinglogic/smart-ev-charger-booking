// backend/models/Station.js
const mongoose = require('mongoose');

const stationSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  address:  { type: String, required: true },
  coordinates: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  totalSlots: { type: Number, default: 0 },
});

module.exports = mongoose.model('Station', stationSchema);
