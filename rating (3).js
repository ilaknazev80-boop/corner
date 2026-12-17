(async () => {
  const [{ competitions = [] }, st] = await Promise.all([loadJson('data/rating.json', {}), loadJson('data/settings.json', {})]);
  const groups = (st.groups || []).slice().sort((a, b) => a.from - b.from);
  const points = st.points || DEFAULT_POINTS;
  const split = st.splitGender !== false;
  const box = $('rating');
  if (!competitions.length) { box.innerHTML = '<p class="muted">Протоколы пока не загружены.</p>'; return; }

  const table = (head, rows) => `<div class="table-wrap"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r => `<tr>${r.map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const norm = s => String(s).toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ').trim();

  // Собираем очки: место в протоколе -> очки по таблице из настроек
  const boards = new Map();   // "индекс группы|пол" -> Map спортсменов
  for (const c of competitions) for (const r of c.results) {
    const gi = groups.findIndex(g => Number(r.year) >= g.from && Number(r.year) <= g.to);
    if (gi < 0) continue;
    const gender = split ? normGender(r.gender) : '';
    const bk = gi + '|' + gender;
    if (!boards.has(bk)) boards.set(bk, new Map());
    const people = boards.get(bk);
    const key = norm(r.name) + '|' + r.year;
    const p = people.get(key) || { name: r.name, year: r.year, pts: 0, starts: new Set(), m: [0, 0, 0] };
    const place = parseInt(r.place, 10);
    if (place >= 1) p.pts += points[place - 1] || 0;
    if (place >= 1 && place <= 3) p.m[place - 1]++;
    p.starts.add(c.id);
    people.set(key, p);
  }

  let html = '';
  if (!groups.length) html += '<p class="muted">Группы рейтинга ещё не настроены администратором. Ниже — результаты по протоколам.</p>';
  const order = [...boards.keys()].sort((a, b) => {
    const [ga, xa] = a.split('|'), [gb, xb] = b.split('|');
    return ga - gb || xa.localeCompare(xb);
  });
  for (const bk of order) {
    const [gi, gender] = bk.split('|');
    const title = groupLabel(groups[gi]) + (gender === 'М' ? ', мальчики' : gender === 'Ж' ? ', девочки' : '');
    const top = [...boards.get(bk).values()].sort((a, b) =>
      b.pts - a.pts || b.m[0] - a.m[0] || b.m[1] - a.m[1] || b.m[2] - a.m[2] || b.starts.size - a.starts.size || a.name.localeCompare(b.name, 'ru'));
    html += `<h3 class="block">${esc(title)}</h3>` +
      table(['№', 'Спортсмен', 'Год рожд.', 'Очки', '1 места', '2 места', '3 места', 'Стартов'],
        top.map((p, i) => [i + 1, p.name, p.year, p.pts, ...p.m, p.starts.size]));
  }
  html += '<details class="fold"><summary>Результаты по протоколам</summary>' +
    [...competitions].sort((a, b) => b.date.localeCompare(a.date)).map(c =>
      `<h3 class="block">${esc(c.name)}</h3><p class="muted">${esc(c.date.split('-').reverse().join('.'))}</p>` +
      table(['Спортсмен', 'Год рожд.', 'Класс / дистанция', 'Место', 'Результат'],
        c.results.map(r => [r.name, r.year || '', r.group, r.place, r.time]))).join('') + '</details>';
  box.innerHTML = html;
})();
