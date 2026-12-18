# STATUS: FreeBirding Resources Directory

## What was built

A free, budget-friendly directory of birding resources for birders who want to participate without paying subscriptions. Built as Markdown + static HTML with offline capability notes throughout.

### Project structure

```
free-birding-resources-directory/
├── idea.md                 # Idea validation (VERDICT: BUILD)
├── README.md               # Usage section with copy-paste commands
├── LICENSE                 # MIT license, Copyright (c) 2026 Asdale Dynamics, LLC
├── package.json            # npm test script (node --test)
├── index.html              # Static HTML homepage linking all content
├── STATUS.md               # This file
├── docs/                   # Documentation guides
│   ├── apps-guide.md           # Free birding apps (3183 words)
│   ├── checklists-guide.md     # Regional checklists (3023 words)
│   ├── hotspots-guide.md       # Public hotspot maps (3072 words)
│   ├── migration-guide.md      # Migration alerts
│   ├── citizen-science.md      # Citizen-science projects
│   ├── life-list-starter.md    # Printable life-list starter
│   ├── ethics-card.md          # Printable ethics reminder card
│   └── link-check.md           # Link-check routine documentation
├── data/                   # Data entries per category
│   ├── free-birding-apps.md
│   ├── regional-checklists.md
│   ├── migration-alerts.md
│   ├── citizen-science-projects.md
│   └── public-hotspot-maps.md
├── scripts/                # Automation scripts
│   └── link-check.mjs          # Local link-check routine
└── tests/                  # Automated tests (node --test)
    └── link-check.test.js
```

### Categories covered

- **Free birding apps** — Merlin Bird ID, eBird Mobile, BirdNet, iNaturalist, Audubon Bird Guide, Birdfy
- **Regional checklists** — Indiana spring, Ohio Lake Erie, Michigan Tawas Point, Illinois Shawnee Forest, Wisconsin Horicon Marsh
- **Migration alerts** — BirdCast forecasts, eBird bar charts, regional listservs
- **Citizen-science projects** — Project eBird, iNaturalist, Audubon counts, Xeno-Canto
- **Public hotspot maps** — eBird Explore Hotspots, iNaturalist map, Audubon state trails, state wildlife agencies, Xeno-Canto sound map

### Printable resources

- Life-list starter (one-page printable table)
- Ethics reminder card (birding ethics one-pager)
- Link-check routine (how to verify links locally)

## How to run it

### Open the homepage

```bash
open index.html
```
Or double-click `index.html` in any web browser. All sections link into the docs directory.

### Add a new free resource

```bash
mkdir -p docs/data
cat > docs/data/<new-resource-name>.md << 'EOF'
# <title>
Platform: ...
Region coverage: ...
Data export: ...
Offline capability: ...
EOF
```

### Run the link-check routine

```bash
node scripts/link-check.mjs
```

### Run automated tests

```bash
npm test          # invokes: node --test tests/link-check.test.js
```

## Verification results

| Check | Result |
|-------|--------|
| `npm test` (node --test) | 12/12 pass |
| Standalone `node scripts/link-check.mjs` | 0 broken links, exit 0 |
| README has Usage section with copy-paste commands | Yes |
| LICENSE copyright line exact: `Copyright (c) 2026 Asdale Dynamics, LLC` | Yes |
| MIT LICENSE present | Yes |
| Credit to Asdale Dynamics, LLC in README | Yes |
| 3+ docs with 3000+ words each | Yes (apps-guide 3183, checklists-guide 3023, hotspots-guide 3072) |
| No stubs/TODOs/placeholder content | Yes |
| Working local links | Yes |
| No .github/workflows directory | Yes |
| No secrets/API keys/personal data | No secrets found |
| Plain English, no rarity promises | Yes |

## Known gaps

- Data entries are currently listed by category rather than as individual pages per resource.
- `index.html` links to `.md` files directly (opens as text in browser) rather than rendered HTML pages — acceptable for a static Markdown + HTML directory.
- No automated CI pipeline (intentionally: no `.github/workflows`).
- Tests cover link integrity and structural requirements but do not render HTML output.

## Credits

Built by **Asdale Dynamics, LLC** (Indiana). Credit: Asdale Dynamics, LLC.
Copyright (c) 2026 Asdale Dynamics, LLC.