# HiLink — Travel UI/UX App

A modern, responsive travel application built with Next.js 16, React 19, and Tailwind CSS v4. Designed to help adventurers explore the world with an intuitive and beautiful interface.

---

## Tech Stack

- **Framework** — [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Language** — [TypeScript](https://www.typescriptlang.org/)
- **Styling** — [Tailwind CSS v4](https://tailwindcss.com/)
- **Font** — [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (signature only)
- **Deployment** — [Vercel](https://vercel.com/)

---

## Features

- Responsive design across all screen sizes
- Sticky navbar with scroll-based transparency
- Smooth reveal animations on page load
- Interactive mobile menu with slide transition
- Custom Tailwind v4 theme with brand colors
- Camp section with horizontal scroll cards
- Guide section with interactive map overlay
- Features section with phone mockup
- Get App section with download CTA
- Full footer with links, contact, and socials

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm / yarn / pnpm

### Installation

```bash
git clone https://github.com/afanyu/travel-app.git
cd travel-app
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm run start
```

---

## Project Structure

```
travel-app/
├── app/
│   ├── globals.css       # Global styles & Tailwind v4 theme
│   ├── layout.tsx        # Root layout with Navbar & Footer
│   └── page.tsx          # Home page
├── components/
│   ├── Navbar.tsx        # Sticky responsive navbar
│   ├── Button.tsx        # Reusable button component
│   ├── Hero.tsx          # Hero section
│   ├── Camp.tsx          # Camp cards section
│   ├── Guide.tsx         # Guide section
│   ├── Features.tsx      # Features section
│   ├── Getapp.tsx        # Get app section
│   └── Footer.tsx        # Footer
├── constants/
│   └── index.ts          # App-wide constants & data
└── public/               # Static assets
```

---

## Deployment

This project is deployed on Vercel. To deploy your own instance:

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com/) and import your repository
3. Vercel auto-detects Next.js — click **Deploy**

---

## Reference

Tutorial by [JavaScript Mastery](https://www.jsmastery.pro/)

---

## Author

Built by [&lt;Afanyu /&gt;](https://afanyu.netlify.app/)
