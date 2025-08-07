const express = require('express');
const { exportMembers } = require('./reportsController');
const router = express.Router();

router.get('/members/csv', exportMembers);

module.exports = router;
