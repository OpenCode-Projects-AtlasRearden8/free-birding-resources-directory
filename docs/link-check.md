# Link-Check Routine

This page documents the link-check routine used in this directory. Run it from the folder root:

```bash
node scripts/link-check.mjs
```

## What it does

The routine scans every `.md` and `.html` file in the folder (and in `docs/` and `data/`) for local references:

- Markdown links to files: `[text](apps-guide.md)` or `[text](checklists-guide.md)` — these show the link syntax; real links use relative paths to existing files.
- HTML links to local files (code block example):
  ```html
  <a href="apps-guide.md">Apps Guide</a>
  <img src="apps-guide.md" alt="example">
  ```
- Bare paths mentioned in plain text are ignored (only links are checked).

For each local link, it resolves the path relative to the file containing the link. If the target file does not exist, the link is reported as broken. The routine also checks that all files are valid (basic HTML parse via regex for anchor presence is not required).

## Output

The routine prints one line per file scanned and a final summary:

```
Scanning md files...
Scanning html files...
Found broken links:
- docs/apps-guide.md -> apps.md (missing)
...
Broken links: 0
```

Exit code is `0` if there are no broken links, otherwise `1`.

## Files covered

| Path | Type |
|------|------|
| `*.md` (root) | Markdown links |
| `docs/*.md` | Markdown links |
| `data/*.md` | Markdown links |
| `*.html` (root) | HTML links |
| `docs/*.html`, `data/*.html` (if any) | HTML links |

## How to add a local link

- In Markdown: `[Apps Guide](apps-guide.md)`
- In HTML: `<a href="apps-guide.md">Apps Guide</a>`

Always use relative paths from the containing file. The routine resolves them relative to the file, so a link from the root README to `docs/apps-guide.md` must use exactly that path.

## Verification

- `node scripts/link-check.mjs` — check that all links resolve.
- `npm test` — runs the node test suite, including link checks and file validation.

---

*Last updated: December 2026.*