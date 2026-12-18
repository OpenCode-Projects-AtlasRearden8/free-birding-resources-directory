# FreeBirding Resources Directory

A free, budget-friendly directory of birding resources for birders who want to participate without paying subscriptions. Every entry notes **platform**, **region coverage**, **data export** options, and **offline capability**.

## What's inside

- **Free birding apps**
- **Regional checklists**
- **Migration alerts**
- **Citizen-science projects**
- **Public hotspot maps**

All resources are free (not freemium). No API keys required. Everything lives locally so you can read it off your phone or laptop even when you're offline.

## Quick Start (copy-paste commands)

### 1. Open the homepage
```bash
open index.html
```
or double-click `index.html` in your browser. This page lists every entry and links into each section.

### 2. Add a new free resource
```bash
mkdir -p docs/data
cat > docs/data/<new-resource-name>.md << 'EOF'
# <resource title>

Platform: ...
Region coverage: ...
Data export: ...
Offline capability: ...
EOF
```
Then run the link-check routine to verify your new links resolve.

### 3. Link-check routine
```bash
node scripts/link-check.mjs
```
It scans every `.md` and `.html` file for broken links and reports missing local references. Exit code `0` means all links are valid.

### 4. Run automated tests
```bash
npm test             # runs tests/link-check.test.js with node --test
```

## How to use each section

- **Apps** → pick a free mobile app (Merlin Bird ID, eBird Mobile, BirdNet, iNaturalist, Audubon Bird Guide, Birdfy).
- **Checklists** → pick a regional PDF or CSV checklist (Indiana spring, Ohio Lake Erie, Michigan Tawas Point).
- **Migration alerts** → check BirdCast forecasts, eBird bar charts, or regional listservs.
- **Citizen science** → contribute observations to eBird, iNaturalist, Audubon counts, or Xeno-Canto.
- **Hotspots** → public maps showing where birds are seen; download maps for offline use.

All pages are static HTML and Markdown served from this folder. No server setup needed — just open the folder in a browser. Everything works offline after the initial download.

## Printable resources

- **Life-list starter** — one-page starter life list you can print and fill by hand (`docs/life-list-starter.md`).
- **Ethics reminder card** — birding ethics one-pager to carry in your bag (`docs/ethics-card.md`).

## Credits & Contact

This project is built by **Asdale Dynamics, LLC** (Indiana). Credit: Asdale Dynamics, LLC.

Copyright (c) 2026 Asdale Dynamics, LLC. All content is open source under the MIT license — see `LICENSE`.

Plain English. No rarity promises. No subscriptions required.