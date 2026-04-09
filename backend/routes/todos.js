const express = require('express');
const Todo = require('../models/Todo');
const auth = require('../middleware/auth');
const { logAction } = require('../services/auditService');
const router = express.Router();

// Get all todos for the logged-in user
router.get('/', auth, async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Create a todo
router.post('/', auth, async (req, res) => {
  try {
    const todo = new Todo({ title: req.body.title, user: req.user.id });
    await todo.save();
    await logAction(req.user.id, 'CREATE_TODO', 'Todo', todo._id, `Created todo: "${todo.title}"`, req.user.email);
    res.status(201).json(todo);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Update a todo
router.put('/:id', auth, async (req, res) => {
  try {
    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );
    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    await logAction(req.user.id, 'UPDATE_TODO', 'Todo', todo._id, `Updated todo: "${todo.title}"`, req.user.email);
    res.json(todo);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Delete a todo
router.delete('/:id', auth, async (req, res) => {
  try {
    const todo = await Todo.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    await logAction(req.user.id, 'DELETE_TODO', 'Todo', todo._id, `Deleted todo: "${todo.title}"`, req.user.email);
    res.json({ message: 'Todo deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
