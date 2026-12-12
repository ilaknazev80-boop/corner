# Сайт СШ Глазовского района

## Запуск по шагам
1. **GitHub.** Создайте репозиторий и загрузите в него всё из этой папки, включая скрытую `.github`.
   (Если `.github` не загрузилась: Add file → Create new file → имя `.github/workflows/news.yml` → вставьте содержимое.)
2. **js/config.js** — впишите `githubRepo` (логин/репозиторий) и модель Requesty.
3. **Render.** New → Static Site → ваш репозиторий. Build Command пустой, Publish Directory `.`
4. **Ключ ВК.** Создайте приложение на id.vk.com и скопируйте «Сервисный ключ доступа».
5. **GitHub → Settings → Secrets and variables → Actions**
   - Secrets: `VK_SERVICE_KEY`, `REQUESTY_API_KEY`
   - Variables: `VK_GROUP` (ссылка на группу), по желанию `AI_MODEL`
6. **Actions → «Новости из ВК» → Run workflow** — первая загрузка новостей.
7. **Токен GitHub** для админки: Settings → Developer settings → Fine-grained tokens. Только этот репозиторий, Contents: Read and write.
8. Откройте `ваш-сайт/setup.html`, введите ключ Requesty, токен и придумайте код. Скачанный `secret.json` положите в папку `data`.
9. Откройте `ваш-сайт/admin.html`, введите код и загружайте протоколы.

## Важно про код
`data/secret.json` может скачать любой. Ключи в нём зашифрованы, но короткий или простой код можно подобрать.
Берите длинную фразу, не меньше 12 символов. Для ключа Requesty поставьте лимит расходов.
Код сохраняется в браузере администратора — на чужом компьютере нажмите «Забыть код».
Если код утёк: перевыпустите оба ключа и заново сделайте secret.json.

Для админа лучше отдельный ключ Requesty, не тот, что в GitHub Secrets.

## Фото
`images/hero.jpg` — фон главной, `images/about.jpg` — фото о школе.
