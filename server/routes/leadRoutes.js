const express = require('express');
const Lead = require('../models/Lead');
const protect = require('../middleware/authMiddleware');
const router = express.Router();

// Public: Submit a lead (contact form)
router.post('/', async (req, res) => {
  const lead = await Lead.create(req.body);
  res.status(201).json(lead);
});

// Protected: Get all leads
router.get('/', protect, async (req, res) => {
  const leads = await Lead.find().sort({ createdAt: -1 });
  res.json(leads);
});

// Protected: Update status or notes
router.put('/:id', protect, async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(lead);
});

// Protected: Delete a lead
router.delete('/:id', protect, async (req, res) => {
  await Lead.findByIdAndDelete(req.params.id);
  res.json({ message: 'Lead deleted' });
});

module.exports = router;