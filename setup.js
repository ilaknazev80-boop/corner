$('make').onclick = async () => {
  const [gemini, gh, c1, c2] = ['gemini', 'gh', 'c1', 'c2'].map(id => $(id).value.trim());
  if (!gemini || !gh) return $('status').textContent = 'Заполните ключ Gemini API и токен GitHub.';
  if (c1.length < 12) return $('status').textContent = 'Код должен быть не короче 12 символов.';
  if (c1 !== c2) return $('status').textContent = 'Коды не совпадают.';
  const box = await encryptKeys(c1, { gemini, github: gh });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(box)], { type: 'application/json' }));
  a.download = 'secret.json';
  a.click();
  $('status').textContent = 'Готово. Положите secret.json в папку data репозитория.';
};
