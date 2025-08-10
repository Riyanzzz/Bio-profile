const container = document.querySelector('.container');

let targetX = 0, targetY = 0;
let currentX = 0, currentY = 0;

document.addEventListener('mousemove', (e) => {
  targetX = (e.clientX / window.innerWidth - 0.5) * 10;
  targetY = -(e.clientY / window.innerHeight - 0.5) * 10;
});
window.addEventListener('deviceorientation', (e) => {
  targetX = e.gamma / 10;
  targetY = e.beta / 10;
});

function animate() {
  currentX += (targetX - currentX) * 0.16;
  currentY += (targetY - currentY) * 0.16;
  const maxRotation = 15;
  const x = Math.max(Math.min(currentX, maxRotation), -maxRotation);
  const y = Math.max(Math.min(currentY, maxRotation), -maxRotation);

  container.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;

  requestAnimationFrame(animate);
}

animate();