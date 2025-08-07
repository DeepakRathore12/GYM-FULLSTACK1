const { db } = require('../../../config/db');

const getAllTrainers = () => db('trainers').select('*');

const getTrainerById = (id) => db('trainers').where({ id }).first();

const createTrainer = (data) => db('trainers').insert(data).returning('*');

const updateTrainer = (id, data) => db('trainers').where({ id }).update(data).returning('*');

const deleteTrainer = (id) => db('trainers').where({ id }).del();

module.exports = {
  getAllTrainers,
  getTrainerById,
  createTrainer,
  updateTrainer,
  deleteTrainer,
};
