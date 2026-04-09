const express = require('express');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const router = express.Router();

router.get('/', auth, admin, async (req, res) => {
  try {
    const LOGGER_URL = process.env.LOGGER_URL || 'http://localhost:5001';
    const params = new URLSearchParams(req.query).toString();
    const response = await fetch(`${LOGGER_URL}/api/audit?${params}`);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: 'Logger service error', error: err.message });
  }
});

module.exports = router;