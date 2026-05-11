/**
 * react-impai 용 OpenAI 프록시 데모.
 *
 * 브라우저 → POST /api/ai (Chat Completions 호환 body)
 *         → 본 서버가 OPENAI_API_KEY 를 붙여 OpenAI 로 그대로 전달
 *         → SSE 스트림을 그대로 파이프해서 브라우저로 흘려보냄
 *
 * Node 18+ 가 필요하다 (전역 fetch / ReadableStream).
 */
import express from 'express';
import 'dotenv/config';

const app = express();
app.use(express.json({ limit: '1mb' }));

const PORT = process.env.PORT || 3000;
const OPENAI_URL = 'https://api.openai.com/v1/chat/completions';

app.post('/api/ai', async (req, res) => {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    res.status(500).json({
      error: { message: 'OPENAI_API_KEY 가 .env 에 설정되지 않았습니다.' },
    });
    return;
  }

  try {
    const upstream = await fetch(OPENAI_URL, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(req.body),
    });

    res.status(upstream.status);
    upstream.headers.forEach((value, key) => {
      // hop-by-hop 헤더 회피
      if (['transfer-encoding', 'connection', 'content-length'].includes(key.toLowerCase())) return;
      res.setHeader(key, value);
    });

    if (!upstream.body) {
      res.end();
      return;
    }

    const reader = upstream.body.getReader();
    const pump = async () => {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        res.write(Buffer.from(value));
      }
      res.end();
    };
    req.on('close', () => reader.cancel().catch(() => {}));
    await pump();
  } catch (err) {
    console.error('[proxy] upstream error', err);
    if (!res.headersSent) res.status(502);
    res.end(JSON.stringify({ error: { message: String(err) } }));
  }
});

app.get('/healthz', (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`[proxy] react-impai demo proxy listening on http://localhost:${PORT}`);
});
