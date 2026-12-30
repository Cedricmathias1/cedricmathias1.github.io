# Cedric Mathias — Portfolio

Personal portfolio for Cedric Mathias — B2B SaaS product marketer with UX research, Figma prototyping and front-end skills. Static site, deployed with GitHub Pages.

**Live site:** https://cedricmathias1.github.io

## What's in here

Single-page home (`index.html`) plus three standalone case-study pages. All static HTML/CSS/JS — no build step, no framework, no dependencies.

| File | Page |
|---|---|
| `index.html` | Home — intro, results, skills, contact |
| `musgrave.html` | Case study: Frank & Honest / Musgrave reusable-cup loyalty ecosystem |
| `drip.html` | Case study: Drip Circular App |
| `usch.html` | Case study: Unified Student Communication Hub |
| `images/` | Screenshots used across the case studies |
| `Cedric Mathias CV .pdf` | Downloadable CV |

## Stack

HTML5, CSS3 (custom properties, no framework), vanilla JavaScript. System fonts, no external requests. Every page has its own Open Graph and Twitter Card metadata; the home page adds Person JSON-LD.

Two parts of the home page are interactive: `cup-demo.js` (a playable version of the reusable-cup journey) and `visitor-dots.js` (landing-page conversion drawn as 1,000 visitors).

## Preview

![Frank & Honest / Musgrave case study homepage](images/musgrave-home.png)

## Case studies

- **Frank & Honest Reusable-Cup Loyalty Programme** (Feb–Jul 2026) — UCC MSc capstone with Musgrave; led user research and built an interactive Figma prototype of the rewards journey across the Frank & Honest, My Centra and SuperValu apps. [Live prototypes →](https://frank-and-honest-app.vercel.app)
- **Drip Circular App** (Sep–Dec 2025) — 12-week team project on circular fashion retail; led user research and personas, co-led the Figma prototype.
- **Unified Student Communication Hub** (Nov 2025) — Figma dashboard tested with 45 UCC students: 80% task success, 90% ease-of-use score.

## Running locally

No build step — clone the repo and open `index.html`, or serve the folder with any static server:

```
npx serve .
```

---

📍 Dublin, Ireland · [Portfolio](https://cedricmathias1.github.io) · [LinkedIn](https://linkedin.com/in/cedric-mathias) · cedricmathias1@gmail.com
