# Сайт СШ Глазовского района

## Запуск по шагам
1. **GitHub.** Создайте репозиторий и загрузите в него всё из этой папки, включая скрытую `.github`.
   (Если `.github` не загрузилась: Add file → Create new file → имя `.github/workflows/news.yml` → вставьте содержимое.)
2. **js/config.js** — впишите `githubRepo` (логин/репозиторий) и модель Google Gemini в `js/config.js`.
3. **Render.** New → Static Site → ваш репозиторий. Build Command пустой, Publish Directory `.`
4. **Ключ ВК.** Создайте приложение на id.vk.com и скопируйте «Сервисный ключ доступа».
5. **GitHub → Settings → Secrets and variables → Actions**
   - Secrets: `VK_SERVICE_KEY`, `GEMINI_API_KEY`
   - Variables: `VK_GROUP` (ссылка на группу), по желанию `GEMINI_MODEL`
6. **Actions → «Новости из ВК» → Run workflow** — первая загрузка новостей.
7. **Токен GitHub** для админки: Settings → Developer settings → Fine-grained tokens. Только этот репозиторий, Contents: Read and write.
8. Откройте `ваш-сайт/setup.html`, введите ключ Google Gemini API, токен GitHub и придумайте код. Скачанный `secret.json` положите в папку `data`.
9. Откройте `ваш-сайт/admin.html`, введите код и загружайте протоколы.

## Google Gemini API
Создайте ключ в Google AI Studio: https://aistudio.google.com/api-keys.

Админка отправляет запросы напрямую в `generativelanguage.googleapis.com` через `x-goog-api-key` и `generateContent`. Автоматическое создание заголовков новостей в GitHub Actions использует тот же API.
В `js/config.js` по умолчанию указана модель `gemini-3.8-flash`. При необходимости укажите другую доступную модель Gemini.
В GitHub Actions добавьте секрет `GEMINI_API_KEY` для автоматического создания заголовков новостей. Для админки откройте `setup.html`, введите отдельный ключ Gemini API и токен GitHub, затем замените `data/secret.json`.

## Важно про код
`data/secret.json` может скачать любой. Ключи в нём зашифрованы, но короткий или простой код можно подобрать.
Берите длинную фразу, не меньше 12 символов. Храните Gemini API Key в секрете и следите за квотами и тарифами Google AI Studio.
Код сохраняется в браузере администратора — на чужом компьютере нажмите «Забыть код».
Если код утёк: перевыпустите оба ключа и заново сделайте secret.json.

Для админки используйте отдельный ключ Gemini API. Не публикуйте его в открытом коде.

## Фото
`images/hero.jpg` — фон главной, `images/about.jpg` — фото о школе.
