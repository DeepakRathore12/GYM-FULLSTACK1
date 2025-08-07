const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const {
  getUserByEmail,
  getUserById,
  getAllUsers,
  createUser,
  updateUser,
  deleteUser
} = require('./usersModel');
const { successResponse, errorResponse } = require('../../../utils/handler');

const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const existing = await getUserByEmail(email);
    if (existing) return errorResponse(res, 'Email already registered', 409);
    const passwordHash = await bcrypt.hash(password, 10);
    const [user] = await createUser({ name, email, password: passwordHash, role });
    return successResponse(res, 'User registered', user, 201);
  } catch (err) {
    return errorResponse(res, 'Registration failed');
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await getUserByEmail(email);
    if (!user) return errorResponse(res, 'Invalid credentials', 401);
    const match = await bcrypt.compare(password, user.password);
    if (!match) return errorResponse(res, 'Invalid credentials', 401);
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'gym-secret', { expiresIn: '1d' });
    return res.json({
      success: true,
      message: 'Login successful',
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    return errorResponse(res, 'Login failed');
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await getAllUsers();
    return successResponse(res, 'Users list', users);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch users');
  }
};

const getUser = async (req, res) => {
  try {
    const user = await getUserById(req.params.id);
    if (!user) return errorResponse(res, 'User not found', 404);
    return successResponse(res, 'User details', user);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch user');
  }
};

const updateUserController = async (req, res) => {
  try {
    const [user] = await updateUser(req.params.id, req.body);
    if (!user) return errorResponse(res, 'User not found', 404);
    return successResponse(res, 'User updated', user);
  } catch (err) {
    return errorResponse(res, 'Failed to update user');
  }
};

const removeUser = async (req, res) => {
  try {
    const deleted = await deleteUser(req.params.id);
    if (!deleted) return errorResponse(res, 'User not found', 404);
    return successResponse(res, 'User deleted');
  } catch (err) {
    return errorResponse(res, 'Failed to delete user');
  }
};

module.exports = {
  register,
  login,
  getUsers,
  getUser,
  updateUserController,
  removeUser,
};
