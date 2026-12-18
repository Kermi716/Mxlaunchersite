let available = false;
const request = async (url, timeout, cache = 'default') => {
  const res = await fetch(url, { credentials: 'omit', cache, signal: AbortSignal.timeout(timeout) });
  if (res.ok) return res;
  const delay = res.headers.get('Retry-After');
  const wait = delay || (res.status === 429 ? cfg.api.wait : 0);
  const until = isNaN(wait) ? Date.parse(wait) : Date.now() + Number(wait) * 1000;
  throw { status: res.status, until };
};

const initApi = async (manual = false) => {
  const { api } = cfg;
  const msg = document.querySelector('[data-release]');
  const retry = () => initApi(true);
  const check = document.querySelector('[data-check]');
  check.onclick = () => msg.click();
  try {
    const res = await request(api.path + 'catalog', api.timeout, manual ? 'reload' : 'default');
    const data = await res.json();
    initGames(data.games);
    const fresh = Date.now() - data.at * 1000 < api.maxAge;
    document.querySelector('.notice').hidden = !fresh || data.work !== false;
    cfg.version = data.version;
    available = data.download === true;
    document.querySelector('[data-ads]').hidden = !available || !data.ads;
    msg.hidden = true;
    check.onclick = retry;
    initLinks();
  } catch (err) {
    msg.hidden = false;
    msg.textContent = err.status ? 'Каталог · HTTP ' + err.status : 'Каталог недоступен';
    msg.onclick = () => showError(err, retry);
    if (manual || err.status === 429) showError(err, retry);
    return false;
  } finally {
    check.hidden = Boolean(cfg.version);
  }
  return true;
};

const retryDownload = async () => {
  if (!await initApi(true)) return;
  if (!available) return showError({ status: 404 }, retryDownload);
  location.assign(cfg.links.file);
};

document.querySelectorAll('[data-link="file"]').forEach(el => {
  el.onclick = e => {
    if (available) return;
    e.preventDefault();
    retryDownload();
  };
});
