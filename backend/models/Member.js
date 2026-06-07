const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  membershipType: { type: String, enum: ['basic', 'standard', 'premium'], default: 'basic' },
  membershipStart: { type: Date, default: Date.now },
  membershipEnd: { type: Date },
  status: { type: String, enum: ['active', 'inactive', 'suspended'], default: 'active' },
  age: { type: Number },
  notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Member', memberSchema);
