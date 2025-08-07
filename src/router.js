const express = require('express');

// Import all route modules
const authRouter = require('./modules/v1/auth/authRouter');
const usersRouter = require('./modules/v1/users/usersRouter');
const membersRouter = require('./modules/v1/members/membersRouter');
const membershipsRouter = require('./modules/v1/memberships/membershipsRouter');
const plansRouter = require('./modules/v1/plans/plansRouter');
const classesRouter = require('./modules/v1/classes/classesRouter');
const trainersRouter = require('./modules/v1/trainers/trainersRouter');
const bookingsRouter = require('./modules/v1/bookings/bookingsRouter');
const attendanceRouter = require('./modules/v1/attendance/attendanceRouter');
const paymentsRouter = require('./modules/v1/payments/paymentsRouter');
const dashboardRouter = require('./modules/v1/dashboard/dashboardRouter');
const settingsRouter = require('./modules/v1/settings/settingsRouter');
const notificationsRouter = require('./modules/v1/notifications/notificationsRouter');
const reportsRouter = require('./modules/v1/reports/reportsRouter');

const router = express.Router();

// Attach all routers under /api/v1/
router.use('/v1/auth', authRouter);
router.use('/v1/users', usersRouter);
router.use('/v1/members', membersRouter);
router.use('/v1/memberships', membershipsRouter);
router.use('/v1/plans', plansRouter);
router.use('/v1/classes', classesRouter);
router.use('/v1/trainers', trainersRouter);
router.use('/v1/bookings', bookingsRouter);
router.use('/v1/attendance', attendanceRouter);
router.use('/v1/payments', paymentsRouter);
router.use('/v1/dashboard', dashboardRouter);
router.use('/v1/settings', settingsRouter);
router.use('/v1/notifications', notificationsRouter);
router.use('/v1/reports', reportsRouter);

// Default healthy route (optional)
router.get('/v1/health', (req, res) => {
  res.json({ success: true, message: 'API is healthy 🚀' });
});

module.exports = router;
