const express = require('express');
const {
  getBookings,
  getBooking,
  addBooking,
  editBooking,
  removeBooking,
  bookingsForMember,
  bookingsForClass,
} = require('./bookingsController');

const router = express.Router();

router.get('/', getBookings);
router.get('/:id', getBooking);
router.post('/', addBooking);
router.put('/:id', editBooking);
router.delete('/:id', removeBooking);

router.get('/member/:member_id', bookingsForMember); // All bookings for a member
router.get('/class/:class_id', bookingsForClass);    // All bookings for a class

module.exports = router;
