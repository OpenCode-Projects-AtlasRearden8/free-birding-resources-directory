#!/usr/bin/env node
/**
 * Link-check routine for FreeBirding Resources Directory.
 * Scans all .md and .html files for local links and verifies targets exist.
 */

import { readFileSync, readdirSync, statSync } from 'fs';
import { resolve, dirname, extname, basename, join } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, '..');

const EXTENSIONS = ['.md', '.html'];
const LINK_REGEX_MD = /\[([^\]]+)\]\(([^)]+)\)/g;
const LINK_REGEX_HTML = /href\s*=\s*["']([^"']+)["']/gi;
const SRC_REGEX_HTML = /src\s*=\s*["']([^"']+)["']/gi;

function findFiles(dir, exts = EXTENSIONS) {
  let files = [];
  const entries = readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = resolve(dir, entry.name);
    if (entry.isDirectory()) {
      if (!entry.name.startsWith('.') && entry.name !== 'node_modules') {
        files = files.concat(findFiles(full, exts));
      }
    } else if (exts.some(e => entry.name.endsWith(e))) {
      files.push(full);
    }
  }
  return files;
}

function extractLinks(content, filePath) {
  const links = [];
  const relDir = dirname(filePath);

  // Markdown links
  let match;
  while ((match = LINK_REGEX_MD.exec(content)) !== null) {
    const target = match[2];
    if (!target.startsWith('http') && !target.startsWith('mailto:') && !target.startsWith('#')) {
      const resolved = resolve(relDir, target.split('#')[0]);
      links.push({ source: filePath, target, resolved, type: 'markdown' });
    }
  }

  // HTML href links
  while ((match = LINK_REGEX_HTML.exec(content)) !== null) {
    const target = match[1];
    if (!target.startsWith('http') && !target.startsWith('mailto:') && !target.startsWith('#')) {
      const resolved = resolve(relDir, target.split('#')[0]);
      links.push({ source: filePath, target, resolved, type: 'html-href' });
    }
  }

  // HTML src links
  while ((match = SRC_REGEX_HTML.exec(content)) !== null) {
    const target = match[1];
    if (!target.startsWith('http') && !target.startsWith('mailto:') && !target.startsWith('#')) {
      const resolved = resolve(relDir, target.split('#')[0]);
      links.push({ source: filePath, target, resolved, type: 'html-src' });
    }
  }

  return links;
}

function checkLinks() {
  const files = findFiles(ROOT);
  const allLinks = [];
  const broken = [];

  console.error(`Scanning ${files.length} files...`);

  for (const file of files) {
    const content = readFileSync(file, 'utf-8');
    const links = extractLinks(content, file);
    allLinks.push(...links);
  }

  console.error(`Found ${allLinks.length} local links to check.`);

  for (const link of allLinks) {
    try {
      statSync(link.resolved);
    } catch {
      broken.push(link);
    }
  }

  if (broken.length > 0) {
    console.error('\nBroken links:');
    for (const b of broken) {
      console.error(`  ${b.source} -> ${b.target} (resolved to ${b.resolved})`);
    }
  } else {
    console.error('\nAll local links OK.');
  }

  console.error(`\nTotal files: ${files.length}`);
  console.error(`Total local links: ${allLinks.length}`);
  console.error(`Broken links: ${broken.length}`);

  return broken.length === 0 ? 0 : 1;
}

const exitCode = checkLinks();
process.exit(exitCode);