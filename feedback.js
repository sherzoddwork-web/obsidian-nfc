// Netlify Function: receives the survey + comment from the NFC page and posts it to the club's Telegram chat.
// The bot token stays on the server (set in Netlify > Site settings > Environment variables):
//   TELEGRAM_BOT_TOKEN  – token from @BotFather
//   TELEGRAM_CHAT_ID    – id of the club chat or group where admins read feedback (e.g. -1001234567890)

exports.handler = async (event) => {
  const headers = { 'Content-Type': 'application/json' };
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ ok: false, error: 'method' }) };
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return { statusCode: 500, headers, body: JSON.stringify({ ok: false, error: 'not configured' }) };
  }

  let data;
  try {
    data = JSON.parse(event.body || '{}');
  } catch (e) {
    return { statusCode: 400, headers, body: JSON.stringify({ ok: false, error: 'bad json' }) };
  }

  // keep the message short and plain: Telegram limit is 4096 characters
  const text = String(data.text || '').trim().slice(0, 3500);
  if (!text) {
    return { statusCode: 400, headers, body: JSON.stringify({ ok: false, error: 'empty' }) };
  }

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true })
  });

  if (!res.ok) {
    return { statusCode: 502, headers, body: JSON.stringify({ ok: false, error: 'telegram' }) };
  }
  return { statusCode: 200, headers, body: JSON.stringify({ ok: true }) };
};
