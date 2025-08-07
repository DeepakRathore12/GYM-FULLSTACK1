const { db } = require('../../../config/db');

const getAllNotifications = () => db('notifications').select('*').orderBy('sent_at', 'desc');

const getNotificationById = (id) => db('notifications').where({ id }).first();

const createNotification = (data) => db('notifications').insert(data).returning('*');

const markAsRead = (id) => db('notifications').where({ id }).update({ read: true }).returning('*');

const getNotificationsForMember = (member_id) =>
  db('notifications').where({ member_id }).orderBy('sent_at', 'desc');

module.exports = {
  getAllNotifications,
  getNotificationById,
  createNotification,
  markAsRead,
  getNotificationsForMember,
};
