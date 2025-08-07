// src/config/db.js

const knex = require('knex');
require('dotenv').config();

const db = knex({
  client: 'pg',
  connection: {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'mydb',
    port: process.env.DB_PORT || 5432,
  },
  pool: { min: 2, max: 10 },
});

// Function to test DB connection
const connectDB = async () => {
  try {
    await db.raw('SELECT 1+1 AS result');
    console.log('✅ Connected to PostgreSQL using Knex');
  } catch (err) {
    console.error('❌ Failed to connect to DB:', err.message);
  }
};

module.exports = {
  db,
  connectDB,
};
