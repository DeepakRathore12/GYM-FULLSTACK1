const express = require('express');
const {
  getSettings,
  getSetting,
  updateSetting,
} = require('./settingsController');

const router = express.Router();

router.get('/', getSettings);
router.get('/:key', getSetting);
router.put('/:key', updateSetting);

module.exports = router;
