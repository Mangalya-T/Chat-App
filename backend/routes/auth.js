const express = require('express');
const User = require('../models/User');
const router = express.Router();

router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  const user = new User({ username, password });
  await user.save();
  res.json({ message: 'User registered' });
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username, password });
  if (!user) return res.status(400).json({ message: 'Invalid credentials' });
  res.json({ username });
});

router.get('/users', async (req, res) => {
  const users = await User.find({}, 'username');
  res.json(users);
});


module.exports = router;
