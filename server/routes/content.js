const express = require('express');
const router = express.Router();
const Content = require('../models/Content');
const { protect, admin } = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const { section } = req.query;
    const query = section ? { section } : {};
    const content = await Content.find(query);
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id', protect, admin, async (req, res) => {
  try {
    const updated = await Content.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Content not found' });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.post('/', protect, admin, async (req, res) => {
  try {
    const content = await Content.create(req.body);
    res.status(201).json(content);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
