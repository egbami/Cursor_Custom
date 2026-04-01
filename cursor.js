let mx = 0, my = 0; // position souris (immédiate)
let rx = 0, ry = 0; // position anneau (avec retard)

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  // Le point suit INSTANTANÉMENT
  cur.style.left = mx + 'px';
  cur.style.top  = my + 'px';
});

(function animCur() {
  // L'anneau "rattrape" la souris à 10% par frame → pour l'effet tracking mais si tu veux tu peux changer la vitesse par frame
  rx += (mx - rx) * 0.1;
  ry += (my - ry) * 0.1;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animCur); // ← boucle à 60fps
})();