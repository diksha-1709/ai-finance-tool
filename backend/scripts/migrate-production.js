require('dotenv').config();
const { sequelize } = require('../models');

/**
 * Production Database Migration Script
 * Runs database migrations safely in production environment
 */
async function migrateProduction() {
  try {
    console.log('Starting production database migration...');
    console.log('Environment:', process.env.NODE_ENV);
    
    // Test database connection
    await sequelize.authenticate();
    console.log('✓ Database connection established');
    
    // Sync database schema
    // Using alter: true for safer migrations that preserve data
    await sequelize.sync({ alter: true });
    console.log('✓ Database schema synchronized');
    
    console.log('Migration completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

// Confirm production environment
if (process.env.NODE_ENV !== 'production') {
  console.warn('WARNING: Not running in production environment');
  console.log('Current NODE_ENV:', process.env.NODE_ENV);
}

migrateProduction();
