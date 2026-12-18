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
or double-click `index.html` in your browser. This page lists every entry and links into each one.

### 2. Add a new free resource (one-line Markdown)
```bash
mkdir -p docs/data
cat > docs/data/<new-app-name>.md << 'EOF'
# <app title>

Platform: ...
Region coverage: ...
Data export: ...
Offline capability: ...
EOF
```
Then commit the file. See `scripts/link-check.mjs` to verify all links resolve after adding.

### 3. Link-check routine
```bash
node scripts/link-check.mjs
```
It scans every `.md` and `.html` file for broken URLs and reports missing local references.

### 4. Run automated tests
```bash
npm install          # installs node --test runner
npm test             # runs tests/unit.test.js with node --test
```

## How to use

- **Apps** → pick a free mobile app (e.g., Merlin Bird ID, eBird Lite).
- **Checklists** → pick a regional PDF or CSV checklist (e.g., Indiana Spring Checklist).
- **Migration alerts** → filter by species and date range.
- **Citizen science** → find projects like eBird observations, iNaturalist, Audubon.
- **Hotspots** → public maps showing where birds are seen; download for offline use.

All pages are static HTML served from this folder. No server setup needed beyond opening the folder in a browser.

## Credits & Contact

This project is built by **Asdale Dynamics, LLC**. For questions, contact the team at dylanasdale.github.io or via email. All code is open source under the MIT license.

---
*Copyright (c) 2026 Asdale Dynamics, LLC.*
Credit: Asdale Dynamics, LLC.