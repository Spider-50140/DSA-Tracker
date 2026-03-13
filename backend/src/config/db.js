const mongoose = require("mongoose");
const envVars = require("./env");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(envVars.mongoUri, { serverSelectionTimeoutMS: 2000 });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log(`Error connecting to MongoDB: ${error.message}`);
    if (envVars.nodeEnv === 'development') {
      console.log('Starting in-memory MongoDB server as fallback...');
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongoServer = await MongoMemoryServer.create();
      const mongoUri = mongoServer.getUri();
      const conn = await mongoose.connect(mongoUri);
      console.log(`In-memory MongoDB Connected: ${conn.connection.host}`);
      
      try {
        const seedDatabase = require('../seed/seed');
        await seedDatabase();
      } catch (e) {
        console.log('Seeding failed:', e.message);
      }
    } else {
      process.exit(1);
    }
  }
};

module.exports = connectDB;
