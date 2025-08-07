const { db } = require('../../../config/db');
const { successResponse, errorResponse } = require('../../../utils/handler');

const getDashboardStats = async (req, res) => {
  try {
    const totalMembers = await db('members').count('id as count').first();
    const activeMemberships = await db('memberships').where({ active: true }).count('id as count').first();
    const totalPayments = await db('payments').sum('amount as total').first();
    const totalClasses = await db('classes').count('id as count').first();
    const totalBookings = await db('bookings').count('id as count').first();

    // Today’s attendance
    const today = new Date().toISOString().split('T')[0];
    const attendanceToday = await db('attendance').where({ date: today }).count('id as count').first();

    return successResponse(res, 'Dashboard stats', {
      total_members: Number(totalMembers.count),
      active_memberships: Number(activeMemberships.count),
      total_payments: Number(totalPayments.total || 0),
      total_classes: Number(totalClasses.count),
      total_bookings: Number(totalBookings.count),
      attendance_today: Number(attendanceToday.count)
    });
  } catch (err) {
    return errorResponse(res, 'Failed to fetch dashboard stats');
  }
};

module.exports = {
  getDashboardStats,
};
