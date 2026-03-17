# StellarThrone.games — Migration to Vercel Plan

## Overview
Migrate the static StellarThrone.games website from GitHub Pages to Vercel. The site is a zero-build static HTML/CSS/JS site with a custom domain (`www.stellarthrone.games`). Reference: current deployment uses GitHub Pages with a CNAME file.
Current status: Phase 1 in progress.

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

## Phase 1: Custom Domain Configuration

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

## Phase 2: Cleanup & Disable GitHub Pages

**Goal:** Remove old GitHub Pages deployment so there's no conflicting hosting.
**Estimated Effort:** 15 minutes

### Deliverables
- GitHub Pages disabled on the repo
- Git LFS `.gitattributes` reviewed (Vercel doesn't use LFS)
- Repo cleaned of GitHub Pages artifacts

### Tasks
- [ ] Disable GitHub Pages in repo Settings → Pages
- [ ] Remove or update `.gitattributes` LFS tracking if Vercel has issues with LFS-tracked files
- [ ] Verify no other GitHub Pages config remains (no `gh-pages` branch, no workflow files)
- [ ] Confirm the site still works after cleanup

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
| CORS proxy issues on Vercel | RSS feed fails to load | Low | CORS proxies are external services, not tied to hosting; no change expected |

## Timeline
- Phase 0 → Phase 1: Start domain config only after verifying the preview deploy works.
- Phase 1 → Phase 2: Disable GitHub Pages only after DNS is fully propagated and Vercel is confirmed serving the site.
