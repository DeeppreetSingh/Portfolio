const express = require('express');
const ContactMessage = require('../models/ContactMessage');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'All fields (name, email, message) are required.' });
    }

    const savedMessage = await ContactMessage.create({ name, email, message });
    return res.status(201).json({
      success: true,
      message: 'Message saved to database successfully!',
      data: savedMessage,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    return res.json(messages);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;
