const {
  getAllTrainers,
  getTrainerById,
  createTrainer,
  updateTrainer,
  deleteTrainer,
} = require('./trainersModel');
const { successResponse, errorResponse } = require('../../../utils/handler');

const getTrainers = async (req, res) => {
  try {
    const trainers = await getAllTrainers();
    return successResponse(res, 'Trainers list', trainers);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch trainers');
  }
};

const getTrainer = async (req, res) => {
  try {
    const trainer = await getTrainerById(req.params.id);
    if (!trainer) return errorResponse(res, 'Trainer not found', 404);
    return successResponse(res, 'Trainer details', trainer);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch trainer');
  }
};

const addTrainer = async (req, res) => {
  try {
    const [trainer] = await createTrainer(req.body);
    return successResponse(res, 'Trainer added', trainer, 201);
  } catch (err) {
    return errorResponse(res, 'Failed to add trainer');
  }
};

const editTrainer = async (req, res) => {
  try {
    const [trainer] = await updateTrainer(req.params.id, req.body);
    if (!trainer) return errorResponse(res, 'Trainer not found', 404);
    return successResponse(res, 'Trainer updated', trainer);
  } catch (err) {
    return errorResponse(res, 'Failed to update trainer');
  }
};

const removeTrainer = async (req, res) => {
  try {
    const deleted = await deleteTrainer(req.params.id);
    if (!deleted) return errorResponse(res, 'Trainer not found', 404);
    return successResponse(res, 'Trainer deleted');
  } catch (err) {
    return errorResponse(res, 'Failed to delete trainer');
  }
};

module.exports = {
  getTrainers,
  getTrainer,
  addTrainer,
  editTrainer,
  removeTrainer,
};
