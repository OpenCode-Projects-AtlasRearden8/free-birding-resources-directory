// Automated test suite for FreeBirding Resources Directory
// Run with: npm test  (which invokes: node --test tests/link-check.test.js)

// Node.js built-in test runner with assert module.

import { readFileSync, readdirSync, statSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { describe, it, before } from 'node:test';
import { strict as assertStrict, strictEqual as assertEqual } from 'node:assert';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, '..');

function readFilePath(p) {
  return resolve(ROOT, p);
}

function readMdContent(p) {
  return readFileSync(readFilePath(p), 'utf-8');
}

function wordCount(md) {
  return md.split(/\s+/).length;
}

// ----- Test 1: README.md has a Usage section with copy-paste commands -----

describe('README.md', () => {
  let content;

  before(() => {
    content = readMdContent('README.md');
  });

  it('contains a Usage section', () => {
    assertEqual(
      content.includes('## Quick Start (copy-paste)') ||
        content.includes('### 1. Open the homepage'),
      true,
      'README missing Usage section header',
    );
  });

  it('contains copy-paste commands', () => {
    const hasCommands =
      content.includes('open index.html') ||
      content.includes('mkdir -p docs/data') ||
      content.includes('node scripts/link-check.mjs') ||
      content.includes('npm test');
    assertEqual(hasCommands, true, 'README missing copy-paste commands');
  });
});

// ----- Test 2: LICENSE has correct copyright line -----

describe('LICENSE', () => {
  let content;

  before(() => {
    content = readMdContent('LICENSE');
  });

  it('contains exact copyright line', () => {
    const expected = 'Copyright (c) 2026 Asdale Dynamics, LLC';
    const lines = content.split('\n');
    const hasLine = lines.some((l) => l.trim() === expected);
    assertEqual(hasLine, true, `Missing exact copyright line "${expected}"`);
  });
});

// ----- Test 3: At least 3 docs with 3000+ words -----

describe('Documentation word counts', () => {
  let docs;

  before(() => {
    const docFiles = [
      'docs/apps-guide.md',
      'docs/checklists-guide.md',
      'docs/hotspots-guide.md',
    ];
    docs = docFiles.map((f) => ({
      file: f,
      count: wordCount(readMdContent(f)),
    }));
  });

  it('apps-guide.md >= 3000 words', () => {
    const count = docs.find((d) => d.file === 'docs/apps-guide.md').count;
    assertEqual(count >= 3000, true, 'apps-guide.md below 3000 words');
  });

  it('checklists-guide.md >= 3000 words', () => {
    const count = docs.find((d) => d.file === 'docs/checklists-guide.md').count;
    assertEqual(count >= 3000, true, 'checklists-guide.md below 3000 words');
  });

  it('hotspots-guide.md >= 3000 words', () => {
    const count = docs.find((d) => d.file === 'docs/hotspots-guide.md').count;
    assertEqual(count >= 3000, true, 'hotspots-guide.md below 3000 words');
  });
});

// ----- Test 4: No stubs, TODOs, or placeholder content in docs -----

describe('No stubs or placeholders', () => {
  const docFiles = [
    'docs/apps-guide.md',
    'docs/checklists-guide.md',
    'docs/hotspots-guide.md',
    'README.md',
    'LICENSE',
  ];

  before(() => {
    // verify files exist
    for (const f of docFiles) {
      const p = readFilePath(f);
      try {
        readFileSync(p, 'utf-8');
      } catch {
        assertEqual(false, true, `${f} not found at ${p}`);
      }
    }
  });

  for (const f of docFiles) {
    it(`does not contain TODO in ${f}`, () => {
      const content = readMdContent(f);
      const hasTodo = /TODO|FIXME|XXX|placeholder|stub/i.test(content);
      assertEqual(hasTodo, false, `${f} contains TODO/FIXME/placeholder`);
    });
  }
});

// ----- Test 5: Link check - all local markdown links resolve -----

describe('Local markdown links', () => {
  it('no broken local links in markdown files', () => {
    // Collect all .md files
    const mdFiles = [];
    function collect(dir) {
      const entries = readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        const full = resolve(dir, entry.name);
        if (entry.isDirectory() && !entry.name.startsWith('.')) {
          collect(full);
        } else if (entry.name.endsWith('.md')) {
          mdFiles.push(full);
        }
      }
    }
    collect(ROOT);

    let broken = 0;
    const mdRegex = /\[([^\]]+)\]\(([^)]+)\)/g;

    for (const file of mdFiles) {
      const content = readFileSync(file, 'utf-8');
      let match;
      while ((match = mdRegex.exec(content)) !== null) {
        const target = match[2];
        // Skip external links, mailto, anchors
        if (
          target.startsWith('http') ||
          target.startsWith('mailto:') ||
          target.startsWith('#')
        )
          continue;
        try {
          const resolved = resolve(dirname(file), target.split('#')[0]);
          statSync(resolved);
        } catch {
          broken++;
        }
      }
    }

    assertEqual(
      broken,
      0,
      `Found ${broken} broken local links across ${mdFiles.length} markdown files`,
    );
  });
});