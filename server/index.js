require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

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

app.listen(PORT, () => {
  console.log(`Contact server listening on http://localhost:${PORT}`);
});
