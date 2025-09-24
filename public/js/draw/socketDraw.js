/**
 * Auteur: GlicyDev
 * Date: 10.06.2025
 */

// variables
const canvas = document.querySelector('canvas');
const context = canvas.getContext('2d');

// functions
function socketStartDraw(x, y) {
  context.beginPath();
  context.moveTo(x, y);
}

function socketDraw(x, y) {
  context.lineTo(x, y);
  context.stroke();
}

function socketStopDraw() {
  context.closePath();
}

function initPoints(curves) {
  curves.forEach(curve => {
    context.beginPath();
    const firstPoint = curve[0];
    context.moveTo(firstPoint.x, firstPoint.y);

    curve.forEach(point => {
      context.lineTo(point.x, point.y);
    });
    
    context.stroke();
    context.closePath();
  });
}

export { socketStartDraw, socketDraw, socketStopDraw, initPoints };