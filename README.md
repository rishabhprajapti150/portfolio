# Rishabh Prajapati — Portfolio

Next.js 15 + TypeScript + Tailwind CSS portfolio with:

- Experience timeline, projects (including MoRTH), skills and contact sections
- **Ask my AI** chat — answers questions about Rishabh using Google Gemini (free tier)
- Floating **WhatsApp** button
- **Contact form** that emails messages to Rishabh (via Resend, free tier)
- Dark / light mode, mobile friendly

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in your keys
npm run dev
```

Open http://localhost:3000

## Deploy on Vercel (free)

GitHub Pages can only host static files, so the AI chat and contact form need Vercel.

1. Go to https://vercel.com and sign in with GitHub.
2. Click **Add New → Project**, choose the `portfolio` repo, click **Import**.
3. Open **Environment Variables** and add:

   | Name | Value |
   |---|---|
   | `GEMINI_API_KEY` | from https://aistudio.google.com → **Get API key** |
   | `RESEND_API_KEY` | from https://resend.com → **API Keys** |
   | `CONTACT_TO_EMAIL` | `rishabhprajapti150@gmail.com` |

4. Click **Deploy**. Every `git push` after this updates the site automatically.

> Never put API keys in the code. Keep them only in Vercel (or `.env.local`, which git ignores).

## Where to edit things

| What | File |
|---|---|
| Text, projects, experience, links | `src/lib/data.ts` |
| What the AI knows about you | `src/lib/ai-profile.ts` |
| Resume PDF (Download button) | `public/Rishabh_Fullstack.pdf` |
| Profile photo | `public/portfolio-icon.jpg` |
| AI limits | `AI_LIMIT_PER_VISITOR`, `AI_DAILY_LIMIT` env vars |

When your resume changes, update **both** `data.ts` and `ai-profile.ts`.
