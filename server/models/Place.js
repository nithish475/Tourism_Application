const mongoose = require('mongoose');

const PlaceSchema = new mongoose.Schema({
  name: String,
  state: String,
  district: String,
  category: String, // e.g., Temple, Beach, Park
  description: String,
  images: [String],
  location: String, // optional: a Google Maps link or coordinates
});

module.exports = mongoose.model('Place', PlaceSchema);
