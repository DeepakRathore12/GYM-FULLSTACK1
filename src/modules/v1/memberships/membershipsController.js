const {
  getAllMemberships,
  getMembershipById,
  createMembership,
  updateMembership,
  deleteMembership,
} = require('./membershipsModel');
const { successResponse, errorResponse } = require('../../../utils/handler');

const getMemberships = async (req, res) => {
  try {
    const memberships = await getAllMemberships();
    return successResponse(res, 'Memberships list', memberships);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch memberships');
  }
};

const getMembership = async (req, res) => {
  try {
    const membership = await getMembershipById(req.params.id);
    if (!membership) return errorResponse(res, 'Membership not found', 404);
    return successResponse(res, 'Membership details', membership);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch membership');
  }
};

const addMembership = async (req, res) => {
  try {
    const [membership] = await createMembership(req.body);
    return successResponse(res, 'Membership added', membership, 201);
  } catch (err) {
    return errorResponse(res, 'Failed to add membership');
  }
};

const editMembership = async (req, res) => {
  try {
    const [membership] = await updateMembership(req.params.id, req.body);
    if (!membership) return errorResponse(res, 'Membership not found', 404);
    return successResponse(res, 'Membership updated', membership);
  } catch (err) {
    return errorResponse(res, 'Failed to update membership');
  }
};

const removeMembership = async (req, res) => {
  try {
    const deleted = await deleteMembership(req.params.id);
    if (!deleted) return errorResponse(res, 'Membership not found', 404);
    return successResponse(res, 'Membership deleted');
  } catch (err) {
    return errorResponse(res, 'Failed to delete membership');
  }
};

module.exports = {
  getMemberships,
  getMembership,
  addMembership,
  editMembership,
  removeMembership,
};
