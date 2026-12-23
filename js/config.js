// НАСТРОЙКИ САЙТА. Секретных ключей здесь НЕ должно быть.
window.CONFIG = {
  githubRepo: 'ilaknazev80-boop/corner',   // например 'ivanov/sport-school'
  githubBranch: 'main',
  // Более лёгкая альтернативная модель Gemini для снижения риска перегрузки.
  model: 'gemini-3.5-flash-lite',
  // Кого считать нашими спортсменами (по тому, что написано в протоколе)
  teamPattern: /глаз(\.|овск[а-я]*)\s*(р-?н|р-на|район)/i,
  coachPattern: /трефилов/i
};
