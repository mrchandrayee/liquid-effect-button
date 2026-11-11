const btn = document.querySelector('.liquid-btn');
const liquid = document.querySelector('.liquid');

// Make liquid width match button so fill looks correct
function resize() {
  const w = btn.offsetWidth + 40;
  liquid.style.width  = w + 'px';
  liquid.style.height = w + 'px';
  liquid.style.left   = btn.offsetWidth / 2 + 'px';
  liquid.style.top    = '-' + w + 'px';
}

resize();
window.addEventListener('resize', resize);

btn.addEventListener('mouseenter', () => {
  liquid.style.top = '-' + (btn.offsetWidth * 0.1) + 'px';
});

btn.addEventListener('mouseleave', () => {
  liquid.style.top = '-' + (btn.offsetWidth + 40) + 'px';
});
