const {
  getAllPlans,
  getPlanById,
  createPlan,
  updatePlan,
  deletePlan,
} = require('./plansModel');
const { successResponse, errorResponse } = require('../../../utils/handler');

const getPlans = async (req, res) => {
  try {
    const plans = await getAllPlans();
    return successResponse(res, 'Plans list', plans);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch plans');
  }
};

const getPlan = async (req, res) => {
  try {
    const plan = await getPlanById(req.params.id);
    if (!plan) return errorResponse(res, 'Plan not found', 404);
    return successResponse(res, 'Plan details', plan);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch plan');
  }
};

const addPlan = async (req, res) => {
  try {
    const [plan] = await createPlan(req.body);
    return successResponse(res, 'Plan added', plan, 201);
  } catch (err) {
    return errorResponse(res, 'Failed to add plan');
  }
};

const editPlan = async (req, res) => {
  try {
    const [plan] = await updatePlan(req.params.id, req.body);
    if (!plan) return errorResponse(res, 'Plan not found', 404);
    return successResponse(res, 'Plan updated', plan);
  } catch (err) {
    return errorResponse(res, 'Failed to update plan');
  }
};

const removePlan = async (req, res) => {
  try {
    const deleted = await deletePlan(req.params.id);
    if (!deleted) return errorResponse(res, 'Plan not found', 404);
    return successResponse(res, 'Plan deleted');
  } catch (err) {
    return errorResponse(res, 'Failed to delete plan');
  }
};

module.exports = {
  getPlans,
  getPlan,
  addPlan,
  editPlan,
  removePlan,
};
