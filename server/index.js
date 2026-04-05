require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const axios = require('axios');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

if (!process.env.SMTP_USER || !process.env.SMTP_PASSWORD) {
  console.warn('Warning: SMTP_USER or SMTP_PASSWORD not set in server environment. Emails will fail until configured.');
}

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: 'Missing required fields' });
  }

  const to = process.env.CONTACT_TO || process.env.SMTP_USER;
  const mail = {
    from: process.env.SMTP_USER,
    to,
    subject: `[Portfolio] ${subject || `Message from ${name}`}`,
    html: `<p><strong>${name} &lt;${email}&gt;</strong></p><div>${message.replace(/\n/g, '<br/>')}</div>`,
  };

  try {
    await transporter.sendMail(mail);
    res.json({ ok: true });
  } catch (err) {
    console.error('sendMail error:', err);
    res.status(500).json({ ok: false, error: String(err) });
  }
});

// Chat endpoint using local Ollama + simple RAG
const KB_PATH = path.join(__dirname, '..', 'frontend', 'src', 'data', 'PrajwalLalpotu.txt');
let KNOWLEDGE_TEXT = '';
try {
  KNOWLEDGE_TEXT = fs.readFileSync(KB_PATH, 'utf8').trim();
  if (!KNOWLEDGE_TEXT) console.warn('KB file is empty:', KB_PATH);
} catch (e) {
  console.warn('KB file not found at', KB_PATH, '— RAG will be unavailable.');
  KNOWLEDGE_TEXT = '';
}

const FALLBACK_PHRASE = "I don't have that information yet, but feel free to ask something else!";

app.post('/chat', async (req, res) => {
  const { message } = req.body || {};
  if (!message) return res.status(400).json({ ok: false, error: 'Missing message in request body' });

  if (!KNOWLEDGE_TEXT) {
    return res.json({ ok: true, reply: FALLBACK_PHRASE });
  }

  const chunks = KNOWLEDGE_TEXT.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
  const msgTokens = message.toLowerCase().split(/\W+/).filter(Boolean);
  const MIN_TOKEN_MATCH = 1;

  const relevant = chunks.filter(chunk => {
    const lower = chunk.toLowerCase();
    let matches = 0;
    for (const t of msgTokens) {
      if (t.length < 3) continue;
      if (lower.includes(t)) matches++;
      if (matches >= MIN_TOKEN_MATCH) return true;
    }
    return false;
  });

  if (relevant.length === 0) {
    return res.json({ ok: true, reply: FALLBACK_PHRASE });
  }

  const context = relevant.slice(0, 5).join('\n\n');
  const systemPrompt = `You are an assistant for Prajwal Lalpotu. You MUST answer strictly using ONLY the information in the provided KNOWLEDGE_BASE section below. If the user's question cannot be answered from that knowledge, reply EXACTLY with:\n"${FALLBACK_PHRASE}"\n\nKeep answers concise, professional, and friendly.\n\nKNOWLEDGE_BASE:\n${context}`;

  try {
    const ollamaResp = await axios.post(
      'http://localhost:11434/api/generate',
      {
        model: 'llama3',
        prompt: `${systemPrompt}\nUser: ${message}\nAssistant:`,
        max_tokens: 512,
        temperature: 0.2,
      },
      { headers: { 'Content-Type': 'application/json' }, timeout: 20000 }
    );

    let botReply = null;
    const data = ollamaResp?.data;
    if (!data) throw new Error('Empty response from Ollama');

    if (data.results && Array.isArray(data.results) && data.results[0]) {
      const r = data.results[0];
      if (r.content && Array.isArray(r.content)) {
        for (const c of r.content) {
          if (c.type === 'message' && typeof c.text === 'string') {
            botReply = c.text.trim();
            break;
          }
          if (typeof c.text === 'string') {
            botReply = c.text.trim();
            break;
          }
        }
      }
      if (!botReply && typeof r.text === 'string') botReply = r.text.trim();
    }

    if (!botReply && typeof data.text === 'string') botReply = data.text.trim();
    if (!botReply && typeof data.output === 'string') botReply = data.output.trim();

    if (!botReply) return res.json({ ok: true, reply: FALLBACK_PHRASE });

    const bannedPhrases = ['i searched', 'web', 'internet', 'google', 'openai', 'as an ai', 'as an ai model'];
    const low = botReply.toLowerCase();
    if (bannedPhrases.some(p => low.includes(p))) {
      return res.json({ ok: true, reply: FALLBACK_PHRASE });
    }

    return res.json({ ok: true, reply: botReply });
  } catch (err) {
    console.error('/chat Ollama error:', err?.response?.data || err.message || err);
    const body = err?.response?.data || err?.message || 'Ollama request failed';
    return res.status(500).json({ ok: false, error: body });
  }
});

app.listen(PORT, () => {
  console.log(`Contact server listening on http://localhost:${PORT}`);
});
