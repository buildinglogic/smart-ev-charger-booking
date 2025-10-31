// utils/geocode.js
const axios = require('axios');

async function geocodeAddress(address) {
  try {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&limit=1`;

    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Smart-EV-Charger-App' // Required by Nominatim
      }
    });

    const data = response.data;

    if (!data || data.length === 0) {
      throw new Error('Invalid address');
    }

    return {
      lat: parseFloat(data[0].lat),
      lng: parseFloat(data[0].lon),
    };
  } catch (err) {
    console.error('Geocoding error:', err.message);
    throw new Error('Failed to geocode address');
  }
}

module.exports = geocodeAddress;
