const mongoose = require('mongoose');
require('dotenv').config();

// Sample data
const sampleFlights = [
  {
    from: 'Kathmandu',
    to: 'Pokhara',
    departure: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
    arrival: new Date(Date.now() + 25 * 60 * 60 * 1000), // Tomorrow + 1 hour
    seats: 120,
    price: 150,
    flightNumber: 'FF1001'
  },
  {
    from: 'Kathmandu',
    to: 'Butwal',
    departure: new Date(Date.now() + 48 * 60 * 60 * 1000), // Day after tomorrow
    arrival: new Date(Date.now() + 49 * 60 * 60 * 1000), // Day after tomorrow + 1 hour
    seats: 100,
    price: 120,
    flightNumber: 'FF1002'
  },
  {
    from: 'Pokhara',
    to: 'Kathmandu',
    departure: new Date(Date.now() + 72 * 60 * 60 * 1000), // 3 days from now
    arrival: new Date(Date.now() + 73 * 60 * 60 * 1000), // 3 days + 1 hour
    seats: 110,
    price: 140,
    flightNumber: 'FF1003'
  }
];

const initDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing data
    const Flight = require('../models/Flight');
    const Ticket = require('../models/Ticket');
    
    await Flight.deleteMany({});
    await Ticket.deleteMany({});
    console.log('Cleared existing data');

    // Insert sample flights
    await Flight.insertMany(sampleFlights);
    console.log('Added sample flights');

    console.log('Database initialized successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error initializing database:', error);
    process.exit(1);
  }
};

initDatabase();