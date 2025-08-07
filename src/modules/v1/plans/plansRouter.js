const express = require('express');
const {
  getPlans,
  getPlan,
  addPlan,
  editPlan,
  removePlan,
} = require('./plansController');

const router = express.Router();

router.get('/', getPlans);
router.get('/:id', getPlan);
router.post('/', addPlan);
router.put('/:id', editPlan);
router.delete('/:id', removePlan);

module.exports = router;
