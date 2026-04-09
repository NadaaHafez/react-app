const express = require('express');
const AuditLog = require('../models/AuditLog');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { userId, action } = req.query;
    const filter = {};
    if (userId) filter.user = userId;
    if (action) filter.action = action;

    const logs = await AuditLog.find(filter)
      .sort({ createdAt: -1 })
      .limit(100);

    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;