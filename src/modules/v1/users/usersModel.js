const { db } = require('../../../config/db');

const getUserByEmail = (email) => db('users').where({ email }).first();
const getUserById = (id) => db('users').where({ id }).first();
const getAllUsers = () => db('users').select('*');
const createUser = (data) => db('users').insert(data).returning('*');
const updateUser = (id, data) => db('users').where({ id }).update(data).returning('*');
const deleteUser = (id) => db('users').where({ id }).del();

module.exports = {
  getUserByEmail,
  getUserById,
  getAllUsers,
  createUser,
  updateUser,
  deleteUser,
};
