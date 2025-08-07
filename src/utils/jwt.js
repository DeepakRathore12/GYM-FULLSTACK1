// src/utils/jwt.js

const jwt = require('jsonwebtoken');

const JWT_SECRET = 'CJJc3N1ZXIiOiJJc3N1ZXIiLCJVc2VybmFtZSI6IkphdmFJblVzZSIsImV4cC'; // Keep this consistent

/**
 * Generate JWT token
 * @param {Object} payload - Payload to encode
 * @param {String} expiresIn - Expiration time (e.g., "1h", "7d")
 */
const generateToken = (payload, expiresIn = '1h') => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn });
};

/**
 * Verify JWT token
 * @param {String} token - Token to verify
 */
const verifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET);
};

module.exports = {
  generateToken,
  verifyToken,
};
