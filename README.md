# Startup Directory – Top 200 Funded Startups

A polished, content‑directory style web app built with Next.js App Router, TypeScript, and Tailwind CSS. It showcases a dataset of 200 startups, complete with listing, filters, pagination, and detail pages.

## ✅ Features

- Home page with highlights and about section
- Listing page with search, filters, sorting, and pagination (50 per page)
- Detail pages generated via SSG/ISR
- Permutation pages:
  - Top funded: `/startups/top-funded`
  - Sector views: `/startups/sector/[sector]`
  - HQ views: `/startups/hq/[hq]`
- Responsive UI + dark mode
- SEO metadata + sitemap + robots

## 🗂 Dataset

This project uses a **synthetic dataset** of 200 startups generated via a script.
It is inspired by the structure of common startup directories (Crunchbase, Dealroom, Tracxn),
but **does not scrape or redistribute proprietary data**.

- Generator script: `scripts/generate-startups.py`
- Output: `data/startups.json`
- Reference sources (structure inspiration only):
  - https://www.crunchbase.com
  - https://dealroom.co
  - https://tracxn.com

## 🔍 References

Design inspiration is loosely drawn from:

- Crunchbase – https://www.crunchbase.com
- TechCrunch – https://techcrunch.com

## 🧰 Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- ESLint + Prettier

## 🧠 AI Prompt Examples Used

1. “Create a clean SSG listing page with filters, sorting, and pagination in Next.js App Router.”
2. “Design a modern card component with hover polish and dark mode support.”
3. “Generate a synthetic dataset of 200 startups matching a specific TypeScript interface.”

## ▶️ Run Locally

```bash
npm install
npm run dev
```

## 📦 Scripts

```bash
npm run lint        # ESLint
npm run format      # Prettier
npm run build       # Production build
npm run generate:data  # Regenerate dataset
```

## 🚀 Deploy

Deploy directly on Vercel by importing this repo.

## 🧭 What I’d Improve With 2 More Days

- Add charts for funding trends and sector comparisons.
- Build a richer “Compare Startups” view.
- Add advanced filters (funding range slider, multiple sector tags).
- Add skeleton loaders + data caching strategies...
