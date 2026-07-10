# Pradeep S — QA Portfolio

A premium, animated portfolio for a Software Testing Engineer, built with React, Vite, Tailwind CSS and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Before you deploy

1. **Resume** — add your PDF resume at `public/resume-pradeep-s.pdf` (the Download Resume buttons link to this path).
2. **EmailJS** — the contact form in `src/components/Contact.jsx` is wired for [EmailJS](https://www.emailjs.com/). Create a free account, then replace `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, and `EMAILJS_PUBLIC_KEY` at the top of that file with your own values. Until you do, the form simulates a successful send so you can preview the flow.
3. **Open Graph image** — optionally add `public/og-image.png` (1200×630) for nicer link previews.
4. **Deploy** — the `dist/` folder from `npm run build` can be deployed to Vercel, Netlify, GitHub Pages, or any static host.

## Structure

```
src/
  components/   All UI sections (Hero, About, Skills, Projects, Experience, Services, Contact, Footer, etc.)
  hooks/        useTheme (dark/light mode persisted to localStorage)
  App.jsx       Routing, loader, scroll progress, cursor, toast
  index.css     Design tokens, glassmorphism, custom scrollbar, accessibility
tailwind.config.js  Color palette (#2563EB / #0F172A / #38BDF8), fonts, animations
```
