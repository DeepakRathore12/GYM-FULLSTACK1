const { db } = require('../../../config/db');

const getAllClasses = () => db('classes').select('*');

const getClassById = (id) => db('classes').where({ id }).first();

const createClass = (data) => db('classes').insert(data).returning('*');

const updateClass = (id, data) => db('classes').where({ id }).update(data).returning('*');

const deleteClass = (id) => db('classes').where({ id }).del();

module.exports = {
  getAllClasses,
  getClassById,
  createClass,
  updateClass,
  deleteClass,
};
