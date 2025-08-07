const { getAllSettings, getSettingByKey, setSetting } = require('./settingsModel');
const { successResponse, errorResponse } = require('../../../utils/handler');

const getSettings = async (req, res) => {
  try {
    const settings = await getAllSettings();
    return successResponse(res, 'App settings', settings);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch settings');
  }
};

const getSetting = async (req, res) => {
  try {
    const setting = await getSettingByKey(req.params.key);
    if (!setting) return errorResponse(res, 'Setting not found', 404);
    return successResponse(res, 'Setting', setting);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch setting');
  }
};

const updateSetting = async (req, res) => {
  try {
    const { key } = req.params;
    const { value } = req.body;
    const [setting] = await setSetting(key, value);
    return successResponse(res, 'Setting updated', setting);
  } catch (err) {
    return errorResponse(res, 'Failed to update setting');
  }
};

module.exports = {
  getSettings,
  getSetting,
  updateSetting,
};
