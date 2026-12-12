$('make').onclick = async () => {
  const [rq, gh, c1, c2] = ['rq', 'gh', 'c1', 'c2'].map(id => $(id).value.trim());
  if (!rq || !gh) return $('status').textContent = 'Заполните оба ключа.';
  if (c1.length < 12) return $('status').textContent = 'Код должен быть не короче 12 символов.';
  if (c1 !== c2) return $('status').textContent = 'Коды не совпадают.';
  const box = await encryptKeys(c1, { requesty: rq, github: gh });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(box)], { type: 'application/json' }));
  a.download = 'secret.json';
  a.click();
  $('status').textContent = 'Готово. Положите secret.json в папку data репозитория.';
};
