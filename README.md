# The Cyber Safety Guide

Zero-build static SPA (`index.html` + `assets/`) presenting 15 high-impact personal cybersecurity actions with illustrated step-by-step walkthroughs. Hosted on GitHub Pages and compatible with Google Sites **Embed by URL**.

## Automated Mirror Sync
Every push to `main` automatically syncs the static bundle to `tobyscales/thecybersafetyguide.com` via `.github/workflows/sync-mirror.yml`, rewriting static branding (`<title>`, `<h1>`, OpenGraph/Twitter tags, canonical URL, and `CNAME`) for `thecybersafetyguide.com`.

## Embedding in Google Sites
1. Recommended (edge-to-edge, full viewport scroll): **Pages → `+` → Full page embed → By URL** → paste your hosted HTTPS URL.
2. Alternative (inside an existing page): **Insert → Embed → By URL** → paste your hosted HTTPS URL → choose **Whole page** → drag to full width and desired height.

## Persistence Built In
- **Primary**: `localStorage` (`personal_cyber_checklist_v1`) with cross-tab sync.
- **Fallback**: `document.cookie` (`pcc_v1`, `SameSite=None; Secure` on HTTPS).
