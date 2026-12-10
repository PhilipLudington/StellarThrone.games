# StellarThrone.games — Migration to Vercel Plan

## Overview
Migrate the static StellarThrone.games website from GitHub Pages to Vercel. The site is a zero-build static HTML/CSS/JS site with a custom domain (`www.stellarthrone.games`). Reference: current deployment uses GitHub Pages with a CNAME file.
Current status: Complete (2026-12-10).

## Next Up

**Blocks when:** a visitor to www.stellarthrone.games would see it — a broken page, asset or Latest Posts box.

- [x] Latest Posts shows only Stellar Throne posts, with an empty state — Philip
      (2026-12-09): *"let's restrict what is displayed to Stellar Throne on
      StellarThrone.games"*; the box stays. `script.js` already filters entries by the
      `stellar-throne` category (a17da46). Still to do: (1) fetch
      `https://www.mrphilgames.com/feed.xml` directly and delete the three CORS proxies:
      the feed sends `access-control-allow-origin: *`, and every proxy fails today
      (corsproxy.io 403, allorigins times out, cors-anywhere 303), so the box always shows
      "Unable to load posts" (curl, 2026-12-10); the bare domain answers 301 to www;
      (2) when no entry carries the tag, show a link to https://www.mrphilgames.com/blog
      in the box instead of the blank list left today. The feed is RSS 2.0 with the whole
      archive (246 items, 45 tagged `stellar-throne`, curl 2026-12-10), so no per-tag feed
      is needed. Any new page
      copy keeps the traditional-full-4X positioning with no time or match-length claims.
      (mail from MrPhilGames.com, 2026-12-09: `stellarthrone-site-feed-and-positioning`,
      `stellarthrone-feed-only-stellar-throne`) (Philip, 2026-12-09)
      A feed with no `<item>` at all also has no tagged entry, so it shows the same `/blog` empty state, replacing "No posts found in the feed." (rule: this item's own "when no entry carries the tag")
      One loader survives, `loadPostHavenFeed()`, fetching the www URL directly; `loadPostHavenFeedDirect()` and the PLAN.md Risk Register row "CORS proxy issues" are deleted (builder's choice)
      Verified by: loading www.stellarthrone.games shows the newest 10 `stellar-throne` posts of the live feed, newest first, and no untagged post — answer key: the live feed `https://www.mrphilgames.com/feed.xml`, which this repo does not write (rule: plan-format.md § Verified by)
      Empty state: grey calm text "No Stellar Throne posts yet. Read the dev blog at mrphilgames.com/blog", the link opening in a new tab like the post cards (Philip, 2026-12-10)
      Feed cannot be loaded: keep the red "Unable to load posts at this time." and add the same mrphilgames.com/blog link under it (Philip, 2026-12-10)
      Reviewed: 2026-12-10 3b552570 (gaps 5, Philip 2)
      (completed 2026-12-10)

## Phase 0: Vercel Project Setup ✅
**Status:** Complete (2026-03-16)

**Goal:** Create the Vercel project and confirm the site deploys correctly on the default `.vercel.app` domain.
**Estimated Effort:** 1 hour

### Deliverables
- Vercel project linked to the `PhilipLudington/StellarThrone.games` GitHub repo
- Site live on `*.vercel.app` preview URL
- `vercel.json` configuration file (if needed)

### Tasks
- [x] Install Vercel CLI (`npm i -g vercel`) if not already installed (completed 2026-03-16, v50.32.5 already present)
- [x] Log in to Vercel (`vercel login`) or use the Vercel dashboard (completed 2026-03-16, logged in as mrphil-4837)
- [x] Import the GitHub repo as a new Vercel project (Framework Preset: "Other", no build command, output directory: `.`) (completed 2026-03-16)
- [x] Verify the site loads correctly on the `.vercel.app` preview URL (completed 2026-03-16, live at https://stellar-throne-games.vercel.app)
- [x] Add `vercel.json` if any configuration is needed (headers, redirects, etc.) (completed 2026-03-16, not needed — site works without it)

### Testing Strategy
- Visit the `.vercel.app` URL and confirm the page renders, logo loads, and RSS feed posts appear.

---

## Phase 1: Custom Domain Configuration ✅
**Status:** Complete (2026-12-10; tasks done 2026-03-16, the apex redirect confirmed 2026-12-10)

**Goal:** Point `www.stellarthrone.games` to Vercel and confirm HTTPS works.
**Estimated Effort:** 1 hour (plus up to 48h for DNS propagation)

### Deliverables
- `www.stellarthrone.games` serving from Vercel with HTTPS
- DNS records updated at domain registrar
- Apex domain (`stellarthrone.games`) redirecting to `www`

### Tasks
- [x] Add `www.stellarthrone.games` as a custom domain in the Vercel project settings (completed 2026-03-16)
- [x] Add `stellarthrone.games` (apex) as a custom domain so Vercel handles the redirect (completed 2026-03-16)
- [x] Update DNS records at the domain registrar (completed 2026-03-16, awaiting propagation)
  - `www` → CNAME to `cname.vercel-dns.com`
  - `@` (apex) → A record to Vercel's IP (216.150.1.1, replacing old GitHub Pages IP 192.64.119.188)
- [x] Wait for DNS propagation and verify HTTPS certificate is provisioned (completed 2026-03-16, www verified; apex propagating)
- [x] Remove the `CNAME` file from the repo (no longer needed for Vercel) (completed 2026-03-16)

### Testing Strategy
- `curl -I https://www.stellarthrone.games` returns 200 with Vercel headers.
- `curl -I https://stellarthrone.games` redirects to `www`.
- HTTPS certificate is valid (no browser warnings).

---

## Phase 2: Cleanup & Disable GitHub Pages ✅
**Status:** Complete (2026-12-10)

**Goal:** Remove old GitHub Pages deployment so there's no conflicting hosting.
**Estimated Effort:** 15 minutes

### Deliverables
- GitHub Pages disabled on the repo
- Git LFS `.gitattributes` reviewed (Vercel doesn't use LFS)
- Repo cleaned of GitHub Pages artifacts

### Tasks
- [x] Disable GitHub Pages, by `gh api -X DELETE repos/PhilipLudington/StellarThrone.games/pages` (departed: run by a session at Philip's word, not in Settings; the Pages URL already answered 404) (completed 2026-12-10)
- [x] Remove or update `.gitattributes` LFS tracking if Vercel has issues with LFS-tracked files
      No file is in LFS today (`git lfs ls-files` empty), but `*.svg`, `*.jpg`, `*.jpeg` and `*.gif` are still tracked, so a web image added later would be served as a broken pointer file, as the PNG logo was on Pages (code: fbd49e6)
      End state: keep `*.psd` and `*.ai` (design files the site never serves) and drop the four web image patterns, which makes the Risk Register's "LFS is only used for design source files (.psd, .ai)" true (rule: PLAN.md § Risk Register)
      The Risk Register row stays as written, since it matches the end state; the completion note records what was dropped (builder's choice)
      Verified by: `git check-attr filter` reports `lfs` for `a.psd` and `a.ai` and `unspecified` for `a.svg`, `a.jpg`, `a.jpeg`, `a.gif` and `a.png`, and `git lfs ls-files` stays empty — answer key: the Risk Register row "LFS is only used for design source files (.psd, .ai)", which this item does not change (rule: plan-format.md § Verified by)
      Reviewed: 2026-12-10 36ba7521 (gaps 5, Philip 0)
      (completed 2026-12-10: dropped `*.svg`, `*.jpg`, `*.jpeg`, `*.gif`; `*.psd` and `*.ai` stay in LFS)
- [x] Verify no other GitHub Pages config remains (no `gh-pages` branch, no workflow files)
      In git, nothing is left: origin has only `main` (no `gh-pages`), no commit ever held a `.github/` folder or `.nojekyll`, and `CNAME` was deleted in 2ab0092 (code: `git ls-remote origin`, `git log --all -- .github .nojekyll CNAME`, 2026-12-10)
      On GitHub, two leftovers remain: the `github-pages` environment (17 deployment records, beside Vercel's `Preview` and `Production`) and the built-in `pages-build-deployment` workflow, listed `active` with 4 runs; `has_pages` reads false and the Pages endpoint answers 404 (code: `gh api repos/PhilipLudington/StellarThrone.games/{environments,actions/workflows,pages}`, 2026-12-10)
      The completion note lists every place checked (remote branches, `.github/`, `CNAME`, `.nojekyll`, `has_pages`, environments, Actions workflows) and what was found or removed (builder's choice)
      Delete the `github-pages` environment and its deployment records; Vercel's `Preview` and `Production` are left alone (Philip, 2026-12-10)
      Delete the 4 run records of GitHub's built-in "pages build and deployment" workflow, which removes it from the Actions list (Philip, 2026-12-10)
      Verified by: `git ls-remote origin` lists no `gh-pages`, `gh api .../pages` answers 404, and `gh api .../environments` and `.../actions/workflows` show only what Philip's answers keep — answer key: GitHub's own records of the repo, which this item does not write (rule: plan-format.md § Verified by)
      Reviewed: 2026-12-10 3255d6c4 (gaps 5, Philip 3)
      (completed 2026-12-10: checked remote branches (only `main`), `.github/`, `CNAME` and `.nojekyll` (none in any commit), `has_pages` (false; Pages endpoint 404); removed the `github-pages` environment with its 17 deployment records and the 4 runs of `pages-build-deployment`, which leaves no workflow listed; `Preview` and `Production` remain)
- [x] Confirm the site still works after cleanup
      "Serves correctly" means Phase 1's checks still hold: `https://www.stellarthrone.games` answers 200 with Vercel headers and a valid certificate, and `https://stellarthrone.games` redirects to `www` (rule: PLAN.md § Phase 1 Testing Strategy)
      The Pages URL checked is GitHub's project-site address `https://philipludington.github.io/StellarThrone.games/`; the old apex IP is not a Pages URL (builder's choice)
      Every file `index.html` loads is checked, `styles.css` and `script.js` beside the logo and three favicons, and each image must be its real bytes (PNG or ICO signature and type), never a Git LFS pointer stub, the failure Pages once showed for the logo (code: index.html; rule: PLAN.md § Risk Register) (builder's choice)
      The Latest Posts feed is checked as Phase 0 checked it: `https://www.mrphilgames.com/feed.xml` answers 200 with `access-control-allow-origin: *` and holds at least one `stellar-throne` item, which `script.js` renders (rule: PLAN.md § Phase 0 Testing Strategy; code: script.js) (builder's choice)
      A failed check is not fixed here: it goes to `## Next Up` under its "Blocks when", and this item stays unchecked until that line is done (rule: PLAN.md § Next Up "Blocks when"; global CLAUDE.md § Found issues)
      The completion note lists each URL checked and what it answered, and Phase 2's heading and the Overview's status line are marked complete when this, its last task, is checked (builder's choice)
      Verified by: each check above answers as Phase 2's Testing Strategy, Phase 1's and Phase 0's say — answer key: those Testing Strategy lines and the live responses of Vercel, GitHub and the feed host, none of which this item writes (rule: plan-format.md § Verified by)
      Reviewed: 2026-12-10 8b57a5b8 (gaps 7, Philip 0)
      (completed 2026-12-10: `https://www.stellarthrone.games` 200, `server: Vercel`, certificate verified; `https://stellarthrone.games` 307 to `https://www.stellarthrone.games/`, certificate verified; `https://philipludington.github.io/StellarThrone.games/` 404; `index.html`, `styles.css`, `script.js`, the logo and the three favicons all 200 and byte-identical to `main`, the images real PNG and ICO files; `https://www.mrphilgames.com/feed.xml` 200 with `access-control-allow-origin: *`, 246 items, `stellar-throne` entries present; no check failed)

### Testing Strategy
- GitHub Pages URL returns 404.
- `www.stellarthrone.games` continues to serve correctly from Vercel.
- All assets (logo, favicons) load without errors.

---

## Risk Register

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| DNS propagation delay | Site unreachable for up to 48h | Medium | Lower TTL before switching; keep GitHub Pages active until Vercel DNS is confirmed |
| Git LFS assets not served by Vercel | Broken images | Low | LFS is only used for design source files (.psd, .ai); PNGs are not LFS-tracked |

## Timeline
- Phase 0 → Phase 1: Start domain config only after verifying the preview deploy works.
- Phase 1 → Phase 2: Disable GitHub Pages only after DNS is fully propagated and Vercel is confirmed serving the site.
