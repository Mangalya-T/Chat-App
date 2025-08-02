const express = require('express');
const Message = require('../models/Message');
const router = express.Router();

router.post('/send', async (req, res) => {
  const { sender, receiver, message } = req.body;
  const msg = new Message({ sender, receiver, message });
  await msg.save();
  res.json(msg);
});

router.get('/get/:user1/:user2', async (req, res) => {
  const { user1, user2 } = req.params;
  const messages = await Message.find({
    $or: [
      { sender: user1, receiver: user2 },
      { sender: user2, receiver: user1 }
    ]
  }).sort({ timestamp: 1 });
  res.json(messages);
});

module.exports = router;
