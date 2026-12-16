const initGallery = async () => {
  const menu = document.querySelector('.gallery .tabs');
  const buttons = [...menu.querySelectorAll('button')];
  const settings = menu.querySelector('[aria-pressed="true"]');
  const shortcut = document.querySelector('[data-settings]');
  await Promise.all(buttons.map(async tab => {
    const img = new Image();
    img.src = tab.dataset.src;
    try {
      await img.decode();
    } catch {
      tab.hidden = true;
    }
  }));

  const tabs = buttons.filter(tab => !tab.hidden);
  if (!tabs.length) {
    document.querySelector('.empty-shots').hidden = false;
    return;
  }

  menu.hidden = tabs.length === 1;
  document.querySelector('.preview').hidden = false;
  const pics = document.querySelectorAll('.screen');
  const view = document.getElementById('viewer');
  const title = view.querySelector('span');
  let idx = Math.max(0, tabs.indexOf(settings));

  const select = n => {
    idx = (n + tabs.length) % tabs.length;
    const tab = tabs[idx];
    tabs.forEach((el, i) => el.setAttribute('aria-pressed', i === idx));
    title.textContent = tab.textContent;
    pics.forEach(pic => {
      pic.src = tab.dataset.src;
      pic.alt = tab.textContent;
    });
  };

  tabs.forEach((el, i) => el.onclick = () => select(i));
  select(idx);
  shortcut.hidden = !tabs.includes(settings);
  shortcut.onclick = () => select(tabs.indexOf(settings));
  view.querySelectorAll('[data-step]').forEach(el => {
    el.hidden = tabs.length === 1;
    el.onclick = () => select(idx + Number(el.dataset.step));
  });
  document.querySelector('.gallery').addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    select(idx + (e.key === 'ArrowLeft' ? -1 : 1));
    if (tabs.includes(e.target)) tabs[idx].focus();
  });
  pics.forEach(pic => {
    let x;
    let moved = false;
    pic.onpointerdown = e => {
      x = e.clientX;
      moved = false;
      pic.setPointerCapture(e.pointerId);
    };
    pic.onpointerup = e => {
      const dx = e.clientX - x;
      moved = Math.abs(dx) > pic.clientWidth * .1;
      if (moved) select(idx - Math.sign(dx));
    };
    pic.onclick = e => {
      if (moved) e.stopPropagation();
    };
  });
};
