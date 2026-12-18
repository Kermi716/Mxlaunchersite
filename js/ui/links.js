if (location.protocol === 'file:') {
  document.querySelectorAll('a[href^="./"], a[href^="../"]').forEach(a => {
    if (a.pathname.endsWith('/')) a.pathname += 'index.html';
  });
}

const initLinks = () => {
  const { links } = cfg;
  document.querySelectorAll('[data-version]').forEach(el => {
    el.hidden = !cfg.version;
  });
  document.querySelectorAll('[data-offline]').forEach(el => {
    el.hidden = Boolean(links.support);
  });
  document.querySelectorAll('[data-link]').forEach(el => {
    const url = links[el.dataset.link];
    el.hidden = !url;
    if (!url) {
      el.removeAttribute('href');
      return;
    }
    el.href = url;
    if (el.dataset.link !== 'file' && url.startsWith('https://')) el.target = '_blank';
  });
  document.querySelectorAll('[data-cfg]').forEach(el => {
    el.textContent = cfg[el.dataset.cfg];
  });
  document.querySelectorAll('[data-needs]').forEach(el => {
    el.hidden = !el.dataset.needs.split(' ').some(key => links[key]);
  });
};
