# Aman Mishra — Portfolio (Next.js + Tailwind)

A sleek, mobile-first portfolio and mentorship site for Aman Mishra (Senior Backend Engineer).

## Features
- Next.js 14 (App Router) + Tailwind CSS
- Projects driven by `data/projects.json`
- Mentorship CTA linking to Topmate
- SEO-ready OpenGraph/Twitter metadata
- Simple, accessible, dark-mode-ready UI

## Quickstart
```bash
# 1) Extract and install
npm install

# 2) Run dev
npm run dev

# 3) Open
http://localhost:3000
```

## Customize
- Update `data/profile.json` with your links (Topmate, GitHub, LinkedIn, email).
- Replace `public/avatar.jpg` with your photo (optional).
- Add your resume at `public/resume.pdf`.
- Edit `data/projects.json` to tweak projects (title, stack, outcome).
- Edit copy in `app/page.tsx` as needed.

## Deploy
- Push to GitHub and import on Replit or Vercel.
- On Replit, set run command to `npm run dev` or `next start` after build.
- Ensure Node.js 18+ environment.

## License
MIT
