const express = require('express');
const {
  getPayments,
  getPayment,
  addPayment,
  editPayment,
  removePayment,
} = require('./paymentsController');

const router = express.Router();

router.get('/', getPayments);
router.get('/:id', getPayment);
router.post('/', addPayment);
router.put('/:id', editPayment);
router.delete('/:id', removePayment);

module.exports = router;
