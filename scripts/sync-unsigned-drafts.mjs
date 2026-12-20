#!/usr/bin/env node
/**
 * Generates src/data/unsigned-drafts.json from a local RomPilot checkout.
 *
 * Usage:
 *   node scripts/sync-unsigned-drafts.mjs /path/to/RomPilot
 *
 * This is an explicit *unsigned draft preview* input. It is NOT the Phase B
 * production `devices.json` export (which only exists after Owner O1 runs the
 * offline key ceremony and signs a production registry bundle).
 */
import fs from 'node:fs';
import path from 'node:path';

const repoRoot = process.argv[2] || process.env.ROMPILOT_ROOT;
if (!repoRoot) {
  console.error('Usage: node scripts/sync-unsigned-drafts.mjs /path/to/RomPilot');
  process.exit(1);
}

const recipesDir = path.join(repoRoot, 'registry', 'recipes');
const files = fs
  .readdirSync(recipesDir)
  .filter((name) => name.endsWith('.json'))
  .sort();

const urlsFrom = (text) => {
  const found = new Set();
  for (const match of String(text || '').matchAll(/https?:\/\/[^\s)\]]+/g)) {
    const cleaned = match[0].replace(/[.,;:]+$/, '');
    if (cleaned) found.add(cleaned);
  }
  return [...found];
};

const datesFrom = (text) => {
  const found = new Set();
  for (const match of String(text || '').matchAll(/\b20\d{2}-\d{2}-\d{2}\b/g)) {
    found.add(match[0]);
  }
  return [...found].sort();
};

const drafts = files.map((file) => {
  const raw = JSON.parse(fs.readFileSync(path.join(recipesDir, file), 'utf8'));
  const notes = raw.hardware_attestation?.notes || '';
  const reason = raw.unlock_policy?.reason || '';
  const combined = `${notes}\n${reason}`;

  if (raw.hardware_attestation?.experimental !== true) {
    throw new Error(`${file}: expected experimental: true in unsigned draft preview`);
  }
  if (raw.hardware_attestation?.hardware_attested !== false) {
    throw new Error(`${file}: expected hardware_attested: false in unsigned draft preview`);
  }
  if (raw.hardware_attestation?.tested_units !== 0) {
    throw new Error(`${file}: expected tested_units: 0 in unsigned draft preview`);
  }

  return {
    codename: raw.codename,
    models: raw.models || [],
    skus: raw.skus || [],
    family: raw.family || 'unknown',
    unlock_method: raw.unlock_method || 'unknown',
    unlock_policy: raw.unlock_policy || {kind: 'blocked'},
    variant_constraints: raw.variant_constraints || {},
    experimental: true,
    hardware_attested: false,
    tested_units: 0,
    rom_count: Array.isArray(raw.roms) ? raw.roms.length : 0,
    has_stock_restore: Boolean(raw.stock_restore),
    retrieved_dates: datesFrom(combined),
    source_urls: urlsFrom(combined),
    recorded_notes: notes,
    source_file: `registry/recipes/${file}`,
  };
});

const output = {
  generated_from: 'registry/recipes (unsigned experimental drafts only)',
  note:
    'Unsigned draft preview only. Owner O1 offline key ceremony and production signing are pending; these entries are never production-trusted and must never render as Supported.',
  drafts,
};

const outPath = path.resolve('src/data/unsigned-drafts.json');
fs.mkdirSync(path.dirname(outPath), {recursive: true});
fs.writeFileSync(outPath, `${JSON.stringify(output, null, 2)}\n`);
console.log(`Wrote ${drafts.length} unsigned draft previews to ${path.relative(process.cwd(), outPath)}`);
