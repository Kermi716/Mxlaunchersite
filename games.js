const initGames = (items = games) => {
  const list = document.querySelector('.lineup');
  const more = document.getElementById('more');
  const btn = document.querySelector('[aria-controls="more"]');
  const label = btn.querySelector('span');

  list.replaceChildren();
  more.replaceChildren();
  more.hidden = true;
  btn.setAttribute('aria-expanded', 'false');
  label.textContent = 'Все игры';
  for (const row of items) {
    const game = games.find(g => g.name === row.name || g.alias === row.name);
    const item = document.createElement('li');
    item.textContent = game ? game.name : row.name;
    if (game && game.img) {
      const img = new Image();
      img.alt = '';
      img.src = game.img;
      item.prepend(img);
      list.append(item);
    } else {
      more.append(item);
    }
  }

  if (!list.childElementCount) more.hidden = false;
  btn.hidden = !list.childElementCount || !more.childElementCount;
  document.getElementById('games').hidden = !items.length;
  document.querySelectorAll('a[href="#games"]').forEach(el => {
    el.hidden = !items.length;
  });
  btn.onclick = () => {
    more.hidden = !more.hidden;
    btn.setAttribute('aria-expanded', !more.hidden);
    label.textContent = more.hidden ? 'Все игры' : 'Свернуть';
  };
};
