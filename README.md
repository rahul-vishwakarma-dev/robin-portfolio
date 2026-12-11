# Robin Bisht · Product Manager portfolio

A short, editorial portfolio for product-management roles: Army veteran → founder → PM, plus the Ironman story.

**Stack:** React 18 + Vite + TypeScript + Tailwind + Framer Motion. One Vercel serverless function for the AI assistant.

## Pages
- `/` home: hero with a live, cycling "product brief", headline numbers, recent work, playbook teaser, story teaser
- `/work`, `/work/:slug`: case studies written as product reviews (problem → discovery → decision log → outcomes)
- `/how-i-work`: principles, the Discover → Learn loop, skills and toolkit
- `/journey`: timeline and education
- `/story`: soldier to Ironman
- `/contact`: EmailJS form (falls back to `mailto:` until configured) and direct links

## Features
- **Spotlight search**: `⌘K` / `Ctrl K` / `/`. Searches pages, case studies, journey, skills and actions. Any query can be handed to the assistant.
- **AI assistant**: answers recruiter questions, opens the right page and highlights the section that proves the answer. It uses Groq through `api/chat.ts`. Without a key, it falls back to built-in answers.
- Light and dark mode, mobile dock, reduced-motion support.

## Edit content
All content lives in **`src/data/profile.ts`**. The site, search and assistant all read from it.
- **Ironman:** fill in `ironman.race`, `ironman.date` and `ironman.finishTime`. If the race was a 70.3, change the distances.
- **Resume:** replace `public/Robin_Bisht_CV.pdf`.

## Run
```bash
npm install
npm run dev
```

## Deploy (Vercel)
Import the repo; the framework is detected as Vite. Set these environment variables (see `.env.example`):
- `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`, optional `VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID`
- `GROQ_API_KEY`: server-side only
- `ALLOWED_ORIGINS`: comma-separated custom domains allowed to call `/api/chat`. `robin*.vercel.app` and localhost are always allowed.

EmailJS template variables: `name`, `email`, `company`, `topic`, `subject`, `message`, `timestamp`, `to_email`.
