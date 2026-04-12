# Hosting & Deployment

ProtoKit prototypes are static web applications and can be deployed anywhere.

---

## Quick Options

### Vercel (Recommended)

Fastest zero-config deployment:

```bash
npm install -g vercel
vercel
```

Follow the prompts. Your prototype will be live at a `.vercel.app` URL instantly. Perfect for client demos.

**Setup:**
1. Connect your Git repo to Vercel
2. Vercel auto-detects Vite and builds on push
3. Set `VITE_ANALYTICS_ENABLED=false` in environment variables (or `true` + `VITE_POSTHOG_KEY` if you want analytics)

### ngrok (Local Tunnel)

Share your local dev server instantly:

```bash
npm install -g ngrok
ngrok http 5173
```

Get a public URL within seconds. Good for quick demos without deploying.

### GitHub Pages

Free static hosting:

```bash
# Add to package.json
"deploy": "npm run build && gh-pages -d dist"

npm install --save-dev gh-pages
npm run deploy
```

Set up a repo and push. Site will be live at `username.github.io/protokit`.

---

## Environment Variables

Create `.env.production` for your hosting platform:

```bash
VITE_ANALYTICS_ENABLED=true
VITE_POSTHOG_KEY=your_project_key_here
```

For Vercel, add these via **Project Settings → Environment Variables**.

Leave `.env.local` out of version control (`.gitignore` includes it).

---

## Pre-Deployment Checklist

Before sharing a prototype:

- [ ] All screens are assigned to flows (check `WARNINGS.md` is empty)
- [ ] Notes are complete for key screens (`src/data/notes.json`)
- [ ] Flow diagrams render correctly (press `F` on any flow screen)
- [ ] Images load (ProtoImage uses picsum.photos, confirm it's accessible)
- [ ] Analytics is disabled for client demo (or PostHog key is set if you want tracking)
- [ ] `DECISIONS.md` is up-to-date

---

**Last updated:** April 2026
