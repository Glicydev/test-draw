/**
 * Auteur: GlicyDev
 * Date: 10.06.2025
 */

// imports
const express = require('express');
const app = express();
const http = require('http');
const { Server } = require("socket.io");

// variables and consts
const server = http.createServer(app);
const io = new Server(server);
const port = 3000;

const curves = [];

// server conf
app.use(express.static('public'));

// Socket part
io.on('connection', (socket) => {
  console.log('a user connected');
  socket.emit('initDraw', curves);
  console.log(`${curves.length} curves sent`)

  socket.on('disconnect', () => {
    console.log('user disconnected');
  });

  socket.on('draw', ({ x, y }) => {
    console.log(`Drawing at (${x}, ${y})`);
    curves[curves.length - 1].push({ x, y });
    io.emit('draw', { x, y });
  })

  socket.on('startDraw', ({ x, y }) => {
    console.log('start draw')
    curves.push([]);
    io.emit('startDraw', { x, y });
  })
});

server.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});