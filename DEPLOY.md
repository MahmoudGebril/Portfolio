# Putting this online

Five files, no build step. Whatever you do, you are just moving the folder somewhere
that serves static files.

```
portfolio/
  index.html    English
  ar.html       Arabic (RTL)
  styles.css
  app.js
  DEPLOY.md
```

---

## Before you publish — two edits

**1. Add your CV.** Both pages link to `Mahmoud_Gebril_CV.pdf`. Drop that file into
this folder with exactly that name, or the download button 404s.

**2. Replace the domain placeholder.** Both HTML files contain
`REPLACE-WITH-YOUR-DOMAIN` in the `canonical`, `hreflang` and `og:url` tags. Once you
know your URL, find and replace it in both files. Until you do, those tags point
nowhere — the site still works, but link previews and Google will be confused.

---

## Option A — Netlify Drop (fastest, under a minute)

1. Go to <https://app.netlify.com/drop>
2. Drag the whole `portfolio` folder onto the page.
3. You get a live URL immediately, something like `https://cheerful-tesla-1a2b3c.netlify.app`.
4. Rename it: **Site settings → Change site name** → pick something like `mahmoud-gebril`.
   You end up with `https://mahmoud-gebril.netlify.app`.

To update later, drag the folder onto the same site's **Deploys** tab.

You do not need an account to get the first URL, but make one — without it you cannot
claim the site and it disappears.

### Custom domain

If you buy a domain (roughly $10–15/year), add it under **Domain settings → Add custom
domain** and follow the DNS instructions. HTTPS is automatic and free.

---

## Option B — GitHub Pages (free, versioned)

1. Create a new public repository on GitHub — name it `portfolio`.
2. Push these files to it:

   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
   git push -u origin main
   ```

3. In the repo: **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Branch `main`, folder `/ (root)`. Save.
6. Wait about a minute. Your site appears at
   `https://YOUR-USERNAME.github.io/portfolio/`.

To update, commit and push — Pages redeploys itself.

> If you name the repository `YOUR-USERNAME.github.io` instead, the site is served
> from `https://YOUR-USERNAME.github.io/` with no `/portfolio` on the end. Cleaner if
> this is your main site.

---

## About your current link

Your existing URL —
`https://mahmoud-gebril-portfolio.mahmoudshark200327.chatgpt.site` — is a
**development preview**. Its own HTML says so: it carries a
`meta-codex-preview: development` tag.

Do not hand it to clients as a permanent link. Preview URLs like this can change or
stop resolving without notice, and the domain tells a prospective client which tool
generated the page rather than telling them anything about you. Once you have the
Netlify or GitHub Pages URL, use that everywhere — CV, LinkedIn, proposals, email
signature — and treat the chatgpt.site link as disposable.

---

## Checking it before you send it to anyone

Open `index.html` directly from disk by double-clicking it. Everything works from
`file://` — no server needed. Check:

- the language toggle in the header switches between English and Arabic, and the
  choice survives a reload
- the Arabic version reads right-to-left properly: the navigation sits on the right,
  the timeline dots run down the right-hand side, arrows point the correct way
- the light/dark toggle works and is remembered

For a performance score, run Lighthouse in Chrome DevTools (**F12 → Lighthouse →
Analyze**) against the deployed URL rather than the local file. There are no web
fonts, no framework and no build output here, so it should score well — which matters,
given you sell performance work.

---

## Optional: a link preview image

There is no `og:image` tag, because a broken one is worse than none. If you want a
proper preview card when the link is shared on WhatsApp or LinkedIn:

1. Make a 1200×630 PNG and save it here as `og-image.png`.
2. Add this to the `<head>` of both files, with your real domain:

   ```html
   <meta property="og:image" content="https://YOUR-DOMAIN/og-image.png">
   <meta property="og:image:width" content="1200">
   <meta property="og:image:height" content="630">
   ```
