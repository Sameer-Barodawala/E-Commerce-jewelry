
require('dotenv').config();

const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/naksh_jewels',
  useInMemory: process.env.USE_IN_MEMORY === 'true',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:3000'
};

module.exports = config;