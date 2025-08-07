const { db } = require('../../../config/db');

const getAllBookings = () =>
  db('bookings')
    .join('members', 'bookings.member_id', 'members.id')
    .join('classes', 'bookings.class_id', 'classes.id')
    .select(
      'bookings.*',
      'members.name as member_name',
      'members.email as member_email',
      'classes.name as class_name',
      'classes.start_time',
      'classes.end_time'
    );

const getBookingById = (id) =>
  db('bookings')
    .where('bookings.id', id)
    .join('members', 'bookings.member_id', 'members.id')
    .join('classes', 'bookings.class_id', 'classes.id')
    .select(
      'bookings.*',
      'members.name as member_name',
      'members.email as member_email',
      'classes.name as class_name',
      'classes.start_time',
      'classes.end_time'
    )
    .first();

const createBooking = (data) => db('bookings').insert(data).returning('*');

const updateBooking = (id, data) => db('bookings').where({ id }).update(data).returning('*');

const deleteBooking = (id) => db('bookings').where({ id }).del();

const getBookingsForMember = (member_id) =>
  db('bookings')
    .where('bookings.member_id', member_id)
    .join('classes', 'bookings.class_id', 'classes.id')
    .select(
      'bookings.*',
      'classes.name as class_name',
      'classes.start_time',
      'classes.end_time'
    );

const getBookingsForClass = (class_id) =>
  db('bookings')
    .where('bookings.class_id', class_id)
    .join('members', 'bookings.member_id', 'members.id')
    .select(
      'bookings.*',
      'members.name as member_name',
      'members.email as member_email'
    );

module.exports = {
  getAllBookings,
  getBookingById,
  createBooking,
  updateBooking,
  deleteBooking,
  getBookingsForMember,
  getBookingsForClass,
};
