require('dotenv').config();
const { sequelize } = require('../models');

async function syncDatabase() {
  try {
    console.log('Testing database connection...');
    await sequelize.authenticate();
    console.log('Database connection established successfully.');

    console.log('Syncing database models...');
    // Use alter: true in development to update tables without dropping them
    // Use force: true to drop and recreate tables (WARNING: deletes all data)
    await sequelize.sync({ alter: process.env.NODE_ENV === 'development' });
    
    console.log('Database synchronized successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Database sync failed:', error);
    process.exit(1);
  }
}

syncDatabase();
