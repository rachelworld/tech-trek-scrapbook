# 🏕️ Tech Trek · Camp Carson 2026 — Digital Scrapbook

A password-protected, spiral-bound digital scrapbook. Enter the password, watch
the polaroids crowd the screen, then flip through the book page by page.

## Quick start (view it locally)

Open a terminal in this folder and run:

```
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.
(Or just double-click `index.html` — that works too.)

## ✏️ Edit your scrapbook

| I want to… | Edit this |
|---|---|
| **Change the password** | `js/config.js` → `password: "carson2026"` |
| **Add / edit pages, photos, captions** | `js/content.js` (instructions are at the top of the file) |
| **Add photo files** | drop them in the `photos/` folder, then reference them in `js/content.js` |
| **Change the title / subtitle** | `js/config.js` |
| **Change colors** | `css/base.css` → the `--denim`, `--paper`, `--coral`… variables at the top |

**Photo tips:** keep images under ~1600px wide. Compress them for free at
[squoosh.app](https://squoosh.app) — the book will load way faster.

## 🚀 Deploy to Vercel (free)

One-time setup:

1. Create a free account at [github.com](https://github.com) and [vercel.com](https://vercel.com)
   (sign in to Vercel **with** your GitHub account — easiest).
2. Push this folder to a GitHub repository.
3. On [vercel.com/new](https://vercel.com/new), click **Import** next to your repo.
4. Change nothing (no build step needed — it's a static site). Click **Deploy**.
5. Your scrapbook is live at `your-project.vercel.app`. Share the link + password!

Every time you update:

```
git add -A
git commit -m "add week two photos"
git push
```

Vercel redeploys automatically in seconds.

## 🔒 About the password

This is a **simple gate**: it keeps casual visitors out, but someone who reads
the website's source code could find the password or the content. Totally fine
for camp memories — just don't put anything truly private in here.

The password is **not case-sensitive**. Once someone unlocks, it stays unlocked
until they close the tab.

## How it's built

No frameworks, no build step — plain HTML/CSS/JS:

```
index.html        page shell
css/base.css      design tokens (colors, fonts), textures, ransom lettering
css/gate.css      password screen + polaroid crowd animation
css/book.css      the flipbook, page layouts, collage frames
js/config.js      password + titles          ← you edit this
js/content.js     all pages & photos         ← you edit this
js/stickers.js    SVG doodle library
js/gate.js        password logic + unlock animation
js/book.js        renders pages, runs the page-flip engine
photos/           your images go here
```
