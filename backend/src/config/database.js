
const mongoose = require('mongoose');
const config = require('./env');
const logger = require('../utils/logger');

// In-memory storage (used when USE_IN_MEMORY=true)
const inMemoryDB = {
  products: [],
  carts: []
};

const connectDB = async () => {
  if (config.useInMemory) {
    logger.info('Using in-memory database');
    return inMemoryDB;
  }

  try {
    const conn = await mongoose.connect(config.mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    logger.info(`MongoDB Connected: ${conn.connection.host}`);
    return null;
  } catch (error) {
    logger.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = {
  connectDB,
  inMemoryDB
};