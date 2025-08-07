const {
  getAllClasses,
  getClassById,
  createClass,
  updateClass,
  deleteClass,
} = require('./classesModel');
const { successResponse, errorResponse } = require('../../../utils/handler');

const getClasses = async (req, res) => {
  try {
    const classes = await getAllClasses();
    return successResponse(res, 'Classes list', classes);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch classes');
  }
};

const getClass = async (req, res) => {
  try {
    const klass = await getClassById(req.params.id);
    if (!klass) return errorResponse(res, 'Class not found', 404);
    return successResponse(res, 'Class details', klass);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch class');
  }
};

const addClass = async (req, res) => {
  try {
    const [klass] = await createClass(req.body);
    return successResponse(res, 'Class added', klass, 201);
  } catch (err) {
    return errorResponse(res, 'Failed to add class');
  }
};

const editClass = async (req, res) => {
  try {
    const [klass] = await updateClass(req.params.id, req.body);
    if (!klass) return errorResponse(res, 'Class not found', 404);
    return successResponse(res, 'Class updated', klass);
  } catch (err) {
    return errorResponse(res, 'Failed to update class');
  }
};

const removeClass = async (req, res) => {
  try {
    const deleted = await deleteClass(req.params.id);
    if (!deleted) return errorResponse(res, 'Class not found', 404);
    return successResponse(res, 'Class deleted');
  } catch (err) {
    return errorResponse(res, 'Failed to delete class');
  }
};

module.exports = {
  getClasses,
  getClass,
  addClass,
  editClass,
  removeClass,
};
