const { db } = require('../../../config/db');

const getAllPayments = () => db('payments').select('*');

const getPaymentById = (id) => db('payments').where({ id }).first();

const createPayment = (data) => db('payments').insert(data).returning('*');

const updatePayment = (id, data) => db('payments').where({ id }).update(data).returning('*');

const deletePayment = (id) => db('payments').where({ id }).del();

module.exports = {
  getAllPayments,
  getPaymentById,
  createPayment,
  updatePayment,
  deletePayment,
};
