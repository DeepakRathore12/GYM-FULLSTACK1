const {
  getAllPayments,
  getPaymentById,
  createPayment,
  updatePayment,
  deletePayment,
} = require('./paymentsModel');
const { successResponse, errorResponse } = require('../../../utils/handler');

const getPayments = async (req, res) => {
  try {
    const payments = await getAllPayments();
    return successResponse(res, 'Payments list', payments);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch payments');
  }
};

const getPayment = async (req, res) => {
  try {
    const payment = await getPaymentById(req.params.id);
    if (!payment) return errorResponse(res, 'Payment not found', 404);
    return successResponse(res, 'Payment details', payment);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch payment');
  }
};

const addPayment = async (req, res) => {
  try {
    const [payment] = await createPayment(req.body);
    return successResponse(res, 'Payment added', payment, 201);
  } catch (err) {
    return errorResponse(res, 'Failed to add payment');
  }
};

const editPayment = async (req, res) => {
  try {
    const [payment] = await updatePayment(req.params.id, req.body);
    if (!payment) return errorResponse(res, 'Payment not found', 404);
    return successResponse(res, 'Payment updated', payment);
  } catch (err) {
    return errorResponse(res, 'Failed to update payment');
  }
};

const removePayment = async (req, res) => {
  try {
    const deleted = await deletePayment(req.params.id);
    if (!deleted) return errorResponse(res, 'Payment not found', 404);
    return successResponse(res, 'Payment deleted');
  } catch (err) {
    return errorResponse(res, 'Failed to delete payment');
  }
};

module.exports = {
  getPayments,
  getPayment,
  addPayment,
  editPayment,
  removePayment,
};
