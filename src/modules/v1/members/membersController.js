const {
  getAllMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember,
} = require('./membersModel');
const { successResponse, errorResponse } = require('../../../utils/handler');

const getMembers = async (req, res) => {
  try {
    const members = await getAllMembers();
    return successResponse(res, 'Members list', members);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch members');
  }
};

const getMember = async (req, res) => {
  try {
    const member = await getMemberById(req.params.id);
    if (!member) return errorResponse(res, 'Member not found', 404);
    return successResponse(res, 'Member details', member);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch member');
  }
};

const addMember = async (req, res) => {
  try {
    const [member] = await createMember(req.body);
    return successResponse(res, 'Member added', member, 201);
  } catch (err) {
    return errorResponse(res, 'Failed to add member');
  }
};

const editMember = async (req, res) => {
  try {
    const [member] = await updateMember(req.params.id, req.body);
    if (!member) return errorResponse(res, 'Member not found', 404);
    return successResponse(res, 'Member updated', member);
  } catch (err) {
    return errorResponse(res, 'Failed to update member');
  }
};

const removeMember = async (req, res) => {
  try {
    const deleted = await deleteMember(req.params.id);
    if (!deleted) return errorResponse(res, 'Member not found', 404);
    return successResponse(res, 'Member deleted');
  } catch (err) {
    return errorResponse(res, 'Failed to delete member');
  }
};

module.exports = {
  getMembers,
  getMember,
  addMember,
  editMember,
  removeMember,
};
