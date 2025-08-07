const { db } = require('../../../config/db');

const getAllSettings = () => db('settings').select('*');

const getSettingByKey = (key) => db('settings').where({ key }).first();

const setSetting = (key, value) =>
  db('settings')
    .insert({ key, value })
    .onConflict('key')
    .merge()
    .returning('*');

module.exports = {
  getAllSettings,
  getSettingByKey,
  setSetting,
};
