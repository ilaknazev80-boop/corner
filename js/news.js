(async () => {
  const data = await loadJson('data/news.json', { items: [] });
  const weekAgo = Date.now() - 7 * 864e5;
  const items = data.items.filter(n => n.date * 1000 >= weekAgo);
  $('news').innerHTML = items.length ? items.map(n => `
    <article class="card">
      ${/^https:\/\//.test(n.photo || '') ? `<img src="${esc(n.photo)}" alt="" loading="lazy">` : ''}
      <div><time>${new Date(n.date * 1000).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}</time>
      <h3>${esc(n.title)}</h3><p>${esc(n.text)}</p>
      <button type="button">Читать дальше</button><a href="${esc(n.url)}" target="_blank" rel="noopener">Открыть в ВК</a></div>
    </article>`).join('') : '<p class="muted">За последнюю неделю новостей нет.</p>';
  $('news').onclick = e => {
    if (e.target.tagName === 'BUTTON') e.target.textContent =
      e.target.previousElementSibling.classList.toggle('open') ? 'Свернуть' : 'Читать дальше';
  };
  if (data.updated) $('updated').textContent = 'Обновлено: ' + new Date(data.updated).toLocaleString('ru-RU');
})();
