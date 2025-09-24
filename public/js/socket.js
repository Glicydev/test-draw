/**
 * Auteur: GlicyDev
 * Date: 10.06.2025
 */

import { socketStartDraw, socketDraw, socketStopDraw, initPoints } from './draw/socketDraw.js'
import { DRAW_KEY, INIT_KEY, START_DRAW_KEY, STOP_DRAW_KEY } from './consts/consts.js';

// Init
const socket = io();

// Events
socket.on(START_DRAW_KEY, ({ x, y }) => {
  socketStartDraw(x, y);
})

socket.on(DRAW_KEY, ({ x, y }) => {
  socketDraw(x, y);
});

socket.on(STOP_DRAW_KEY, () => {
  socketStopDraw();
})

socket.on(INIT_KEY, (curves) => {
  initPoints(curves);
})

export { socket };