(async () => {
  const data = await loadJson('data/rating.json', {});
  const competitions = Array.isArray(data.competitions) ? data.competitions : [];
  const ratingRoot = $('rating');

  if (!competitions.length) {
    ratingRoot.innerHTML = '<p class="muted">Протоколы пока не загружены.</p>';
    return;
  }

  const years = [...new Set(competitions.map(c => String(c.date || '').slice(0, 4)).filter(y => /^\\d{4}$/.test(y)))].sort().reverse();
  const selectedYear = new URLSearchParams(location.search).get('year') || 'all';
  const yearOptions = ['all', ...years];
  const visibleCompetitions = selectedYear === 'all'
    ? competitions
    : competitions.filter(c => String(c.date || '').startsWith(selectedYear));

  const normalize = value => String(value || '').toLowerCase().replace(/ё/g, 'е').replace(/\\s+/g, ' ').trim();
  const fullName = r => {
    if (r.surname !== undefined || r.firstName !== undefined || r.patronymic !== undefined) {
      return [r.surname, r.firstName, r.patronymic].filter(Boolean).join(' ').trim();
    }
    return r.name || '';
  };
  const pointsScale = data.settings?.points || [10,8,6,5,4,3,2,1];
  const people = new Map();

  for (const competition of visibleCompetitions) {
    for (const result of competition.results || []) {
      const name = fullName(result);
      const key = normalize(name);
      if (!key) continue;
      const person = people.get(key) || { name, points: 0, starts: new Set(), medals: [0,0,0] };
      person.starts.add(competition.id);
      const placeMatch = String(result.place || '').match(/\\d+/);
      const place = placeMatch ? Number(placeMatch[0]) : 0;
      const points = Number.isFinite(Number(result.points))
        ? Number(result.points)
        : (place > 0 ? (pointsScale[place - 1] || 0) : 0);
      person.points += points;
      if (place >= 1 && place <= 3) person.medals[place - 1]++;
      people.set(key, person);
    }
  }

  const top = [...people.values()].sort((a,b) =>
    b.points-a.points || b.medals[0]-a.medals[0] || b.medals[1]-a.medals[1] ||
    b.medals[2]-a.medals[2] || b.starts.size-a.starts.size || a.name.localeCompare(b.name,'ru'));

  const table = (headers, rows) => `<div class="table-wrap"><table><thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(value => `<td>${esc(value)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  ratingRoot.innerHTML = `
    <div class="form" style="margin-bottom:20px">
      <label for="ratingYear">Годовой зачёт:</label>
      <select id="ratingYear">${yearOptions.map(y => `<option value="${y}" ${y===selectedYear?'selected':''}>${y==='all'?'За всё время':y+' год'}</option>`).join('')}</select>
    </div>
    <h3 class="block">${selectedYear==='all'?'Общий зачёт':'Итоги за '+selectedYear+' год'}</h3>
    <p class="muted">Сортировка: сумма очков, затем первые, вторые и третьи места.</p>
    ${table(['№','Спортсмен','Очки','1-е места','2-е места','3-и места','Стартов'], top.map((p,i)=>[i+1,p.name,p.points,...p.medals,p.starts.size]))}
    ${visibleCompetitions.slice().sort((a,b)=>String(b.date).localeCompare(String(a.date))).map(c =>
      `<h3 class="block">${esc(c.name)}</h3><p class="muted">${esc(String(c.date||'').split('-').reverse().join('.'))}</p>`+
      table(['Спортсмен','Дистанция','Место','Время','Очки'],(c.results||[]).map(r=>{
        const placeMatch=String(r.place||'').match(/\\d+/);
        const place=placeMatch?Number(placeMatch[0]):0;
        const pts=Number.isFinite(Number(r.points))?Number(r.points):(place>0?(pointsScale[place-1]||0):0);
        return [fullName(r),r.distance||r.group||'',r.place||'',r.time||'',pts];
      }))
    ).join('')}
  `;
  $('ratingYear').onchange = event => {
    const year = event.target.value;
    location.search = year === 'all' ? '' : '?year=' + encodeURIComponent(year);
  };
})();