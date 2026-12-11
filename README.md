# Saffron & Sage – Restaurant Website (React + Vite + Groq chatbot)

## Run locally
```bash
npm install
copy .env.example .env      # put your real key in GROQ_API_KEY
npm run dev                 # site: http://localhost:5173  (API: :8787)
```
Get a key at https://console.groq.com. Keep `GROQ_MODEL` on a currently supported Groq model.

## Push to GitHub
```bash
git init
git add .
git commit -m "Initial restaurant website"
git branch -M main
git remote add origin https://github.com/YOUR-USER/YOUR-REPO.git
git push -u origin main
```
`.env` is git-ignored, so your key is never uploaded. Check `git status` shows no `.env` before committing.

## Deploy on Netlify
1. Netlify → **Add new site → Import an existing project** → pick the GitHub repo.
2. Settings are read from `netlify.toml` (build `npm run build`, publish `dist`, functions `netlify/functions`).
3. **Site configuration → Environment variables**: add `GROQ_API_KEY` (your key) and `GROQ_MODEL` (e.g. `llama-3.3-70b-versatile`).
4. Deploy. Every push to `main` redeploys automatically.
5. Replace `YOUR-DOMAIN.com` in `public/robots.txt`, `public/sitemap.xml` with your Netlify/custom domain.

The chatbot runs as a Netlify Function (`netlify/functions/chat.mjs`) at `/api/chat`; the key stays server-side. Test locally with Netlify's emulation: `npx netlify dev`.

## Customize for another restaurant
Edit **`src/config/restaurant.js`** only: name, contact, hours, facilities, offers, policies, menu, gallery, FAQs, social links, reviews, order links. Site and chatbot both read from it. Also update `<title>`, meta tags and JSON-LD in `index.html`.

## Notes
- Images are sample Unsplash photos; replace with the client's own (`public/images/`, use `/images/x.jpg`).
- Reservations open WhatsApp with a *request*; no fake confirmations. Reviews stay hidden until you add real ones.
- Chatbot limits: 8-message history, 500-char input, 8s timeout, 15 requests/min/IP (best-effort on serverless; for strict limits use a shared store or Netlify rate-limiting rules).
