const mongoose = require('mongoose');

const equipmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, enum: ['cardio', 'strength', 'flexibility', 'free weights', 'other'], default: 'other' },
  quantity: { type: Number, default: 1 },
  condition: { type: String, enum: ['excellent', 'good', 'fair', 'needs repair'], default: 'good' },
  purchaseDate: { type: Date },
  lastMaintenance: { type: Date },
  notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Equipment', equipmentSchema);
