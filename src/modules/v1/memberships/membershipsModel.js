const { db } = require('../../../config/db');

const getAllMemberships = () => db('memberships').select('*');

const getMembershipById = (id) => db('memberships').where({ id }).first();

const createMembership = (data) => db('memberships').insert(data).returning('*');

const updateMembership = (id, data) => db('memberships').where({ id }).update(data).returning('*');

const deleteMembership = (id) => db('memberships').where({ id }).del();

module.exports = {
  getAllMemberships,
  getMembershipById,
  createMembership,
  updateMembership,
  deleteMembership,
};
