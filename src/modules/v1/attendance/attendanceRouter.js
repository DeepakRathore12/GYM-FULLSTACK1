const express = require('express');
const {
  getAttendances,
  getAttendance,
  addAttendance,
  editAttendance,
  removeAttendance,
  attendanceForMember,
} = require('./attendanceController');

const router = express.Router();

router.get('/', getAttendances);                 // List all
router.get('/:id', getAttendance);               // By attendance ID
router.post('/', addAttendance);                 // Mark/insert
router.put('/:id', editAttendance);              // Update
router.delete('/:id', removeAttendance);         // Delete

router.get('/member/:member_id', attendanceForMember); // List for member

module.exports = router;
