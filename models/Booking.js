const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  pnr:       { type: String, required: true, unique: true },   // e.g. “PNR1234567”
  trainId:   { type: mongoose.Schema.Types.ObjectId, ref: 'Train', required: true },
  userName:  { type: String, required: true },                 // keep simple for now
  travelDate:{ type: String, required: true },                 // "2025‑07‑12"
  travelClass:{ type: String, enum: ['SL','AC1','AC2','AC3'], required: true },
  seatNumber:{ type: Number, required: true },                 // auto‑assigned
  fare:      { type: Number, required: true },
  status:    { type: String, enum: ['CONFIRMED','CANCELLED'], default: 'CONFIRMED' },
  bookedAt:  { type: Date, default: Date.now },
  user:      { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  isCancelled: { type: Boolean, default: false }

});

module.exports = mongoose.model('Booking', bookingSchema);
