
$('make').onclick = async () => {
  const [gemini, gh, c1, c2] = ['gemini', 'gh', 'c1', 'c2']
    .map(id => $(id).value.trim());

  if (!gemini || !gh) {
    return $('status').textContent = 'Заполните оба ключа.';
  }

  if (c1.length < 12) {
    return $('status').textContent = 'Код должен быть не короче 12 символов.';
  }

  if (c1 !== c2) {
    return $('status').textContent = 'Коды не совпадают.';
  }

  try {
    const box = await encryptKeys(c1, {
      gemini: gemini,
      github: gh
    });

    const blob = new Blob(
      [JSON.stringify(box, null, 2)],
      { type: 'application/json' }
    );

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');

    a.href = url;
    a.download = 'secret.json';
    document.body.appendChild(a);
    a.click();
    a.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    $('status').textContent =
      'Готово! Файл secret.json создан. Поместите его в папку data репозитория.';

  } catch (error) {
    console.error(error);
    $('status').textContent =
      'Ошибка создания файла: ' + error.message;
  }
};
