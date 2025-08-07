// src/modules/v1/auth/authController.js

const bcrypt = require('bcrypt');
const { successResponse, errorResponse } = require('../../../utils/handler');
const { generateToken } = require('../../../utils/jwt');
const { findUserByEmail, createUser, findUserById } = require('./authModels');

// POST /api/v1/auth/login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await findUserByEmail(email);
    console.log(user);
    if (!user) return errorResponse(res, 'User not found', 404);

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return errorResponse(res, 'Invalid credentials', 401);

    const token = generateToken({ id: user.id, email: user.email });

    // Exclude password in response
    const { password: _, ...userSafe } = user;

    return successResponse(res, 'Login successful', { token, user: userSafe });
  } catch (err) {
    return errorResponse(res, 'Failed to login', 500);
  }
};

// POST /api/v1/auth/register
const registerUser = async (req, res) => {
  try {
    const { email, password, name } = req.body;

    const existingUser = await findUserByEmail(email);
    if (existingUser) return errorResponse(res, 'User already exists', 400);

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await createUser({ email, password: hashedPassword, name });

    return successResponse(res, 'Registration successful', { user });
  } catch (err) {
    return errorResponse(res, 'Failed to register', 500);
  }
};

// GET /api/v1/auth/me
const getMe = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await findUserById(userId);
    if (!user) return errorResponse(res, 'User not found', 404);

    const { password, ...userSafe } = user;
    return successResponse(res, 'User profile', userSafe);
  } catch (err) {
    return errorResponse(res, 'Failed to get user', 500);
  }
};

module.exports = {
  loginUser,
  registerUser,
  getMe,
};
