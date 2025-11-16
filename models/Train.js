const mongoose = require('mongoose');

const trainSchema = new mongoose.Schema({
  trainNumber: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  source: { type: String, required: true },
  destination: { type: String, required: true },
  departureTime: { type: String, required: true },
  arrivalTime: { type: String, required: true },
  date: { type: String, required: true }, // for now, store as string (e.g. "2025-07-10")


  classSeats: {
    SL: {
      total: { type: Number, default: 72 },
      booked: { type: [Number], default: [] }
    },
    AC1: {
      total: { type: Number, default: 18 },
      booked: { type: [Number], default: [] }
    },
    AC2: {
      total: { type: Number, default: 36 },
      booked: { type: [Number], default: [] }
    },
    AC3: {
      total: { type: Number, default: 64 },
      booked: { type: [Number], default: [] }
    }
  }
});

module.exports = mongoose.model('Train', trainSchema);
