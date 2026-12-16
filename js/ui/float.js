const initFloat = () => {
  if (matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) return;
  const orbit = document.documentElement;
  addEventListener('pointermove', e => {
    orbit.style.setProperty('--x', (e.clientX / innerWidth - .5).toFixed(3));
    orbit.style.setProperty('--y', (e.clientY / innerHeight - .5).toFixed(3));
  }, { passive: true });
};
