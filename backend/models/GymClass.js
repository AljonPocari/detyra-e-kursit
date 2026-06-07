const mongoose = require('mongoose');

const gymClassSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  trainer: { type: String, required: true },
  schedule: { type: String, required: true }, // e.g. "Monday 09:00-10:00"
  capacity: { type: Number, default: 20 },
  enrolled: { type: Number, default: 0 },
  category: { type: String, enum: ['yoga', 'cardio', 'strength', 'pilates', 'hiit', 'boxing', 'other'], default: 'other' },
  duration: { type: Number, default: 60 } // minutes
}, { timestamps: true });

module.exports = mongoose.model('GymClass', gymClassSchema);
