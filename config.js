// НАСТРОЙКИ САЙТА. Секретных ключей здесь НЕ должно быть.
window.CONFIG = {
  githubRepo: 'ilaknazev80-boop/corner',   // например 'ivanov/sport-school'
  githubBranch: 'main',
  // Модель Gemini, доступная через Google AI Studio.
  model: 'gemini-3.8-flash',
  // Кого считать нашими спортсменами (по тому, что написано в протоколе)
  teamPattern: /глаз(\.|овск[а-я]*)\s*(р-?н|р-на|район)/i,
  coachPattern: /трефилов/i
};
