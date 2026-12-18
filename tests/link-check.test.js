// Automated test suite for FreeBirding Resources Directory
// Run with: npm test  (which invokes: node --test tests/link-check.test.js)

// We use Node's built-in test runner (node --test) with assert module.

import { readFileSync, statSync } from 'fs';
import { resolve, dirname, join } from 'path';
import { describe, it, before, beforeEach } from 'node:test';
import { strict as assert } from 'node:assert';

const ROOT = resolve('..');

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
    assert.strict(content.includes('## Quick Start (copy-paste)') || content.includes('### 1. Open the homepage'), true, 'README missing Usage section header');
  });

  it('contains copy-paste commands', () => {
    const hasCommands = content.includes('open index.html') ||
                        content.includes('mkdir -p docs/data') ||
                        content.includes('node scripts/link-check.mjs') ||
                        content.includes('npm test');
    assert.strict(hasCommands, true, 'README missing copy-paste commands');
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
    const hasLine = lines.some(l => l.trim() === expected);
    assert.strict(hasLine, true, `Missing exact copyright line "${expected}"`);
  });
});

// ----- Test 3: At least 3 docs with 3000+ words -----

describe('Documentation word counts', () => {
  let docs;

  before(() => {
    const docFiles = ['docs/apps-guide.md', 'docs/checklists-guide.md', 'docs/hotspots-guide.md'];
    docs = docFiles.map(f => ({ file: f, count: wordCount(readMdContent(f)) }));
  });

  it('apps-guide.md >= 3000 words', () => {
    assert.strict(docs.find(d => d.file === 'docs/apps-guide.md').count >= 3000, true);
  });

  it('checklists-guide.md >= 3000 words', () => {
    assert.strict(docs.find(d => d.file === 'docs/checklists-guide.md').count >= 3000, true);
  });

  it('hotspots-guide.md >= 3000 words', () => {
    assert.strict(docs.find(d => d.file === 'docs/hotspots-guide.md').count >= 3000, true);
  });
});

// ----- Test 4: No stubs, TODOs, or placeholder content in docs -----

describe('No stubs or placeholders', () => {
  const docFiles = ['docs/apps-guide.md', 'docs/checklists-guide.md', 'docs/hotspots-guide.md', 'README.md', 'LICENSE'];

  for (const f of docFiles) {
    it(`does not contain TODO in ${f}`, () => {
      const content = readMdContent(f);
      const hasTodo = /TODO|FIXME|XXX|placeholder|stub/i.test(content);
      assert.strict(hasTodo, false, `${f} contains TODO/FIXME/placeholder`);
    });
  }
});

// ----- Test 5: Link-check passes -----

describe('Link check', () => {
  it('all local links resolve', () => {
    const { default: linkCheck } = await import('../scripts/link-check.mjs');
    // link-check.mjs exits 0 on success, 1 on failure
    // We verify by checking that all referenced files exist
    const mdFiles = [];
    function collectMd(dir) {
      const entries = require('fs').readdirSync(resolve(ROOT, dir), { withFileTypes: true });
      for (const entry of entries) {
        const full = resolve(dir, entry.name);
        if (entry.isDirectory() && !entry.name.startsWith('.')) {
          collectMd(full);
        } else if (entry.name.endsWith('.md')) {
          mdFiles.push(full);
        }
      }
    }
    collectMd(ROOT);

    let broken = 0;
    for (const file of mdFiles) {
      const content = readFileSync(file, 'utf-8');
      // Check markdown links [text](target)
      const mdRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
      let match;
      while ((match = mdRegex.exec(content)) !== null) {
        const target = match[2];
        if (!target.startsWith('http') && !target.startsWith('mailto:') && !target.startsWith('#')) {
          try {
            const resolved = require('path').resolve(require('path').dirname(file), target.split('#')[0]);
            require('fs').statSync(resolved);
          } catch {
            broken++;
          }
        }
      }
    }

    assert.strict(broken, 0, `Found ${broken} broken local links`);
  });
});