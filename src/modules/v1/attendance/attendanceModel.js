const { db } = require('../../../config/db');

const getAllAttendance = () => db('attendance').select('*');

const getAttendanceById = (id) => db('attendance').where({ id }).first();

const createAttendance = (data) => db('attendance').insert(data).returning('*');

const updateAttendance = (id, data) => db('attendance').where({ id }).update(data).returning('*');

const deleteAttendance = (id) => db('attendance').where({ id }).del();

const getAttendanceForMember = (member_id) => db('attendance').where({ member_id }).orderBy('date', 'desc');

module.exports = {
  getAllAttendance,
  getAttendanceById,
  createAttendance,
  updateAttendance,
  deleteAttendance,
  getAttendanceForMember,
};
