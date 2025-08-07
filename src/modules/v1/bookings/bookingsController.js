const {
  getAllBookings,
  getBookingById,
  createBooking,
  updateBooking,
  deleteBooking,
  getBookingsForMember,
  getBookingsForClass,
} = require('./bookingsModel');
const { successResponse, errorResponse } = require('../../../utils/handler');

const getBookings = async (req, res) => {
  try {
    const bookings = await getAllBookings();
    return successResponse(res, 'Bookings list', bookings);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch bookings');
  }
};

const getBooking = async (req, res) => {
  try {
    const booking = await getBookingById(req.params.id);
    if (!booking) return errorResponse(res, 'Booking not found', 404);
    return successResponse(res, 'Booking details', booking);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch booking');
  }
};

const addBooking = async (req, res) => {
  try {
    const [booking] = await createBooking(req.body);
    return successResponse(res, 'Booking added', booking, 201);
  } catch (err) {
    return errorResponse(res, 'Failed to add booking');
  }
};

const editBooking = async (req, res) => {
  try {
    const [booking] = await updateBooking(req.params.id, req.body);
    if (!booking) return errorResponse(res, 'Booking not found', 404);
    return successResponse(res, 'Booking updated', booking);
  } catch (err) {
    return errorResponse(res, 'Failed to update booking');
  }
};

const removeBooking = async (req, res) => {
  try {
    const deleted = await deleteBooking(req.params.id);
    if (!deleted) return errorResponse(res, 'Booking not found', 404);
    return successResponse(res, 'Booking deleted');
  } catch (err) {
    return errorResponse(res, 'Failed to delete booking');
  }
};

const bookingsForMember = async (req, res) => {
  try {
    const bookings = await getBookingsForMember(req.params.member_id);
    return successResponse(res, 'Bookings for member', bookings);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch bookings for member');
  }
};

const bookingsForClass = async (req, res) => {
  try {
    const bookings = await getBookingsForClass(req.params.class_id);
    return successResponse(res, 'Bookings for class', bookings);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch bookings for class');
  }
};

module.exports = {
  getBookings,
  getBooking,
  addBooking,
  editBooking,
  removeBooking,
  bookingsForMember,
  bookingsForClass,
};
