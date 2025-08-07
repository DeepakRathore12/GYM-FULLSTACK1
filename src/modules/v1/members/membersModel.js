const { db } = require('../../../config/db');

const getAllMembers = () => db('members').select('*');

const getMemberById = (id) => db('members').where({ id }).first();

const createMember = (data) => db('members').insert(data).returning('*');

const updateMember = (id, data) => db('members').where({ id }).update(data).returning('*');

const deleteMember = (id) => db('members').where({ id }).del();

module.exports = {
  getAllMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember,
};
