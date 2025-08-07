const {
  getAllAttendance,
  getAttendanceById,
  createAttendance,
  updateAttendance,
  deleteAttendance,
  getAttendanceForMember,
} = require('./attendanceModel');
const { successResponse, errorResponse } = require('../../../utils/handler');

const getAttendances = async (req, res) => {
  try {
    const records = await getAllAttendance();
    return successResponse(res, 'Attendance list', records);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch attendance');
  }
};

const getAttendance = async (req, res) => {
  try {
    const record = await getAttendanceById(req.params.id);
    if (!record) return errorResponse(res, 'Attendance not found', 404);
    return successResponse(res, 'Attendance details', record);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch attendance');
  }
};

const addAttendance = async (req, res) => {
  try {
    const [record] = await createAttendance(req.body);
    return successResponse(res, 'Attendance added', record, 201);
  } catch (err) {
    return errorResponse(res, 'Failed to add attendance');
  }
};

const editAttendance = async (req, res) => {
  try {
    const [record] = await updateAttendance(req.params.id, req.body);
    if (!record) return errorResponse(res, 'Attendance not found', 404);
    return successResponse(res, 'Attendance updated', record);
  } catch (err) {
    return errorResponse(res, 'Failed to update attendance');
  }
};

const removeAttendance = async (req, res) => {
  try {
    const deleted = await deleteAttendance(req.params.id);
    if (!deleted) return errorResponse(res, 'Attendance not found', 404);
    return successResponse(res, 'Attendance deleted');
  } catch (err) {
    return errorResponse(res, 'Failed to delete attendance');
  }
};

const attendanceForMember = async (req, res) => {
  try {
    const records = await getAttendanceForMember(req.params.member_id);
    return successResponse(res, 'Attendance for member', records);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch attendance for member');
  }
};

module.exports = {
  getAttendances,
  getAttendance,
  addAttendance,
  editAttendance,
  removeAttendance,
  attendanceForMember,
};
