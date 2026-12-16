const showError = (err, retry) => {
  const view = document.getElementById('failure');
  const btn = view.querySelector('[data-retry]');
  const code = err.name === 'TimeoutError' ? 408 : err.status;
  view.classList.toggle('no-download', code === 404);
  const messages = {
    403: ['Доступ закрыт', 'Сервер отклонил запрос.'],
    404: ['Скачивание недоступно', 'Попробуй скачать лаунчер позже.'],
    408: ['Время вышло', 'Сервер не ответил вовремя.'],
    429: ['Слишком много запросов', 'Подожди, пока закончится отсчёт.'],
    500: ['Ошибка сервера', 'Повтори попытку через минуту.'],
    502: ['Сервер недоступен', 'Повтори попытку через минуту.'],
    503: ['Сервис недоступен', 'Попробуй позже.'],
    504: ['Время вышло', 'Сервер не ответил вовремя.']
  };
  const network = err.name === 'TypeError';
  const [title, text] = messages[code] || (network
    ? ['Нет связи с API', 'Проверь подключение к интернету и повтори запрос.']
    : ['Неизвестная ошибка', 'Не удалось обработать ответ сервера.']);
  view.querySelector('h1').textContent = code || '?';
  view.querySelector('h2').textContent = title;
  const desc = view.querySelector('p');
  desc.textContent = text;
  let timer;
  const tick = () => {
    const left = Math.ceil((err.until - Date.now()) / 1000);
    btn.disabled = left > 0;
    btn.textContent = btn.disabled ? 'Повтор через ' + left + ' с' : 'Повторить';
    if (!btn.disabled) clearInterval(timer);
    if (!btn.disabled && code === 429) desc.textContent = 'Можно повторить запрос.';
  };
  tick();
  if (btn.disabled) timer = setInterval(tick, 1000);
  view.addEventListener('close', () => clearInterval(timer), { once: true });
  btn.onclick = () => {
    view.close();
    retry();
  };
  view.showModal();
};
