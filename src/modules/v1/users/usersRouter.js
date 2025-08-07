const express = require('express');
const {
  register,
  login,
  getUsers,
  getUser,
  updateUserController,
  removeUser,
} = require('./usersController');
const { authMiddleware, requireRole } = require('./authMiddleware');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);

// Admin-only endpoints:
router.get('/', authMiddleware, requireRole('admin'), getUsers);
router.get('/:id', authMiddleware, requireRole('admin'), getUser);
router.put('/:id', authMiddleware, requireRole('admin'), updateUserController);
router.delete('/:id', authMiddleware, requireRole('admin'), removeUser);

module.exports = router;
