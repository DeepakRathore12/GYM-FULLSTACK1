// src/middleware/authMiddleware.js

const { verifyToken } = require('../utils/jwt');
const { errorResponse } = require('../utils/handler');

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return errorResponse(res, 'No token provided', 401);

  const token = authHeader.split(' ')[1];
  if (!token) return errorResponse(res, 'Malformed token', 401);

  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (err) {
    return errorResponse(res, 'Invalid or expired token', 401);
  }
};

module.exports = authMiddleware;
