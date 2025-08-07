const express = require('express');
const {
  getNotifications,
  getNotification,
  addNotification,
  readNotification,
  notificationsForMember,
} = require('./notificationsController');

const router = express.Router();

router.get('/', getNotifications); // all notifications
router.get('/:id', getNotification); // single notification
router.post('/', addNotification); // send notification
router.put('/:id/read', readNotification); // mark as read
router.get('/member/:member_id', notificationsForMember); // notifications for a member

module.exports = router;
