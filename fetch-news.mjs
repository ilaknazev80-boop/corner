// Запускается на GitHub по расписанию: берёт посты группы ВК за 7 дней и пишет data/news.json
import { readFile, writeFile } from 'node:fs/promises';

const { VK_SERVICE_KEY, GEMINI_API_KEY, VK_GROUP, GEMINI_MODEL } = process.env;
const AI_MODEL = GEMINI_MODEL;
if (!VK_SERVICE_KEY || !VK_GROUP) throw new Error('Не заданы VK_SERVICE_KEY и VK_GROUP');

const domain = VK_GROUP.trim().replace(/^https?:\/\/(m\.)?vk\.(com|ru)\//, '').replace(/[/?].*$/, '');
const byId = domain.match(/^(?:club|public)(\d+)$/);
const params = new URLSearchParams({ count: '100', filter: 'owner', v: '5.199', access_token: VK_SERVICE_KEY,
  ...(byId ? { owner_id: '-' + byId[1] } : { domain }) });
const vk = await (await fetch('https://api.vk.com/method/wall.get', { method: 'POST', body: params })).json();
if (vk.error) throw new Error('VK: ' + vk.error.error_msg);

const old = JSON.parse(await readFile('data/news.json', 'utf8'));
const weekAgo = Date.now() / 1000 - 7 * 86400;
const items = [];

async function makeTitle(text) {
  const fallback = text.split('\n')[0].slice(0, 80);
  if (!GEMINI_API_KEY) return fallback;
  try {
    const model = AI_MODEL || 'gemini-3.8-flash';
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': GEMINI_API_KEY
        },
        body: JSON.stringify({
          contents: [{
            role: 'user',
            parts: [
              { text: 'Придумай короткий заголовок новости (до 8 слов) по тексту. Используй только факты из текста. Ответь одним заголовком без кавычек.\\n\\n' + text.slice(0, 3000) }
            ]
          }],
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 80
          }
        })
      }
    );
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.log('Gemini API', response.status, payload.error?.message || '');
      return fallback;
    }
    const title = payload.candidates?.[0]?.content?.parts
      ?.map(part => part.text || '')
      .join(' ')
      .trim();
    return title || fallback;
  } catch (error) {
    console.log('Gemini API:', error.message);
    return fallback;
  }
}

for (const post of vk.response.items) {
  if (post.date < weekAgo || post.marked_as_ads) continue;
  const source = post.copy_history?.[0];
  const text = [post.text, source?.text].filter(Boolean).join('\n\n').trim();
  const attachments = [...(post.attachments || []), ...(source?.attachments || [])];
  const sizes = attachments.find(a => a.type === 'photo')?.photo.sizes;
  const photo = sizes ? [...sizes].sort((a, b) => b.width - a.width)[0].url : '';
  if (!text && !photo) continue;
  const prev = old.items.find(n => n.id === post.id && n.text === text);
  const title = prev?.title || (text ? await makeTitle(text) : 'Фото из группы');
  items.push({ id: post.id, date: post.date, title, text, photo, url: `https://vk.com/wall${post.owner_id}_${post.id}` });
}
items.sort((a, b) => b.date - a.date);

if (JSON.stringify(items) !== JSON.stringify(old.items)) {
  await writeFile('data/news.json', JSON.stringify({ updated: new Date().toISOString(), items }, null, 2));
  console.log('Сохранено новостей:', items.length);
} else console.log('Изменений нет');
