const { db } = require('../../../config/db');
const { exportToCsv } = require('../../../utils/exportCsv');

const exportMembers = async (req, res) => {
  try {
    const members = await db('members').select('id', 'name', 'email', 'phone', 'created_at');
    const csv = exportToCsv(members, ['id', 'name', 'email', 'phone', 'created_at']);
    res.header('Content-Type', 'text/csv');
    res.attachment('members.csv');
    return res.send(csv);
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to export members', error: err.message });
  }
};

// You can add similar functions for attendance, payments, etc.

module.exports = { exportMembers };
