# erinfletcher.com

Erin Fletcher's writing site, rebuilt as a static site with [Astro](https://astro.build) and hosted free on GitHub Pages. It keeps the look of the old WordPress.com site and the same page addresses, so old links to posts still work.

## Run it locally

```
npm install
npm run dev
```

Then open http://localhost:4321.

## Where things live

| What | Where |
|---|---|
| Blog posts | `src/posts/` — one Markdown file per post, named `YYYY-MM-DD-slug.md` |
| Home, About, Speaking, Contact | `src/pages/*.astro` |
| Menu, Instagram link, form addresses, newsletter blurb, photos | `src/data/site.json` |
| Photos | `public/images/` |
| Colors and fonts | `src/styles/site.css` |
| Instagram posts (later) | `src/data/instagram.json` |

### Add a post

Create `src/posts/2027-02-01-my-new-post.md`:

```
---
title: "My New Post"
date: 2027-02-01
---

Post text here. *Italics*, **bold** and [links](https://example.com) work.
```

Push to `main` and it's live in about a minute. If two posts share a date, add `order: 1` to the one that should show first.

### Photos

`public/images/` holds copies taken from the current site for the preview. To replace them with the full-size originals, run `.\scripts\fetch-images.ps1` (Windows) or `sh scripts/fetch-images.sh` while the old site is still up.

## Forms

GitHub Pages can't receive form posts, so the Contact, Speaking and newsletter forms need a form service. Put each form's endpoint URL in `forms` in `src/data/site.json` (for example a free Formspree form). Until then the forms show but say they aren't connected yet.

## Instagram feed (later)

The home page shows a grid of recent posts whenever `src/data/instagram.json` has entries (`url`, `image`, `caption`, `date`). A scheduled GitHub Action can fill that file using an Instagram token kept in GitHub Secrets. While it's empty, the page shows the Connect on Instagram link.

## Deploying

`.github/workflows/deploy.yml` builds and publishes on every push to `main`. In the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.

Before the domain moves, the site is at `https://edufletch.github.io/erinfletcherdotcom/`. After erinfletcher.com points to GitHub Pages, add a repository variable `CUSTOM_DOMAIN` = `true` (**Settings → Secrets and variables → Actions → Variables**) and set the custom domain under **Settings → Pages**.
