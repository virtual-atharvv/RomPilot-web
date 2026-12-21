#!/usr/bin/env node
/**
 * Build-time landing-page truth checker (O10 truth specification).
 * Runs after `vite build` and fails the build if any verified current-state
 * claim or required safety label drifts.
 */
import fs from 'node:fs';
import path from 'node:path';

const failures = [];
const fail = (message) => failures.push(message);

const distDir = path.resolve('dist');
if (!fs.existsSync(distDir)) {
  console.error('FAIL: dist/ missing; run vite build before check-claims.mjs');
  process.exit(1);
}

const distFiles = [
  path.join(distDir, 'index.html'),
  ...fs
    .readdirSync(path.join(distDir, 'assets'))
    .filter((name) => name.endsWith('.js'))
    .map((name) => path.join(distDir, 'assets', name)),
];

let renderText = distFiles
  .filter((file) => fs.existsSync(file))
  .map((file) => fs.readFileSync(file, 'utf8'))
  .join('\n');

if (!renderText) {
  fail('no built HTML/JS text found in dist/');
}

const requiredStrings = [
  'Writes Disabled (Nightly Safe)',
  '0 real phones flashed',
  'Unsigned Draft — Experimental (0 units tested)',
  'Experimental / Unsigned Draft',
  'signed production recipes',
  'unsigned drafts',
  'real_flash_enabled: false',
  'SHA256SUMS',
  '2/10',
  '809',
  'https://github.com/virtual-atharvv/RomPilot/releases',
  'https://github.com/virtual-atharvv/RomPilot/releases/tag/nightly',
  'Droid-Developers',
  'bootloader-unlock-brands-2026',
  '/sdcard/DCIM',
  'Pictures',
  'Documents',
  'Download',
];

for (const text of requiredStrings) {
  if (!renderText.includes(text)) {
    fail(`required truth text missing from built landing page: ${text}`);
  }
}

const unsignedDrafts = JSON.parse(
  fs.readFileSync(path.resolve('src/data/unsigned-drafts.json'), 'utf8'),
);
const expectedDrafts = [
  'bluejay',
  'cupid',
  'dubai',
  'kebab',
  'lemonade',
  'lynx',
  'panther',
  'shiba',
];
if (!Array.isArray(unsignedDrafts.drafts) || unsignedDrafts.drafts.length !== 8) {
  fail('unsigned draft count drifted from the 8 registry/recipes drafts');
}
const actualDrafts = (unsignedDrafts.drafts || []).map((d) => d.codename).sort();
if (JSON.stringify(actualDrafts) !== JSON.stringify(expectedDrafts)) {
  fail(`unsigned draft codenames drifted: ${actualDrafts.join(', ')}`);
}

const signedDevices = JSON.parse(fs.readFileSync(path.resolve('src/data/devices.json'), 'utf8'));
if (!Array.isArray(signedDevices)) {
  fail('src/data/devices.json must be an array from export-pages');
} else {
  // Pre-O1 truth state: no production-trusted devices.json exists until Owner O1
  // signs a production registry bundle.
  if (signedDevices.length !== 0) {
    fail('src/data/devices.json must stay empty until Owner O1 signs a production bundle');
  }
  for (const device of signedDevices) {
    if (device.trust_tier !== 'pinned_production_key') {
      fail(`devices.json entry ${device.codename} is not pinned_production_key`);
    }
  }
}

const forbiddenCopy = [
  'Flash with confidence',
  'safer installation',
  'Writes Off',
  'v1.0 ready',
  'production-grade flasher',
  'generally available',
  'One-click flashing works today',
  'Install any custom ROM now',
  'Tested across 10+ phones',
  'Verified on Windows',
  'Zero bricks across real devices',
  'Proven on real phones',
  'Signed recipes available',
  'Guarantees ROM is safe',
  'Full phone backup',
  'Keep all your apps and chats',
  'Signed & notarised installers ready now',
  '808 devices',
  '808 Device',
  '6 unsigned',
  '6 drafts',
  '(6 drafts',
  'Experimental · Unsigned',
];

for (const phrase of forbiddenCopy) {
  if (renderText.toLowerCase().includes(phrase.toLowerCase())) {
    fail(`forbidden or stale claim present in built landing page: ${phrase}`);
  }
}

const sourceChecks = [
  ['src/components/DevicePages.tsx', 'DevicePages'],
  ['src/lib/deviceStatus.ts', 'deviceBadgeLabel'],
  ['src/data/devices.json', '[]'],
  ['src/data/unsigned-drafts.json', 'drafts'],
];
for (const [file, expected] of sourceChecks) {
  const full = path.resolve(file);
  if (!fs.existsSync(full)) {
    fail(`missing required source file: ${file}`);
    continue;
  }
  if (!fs.readFileSync(full, 'utf8').includes(expected)) {
    fail(`required source marker missing from ${file}: ${expected}`);
  }
}

const devicePagesSource = fs.readFileSync(path.resolve('src/components/DevicePages.tsx'), 'utf8');
for (const marker of ['devices.json', 'unsigned-drafts.json', 'UNSIGNED_DRAFT_BADGE']) {
  if (!devicePagesSource.includes(marker)) {
    fail(`DevicePages.tsx missing required devices.json contract marker: ${marker}`);
  }
}

if (failures.length > 0) {
  console.error('FAIL: landing-page claim checker found issues:');
  for (const message of failures) console.error(`  - ${message}`);
  process.exit(1);
}

console.log(
  `PASS: landing-page claims verified against README truth (${requiredStrings.length} required strings, ${forbiddenCopy.length} forbidden/stale phrases, ${distFiles.length} built asset files).`,
);
