const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
const authRoutes = require('./routes/auth');
const chatRoutes = require('./routes/chat');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);

let users = {};

io.on('connection', (socket) => {
  socket.on('join', ({ username }) => {
    users[username] = socket.id;
  });

  socket.on('privateMessage', ({ sender, receiver, message }) => {
    if (users[receiver]) {
      io.to(users[receiver]).emit('receiveMessage', { sender, message });
    }
  });
});

server.listen(3000, () => console.log("Server running on port 3000"));
