const express = require('express');
const {
  getTrainers,
  getTrainer,
  addTrainer,
  editTrainer,
  removeTrainer,
} = require('./trainersController');

const router = express.Router();

router.get('/', getTrainers);
router.get('/:id', getTrainer);
router.post('/', addTrainer);
router.put('/:id', editTrainer);
router.delete('/:id', removeTrainer);

module.exports = router;
