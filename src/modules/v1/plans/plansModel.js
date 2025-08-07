const { db } = require('../../../config/db');

const getAllPlans = () => db('plans').select('*');

const getPlanById = (id) => db('plans').where({ id }).first();

const createPlan = (data) => db('plans').insert(data).returning('*');

const updatePlan = (id, data) => db('plans').where({ id }).update(data).returning('*');

const deletePlan = (id) => db('plans').where({ id }).del();

module.exports = {
  getAllPlans,
  getPlanById,
  createPlan,
  updatePlan,
  deletePlan,
};
