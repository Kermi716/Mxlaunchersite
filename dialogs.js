const initDialogs = () => {
  document.querySelectorAll('[data-open]').forEach(btn => {
    btn.addEventListener('click', () => document.getElementById(btn.dataset.open).showModal());
  });
  document.querySelectorAll('dialog').forEach(dlg => {
    dlg.addEventListener('click', e => {
      if (e.target === dlg || e.target.closest('[data-close], a')) dlg.close();
    });
  });
};
