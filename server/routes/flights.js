const express = require('express');
const router = express.Router();
const Flight = require('../models/Flight');

// GET all flights
router.get('/', async (req, res) => {
  try {
    const flights = await Flight.find().sort({ departure: 1 });
    res.json(flights);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET available flights (departing at least 5 minutes from now)
router.get('/available', async (req, res) => {
  try {
    const fiveMinutesFromNow = new Date(Date.now() + 5 * 60 * 1000);
    const flights = await Flight.find({ 
      departure: { $gt: fiveMinutesFromNow } 
    }).sort({ departure: 1 });
    
    res.json(flights);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET single flight
router.get('/:id', async (req, res) => {
  try {
    const flight = await Flight.findById(req.params.id);
    if (!flight) {
      return res.status(404).json({ message: 'Flight not found' });
    }
    res.json(flight);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// CREATE a flight
router.post('/', async (req, res) => {
  try {
    const flight = new Flight(req.body);
    const savedFlight = await flight.save();
    res.status(201).json(savedFlight);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE a flight
router.put('/:id', async (req, res) => {
  try {
    const flight = await Flight.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!flight) {
      return res.status(404).json({ message: 'Flight not found' });
    }
    
    res.json(flight);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE a flight
router.delete('/:id', async (req, res) => {
  try {
    const flight = await Flight.findByIdAndDelete(req.params.id);
    
    if (!flight) {
      return res.status(404).json({ message: 'Flight not found' });
    }
    
    res.json({ message: 'Flight deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;