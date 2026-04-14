const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { logAction } = require('../services/auditService');
const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

const isProduction = process.env.NODE_ENV === 'production';
const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? 'none' : 'lax',
  maxAge: 24 * 60 * 60 * 1000,
  path: '/',
};

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const user = new User({ name, email, password });
    await user.save();
    const token = jwt.sign({ id: user._id, name: user.name, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
    res.cookie('token', token, cookieOptions);
    await logAction(user._id, 'REGISTER', 'User', user._id, `User ${user.email} registered`, user.email);
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    console.error('Auth error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || user.password !== password) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: user._id, name: user.name, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
    res.cookie('token', token, cookieOptions);
    await logAction(user._id, 'LOGIN', 'User', user._id, `User ${user.email} logged in`, user.email);
    res.json({ message: 'Login successful' });
  } catch (err) {
    console.error('Auth error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get current user from token
router.get('/me', async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    res.json({ user: { name: decoded.name, email: decoded.email, role: decoded.role } });
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
});

// Logout
router.post('/logout', async (req, res) => {
  try {
    const token = req.cookies.token;
    if (token) {
      const decoded = jwt.verify(token, JWT_SECRET);
      await logAction(decoded.id, 'LOGOUT', 'User', decoded.id, `User ${decoded.email} logged out`, decoded.email);
    }
  } catch { /* ignore token errors on logout */ }
  res.clearCookie('token', { httpOnly: true, secure: isProduction, sameSite: isProduction ? 'none' : 'lax' });
  res.json({ message: 'Logged out' });
});

module.exports = router;
