const mongoose = require('mongoose');

const FlightSchema = new mongoose.Schema({
  from: {
    type: String,
    required: true,
    trim: true
  },
  to: {
    type: String,
    required: true,
    trim: true
  },
  departure: {
    type: Date,
    required: true
  },
  arrival: {
    type: Date,
    required: true
  },
  seats: {
    type: Number,
    required: true,
    min: 1
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  flightNumber: {
    type: String,
    required: true,
    trim: true
  },
  createdBy: {
    type: String,
    default: 'admin'
  }
}, {
  timestamps: true
});

// Index for better query performance
FlightSchema.index({ from: 1, to: 1, departure: 1 });

module.exports = mongoose.model('Flight', FlightSchema);