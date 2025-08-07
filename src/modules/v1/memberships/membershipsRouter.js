const express = require('express');
const {
  getMemberships,
  getMembership,
  addMembership,
  editMembership,
  removeMembership,
} = require('./membershipsController');

const router = express.Router();

router.get('/', getMemberships);
router.get('/:id', getMembership);
router.post('/', addMembership);
router.put('/:id', editMembership);
router.delete('/:id', removeMembership);

module.exports = router;
