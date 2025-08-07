// src/modules/v1/auth/authModels.js

const { db } = require('../../../config/db');

const findUserByEmail = async (email) => {
  return db('users').where({ email }).first();
};

const createUser = async (data) => {
  const [user] = await db('users')
    .insert(data)
    .returning(['id', 'email', 'name', 'created_at', 'updated_at']);
  return user;
};

const findUserById = async (id) => {
  return db('users').where({ id }).first();
};

module.exports = {
  findUserByEmail,
  createUser,
  findUserById,
};
