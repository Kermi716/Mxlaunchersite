const initHeader = () => {
  const head = document.querySelector('.header');
  const sync = () => head.toggleAttribute('data-scrolled', scrollY > 8);
  sync();
  addEventListener('scroll', sync, { passive: true });
};
