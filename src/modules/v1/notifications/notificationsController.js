const {
  getAllNotifications,
  getNotificationById,
  createNotification,
  markAsRead,
  getNotificationsForMember,
} = require('./notificationsModel');
const { successResponse, errorResponse } = require('../../../utils/handler');

const getNotifications = async (req, res) => {
  try {
    const notifications = await getAllNotifications();
    return successResponse(res, 'Notifications list', notifications);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch notifications');
  }
};

const getNotification = async (req, res) => {
  try {
    const notification = await getNotificationById(req.params.id);
    if (!notification) return errorResponse(res, 'Notification not found', 404);
    return successResponse(res, 'Notification details', notification);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch notification');
  }
};

const addNotification = async (req, res) => {
  try {
    const [notification] = await createNotification(req.body);
    return successResponse(res, 'Notification sent', notification, 201);
  } catch (err) {
    return errorResponse(res, 'Failed to send notification');
  }
};

const readNotification = async (req, res) => {
  try {
    const [notification] = await markAsRead(req.params.id);
    if (!notification) return errorResponse(res, 'Notification not found', 404);
    return successResponse(res, 'Notification marked as read', notification);
  } catch (err) {
    return errorResponse(res, 'Failed to mark as read');
  }
};

const notificationsForMember = async (req, res) => {
  try {
    const notifications = await getNotificationsForMember(req.params.member_id);
    return successResponse(res, 'Notifications for member', notifications);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch member notifications');
  }
};

module.exports = {
  getNotifications,
  getNotification,
  addNotification,
  readNotification,
  notificationsForMember,
};
