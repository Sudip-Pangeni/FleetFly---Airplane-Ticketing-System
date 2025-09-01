const mongoose = require('mongoose');
const fs = require('fs');
require('dotenv').config();

const backupDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    const Flight = require('../models/Flight');
    const Ticket = require('../models/Ticket');
    
    const flights = await Flight.find({});
    const tickets = await Ticket.find({});
    
    const backupData = {
      timestamp: new Date().toISOString(),
      flights: flights,
      tickets: tickets
    };
    
    const backupDir = './backups';
    if (!fs.existsSync(backupDir)) {
      fs.mkdirSync(backupDir);
    }
    
    const backupFile = `${backupDir}/backup-${new Date().toISOString().replace(/:/g, '-')}.json`;
    fs.writeFileSync(backupFile, JSON.stringify(backupData, null, 2));
    
    console.log(`Backup created: ${backupFile}`);
    process.exit(0);
  } catch (error) {
    console.error('Backup failed:', error);
    process.exit(1);
  }
};

backupDatabase();