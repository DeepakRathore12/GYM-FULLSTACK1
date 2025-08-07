const express = require('express');
const {
  getClasses,
  getClass,
  addClass,
  editClass,
  removeClass,
} = require('./classesController');

const router = express.Router();

router.get('/', getClasses);
router.get('/:id', getClass);
router.post('/', addClass);
router.put('/:id', editClass);
router.delete('/:id', removeClass);

module.exports = router;
