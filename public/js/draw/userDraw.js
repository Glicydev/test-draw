/**
 * Auteur: GlicyDev
 * Date: 10.06.2025
 */

import { DRAW_KEY, START_DRAW_KEY, STOP_DRAW_KEY } from "../consts/consts.js";
import { socket } from "../socket.js";

// variables
const canvas = document.querySelector('canvas');
let isDrawing = false;

// Event listeners
canvas.onmousedown = startDrawing;
canvas.onmouseup = stopDrawing;
canvas.onmousemove = onDraw;

// Functions
function startDrawing(e) {
  isDrawing = true;
  const x = e.clientX - canvas.offsetLeft;
  const y = e.clientY - canvas.offsetTop;
  socket.emit(START_DRAW_KEY, { x, y });
}

function onDraw(e) {
  if (!isDrawing) return;
  const x = e.clientX - canvas.offsetLeft;
  const y = e.clientY - canvas.offsetTop;
  socket.emit(DRAW_KEY, { x, y });
}

function stopDrawing() {
  isDrawing = false;
  socket.emit(STOP_DRAW_KEY);
}