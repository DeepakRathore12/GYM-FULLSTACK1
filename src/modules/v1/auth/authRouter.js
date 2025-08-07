const express = require('express');
const { loginUser, registerUser, getMe } = require('./authController');
const authMiddleware = require('../../../middleware/authMiddleware');

const router = express.Router();

router.post('/login', loginUser);
router.post('/register', registerUser);
router.get('/me', authMiddleware, getMe);

module.exports = router;
