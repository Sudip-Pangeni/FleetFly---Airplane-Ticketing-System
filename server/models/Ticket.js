const mongoose = require('mongoose');

const TicketSchema = new mongoose.Schema({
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
  departureDate: {
    type: String,
    required: true
  },
  passengers: {
    type: Number,
    required: true,
    min: 1,
    max: 8
  },
  class: {
    type: String,
    required: true,
    enum: ['economy', 'business', 'first']
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  flightId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Flight',
    required: true
  },
  flightNumber: {
    type: String,
    required: true
  },
  status: {
    type: String,
    default: 'confirmed',
    enum: ['confirmed', 'cancelled']
  },
  bookedAt: {
    type: Date,
    default: Date.now
  },
  email: {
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
  }
}, {
  timestamps: true
});

// Index for better query performance
TicketSchema.index({ email: 1, bookedAt: -1 });

module.exports = mongoose.model('Ticket', TicketSchema);