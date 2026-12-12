// НАСТРОЙКИ САЙТА. Секретных ключей здесь НЕ должно быть.
window.CONFIG = {
  githubRepo: 'ilaknazev80-boop/corner',   // например 'ivanov/sport-school'
  githubBranch: 'main',
  // Модель Requesty, которая понимает картинки и PDF (название из списка моделей Requesty)
  model: 'openai/gpt-4o-mini',
  // Кого считать нашими спортсменами (по тому, что написано в протоколе)
  teamPattern: /глаз(\.|овск[а-я]*)\s*(р-?н|р-на|район)/i,
  coachPattern: /трефилов/i
};
