(async () => {
  const { competitions = [] } = await loadJson('data/rating.json', {});
  if (!competitions.length) { $('rating').innerHTML = '<p class="muted">Протоколы пока не загружены.</p>'; return; }
  const people = new Map();
  for (const c of competitions) for (const r of c.results) {
    const key = r.name.toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ').trim();
    const p = people.get(key) || { name: r.name, starts: new Set(), m: [0, 0, 0] };
    p.starts.add(c.id);
    const place = Number(r.place);
    if (place >= 1 && place <= 3) p.m[place - 1]++;
    people.set(key, p);
  }
  const top = [...people.values()].sort((a, b) =>
    b.m[0] - a.m[0] || b.m[1] - a.m[1] || b.m[2] - a.m[2] || b.starts.size - a.starts.size || a.name.localeCompare(b.name, 'ru'));
  const table = (head, rows) => `<div class="table-wrap"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r => `<tr>${r.map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  $('rating').innerHTML = '<h3 class="block">Общий зачёт</h3>' +
    table(['№', 'Спортсмен', '1 места', '2 места', '3 места', 'Стартов'], top.map((p, i) => [i + 1, p.name, ...p.m, p.starts.size])) +
    [...competitions].sort((a, b) => b.date.localeCompare(a.date)).map(c =>
      `<h3 class="block">${esc(c.name)}</h3><p class="muted">${esc(c.date.split('-').reverse().join('.'))}</p>` +
      table(['Спортсмен', 'Группа', 'Место', 'Результат'], c.results.map(r => [r.name, r.group, r.place, r.time]))).join('');
})();
