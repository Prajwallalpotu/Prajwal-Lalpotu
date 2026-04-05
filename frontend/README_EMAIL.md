**Local email server for contact form (Express + nodemailer)**

Quick setup to run a local server that sends emails using a Gmail app password.

1. Install dependencies (from repo root):

```bash
cd server
npm install
```

2. Create `.env` in `server/` using `.env.example` and set:
- `SMTP_USER` = your Gmail address
- `SMTP_PASSWORD` = Gmail app password (16 chars, no spaces)
- `CONTACT_TO` = recipient email (optional)

3. Start the server:

```bash
cd server
npm run start
```

4. In development, proxy `/api` to the server. Add this to `vite.config.ts` `server.proxy`:

```ts
proxy: {
  '/api': 'http://localhost:3001'
}
```

5. The frontend `Contact` now sends a POST to `/api/contact`.
