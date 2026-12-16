if (location.protocol !== 'file:') {
  document.getElementById('path').textContent = location.pathname;
  document.querySelectorAll('.lost a').forEach(link => { link.href = '/'; });
}

initFloat();
