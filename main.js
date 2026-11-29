(() => {
  const canvas = document.querySelector('canvas');
  const surface =
    canvas ||
    document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2);
  const bounds = canvas
    ? canvas.getBoundingClientRect()
    : {
        left: 0,
        top: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };

  const shiftX = 0;
  const shiftY = -16;

  const cx = bounds.left + bounds.width / 2 + shiftX;
  const cy = bounds.top + bounds.height / 2 + shiftY;
  const r = Math.min(bounds.width, bounds.height) * 0.34;

  const duration = 1100;
  const segments = 1080;

  const emit = (type, x, y) => {
    const init = {
      bubbles: true,
      cancelable: true,
      view: window,
      clientX: x,
      clientY: y,
      pointerId: 1,
      pointerType: 'mouse',
      isPrimary: true,
      button: 0,
      buttons: type.includes('up') ? 0 : 1,
    };
    surface.dispatchEvent(new PointerEvent(type.replace('mouse', 'pointer'), init));
    surface.dispatchEvent(new MouseEvent(type, init));
  };

  const startX = cx + r;
  const startY = cy;
  emit('mousedown', startX, startY);

  const startedAt = performance.now();
  let drawn = 0;

  const tick = (now) => {
    const t = Math.min((now - startedAt) / duration, 1);
    const targetSegment = Math.floor(t * segments);

    for (let i = drawn + 1; i <= targetSegment; i++) {
      const theta = (i / segments) * Math.PI * 2;
      const px = i === segments ? startX : cx + Math.cos(theta) * r;
      const py = i === segments ? startY : cy + Math.sin(theta) * r;
      emit('mousemove', px, py);
    }
    drawn = targetSegment;

    if (t < 1) {
      requestAnimationFrame(tick);
    } else {
      emit('mousemove', startX, startY);
      emit('mouseup', startX, startY);
    }
  };

  requestAnimationFrame(tick);
})();
