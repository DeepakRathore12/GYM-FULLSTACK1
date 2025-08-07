const express = require('express');
const {
  getMembers,
  getMember,
  addMember,
  editMember,
  removeMember,
} = require('./membersController');

const router = express.Router();

router.get('/', getMembers);           // List all members
router.get('/:id', getMember);         // Get single member
router.post('/', addMember);           // Add member
router.put('/:id', editMember);        // Update member
router.delete('/:id', removeMember);   // Delete member

module.exports = router;
