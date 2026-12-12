const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const loadJson = async (url, fallback) => {
  try { const r = await fetch(url, { cache: 'no-store' }); return r.ok ? await r.json() : fallback; }
  catch { return fallback; }
};
$('menuBtn').onclick = () => $('nav').classList.toggle('open');
// Необязательное фото images/hero.jpg и images/about.jpg
for (const [file, apply] of [
  ['images/hero.jpg', s => { const e = $('heroPhoto'); if (e) { e.style.backgroundImage = `url(${s})`; e.classList.add('on'); } }],
  ['images/about.jpg', s => { const e = $('aboutFrame'); if (e) e.innerHTML = `<img src="${s}" alt="Наши спортсмены">`; }]
]) { const i = new Image(); i.onload = () => apply(file); i.src = file; }
