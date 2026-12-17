window.open = function() { return null; };

document.addEventListener('DOMContentLoaded', () => {
  const cursor = document.createElement('div');
  Object.assign(cursor.style, {
    width: '14px', height: '14px', borderRadius: '50%',
    background: '#00e5ff', border: '2px solid #000',
    position: 'fixed', zIndex: '999999', pointerEvents: 'none',
    top: '50%', left: '50%'
  });
  document.body.appendChild(cursor);

  let x = window.innerWidth / 2, y = window.innerHeight / 2;
  document.addEventListener('keydown', (e) => {
    const step = 30;
    if (e.keyCode === 37) x -= step;
    if (e.keyCode === 39) x += step;
    if (e.keyCode === 38) y -= step;
    if (e.keyCode === 40) y += step;
    if (e.keyCode === 13) {
      const el = document.elementFromPoint(x, y);
      if (el) el.click();
    }
    cursor.style.left = x + 'px';
    cursor.style.top = y + 'px';
  });
});
