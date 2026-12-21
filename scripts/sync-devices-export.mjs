#!/usr/bin/env node
/**
 * Copies a Phase B `rompilot-signer export-pages` output directory into the
 * landing page's static data:
 *   <export-dir>/devices.json        -> src/data/devices.json
 *   <export-dir>/<codename>.json     -> public/devices/<codename>.json
 *
 * The exporter only emits pinned-production-key bundles; this script refuses
 * anything that does not declare that trust tier or references unsafe files.
 *
 * Usage:
 *   node scripts/sync-devices-export.mjs /path/to/export-dir
 */
import fs from 'node:fs';
import path from 'node:path';

const exportDir = process.argv[2] || process.env.ROMPILOT_EXPORT_DIR;
if (!exportDir) {
  console.error('Usage: node scripts/sync-devices-export.mjs /path/to/export-dir');
  process.exit(1);
}

const indexPath = path.join(exportDir, 'devices.json');
if (!fs.existsSync(indexPath)) {
  console.error(`Missing ${indexPath}`);
  process.exit(1);
}

const devices = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
if (!Array.isArray(devices)) {
  console.error('devices.json must be an array emitted by rompilot-signer export-pages');
  process.exit(1);
}

const safePageFile = /^[A-Za-z0-9._-]+\.json$/;
for (const device of devices) {
  if (device.trust_tier !== 'pinned_production_key') {
    console.error(`${device.codename || '<unknown>'}: refusing non-production trust tier ${device.trust_tier}`);
    process.exit(1);
  }
  if (!safePageFile.test(device.page_file || '') || device.page_file.includes('..')) {
    console.error(`${device.codename || '<unknown>'}: unsafe page_file ${device.page_file}`);
    process.exit(1);
  }
  const detailPath = path.join(exportDir, device.page_file);
  if (!fs.existsSync(detailPath)) {
    console.error(`Missing per-device detail file ${detailPath}`);
    process.exit(1);
  }
}

const publicDevicesDir = path.resolve('public/devices');
fs.mkdirSync(publicDevicesDir, {recursive: true});

// Clear stale detail files before writing the new verified export.
for (const name of fs.readdirSync(publicDevicesDir)) {
  if (name.endsWith('.json')) {
    fs.rmSync(path.join(publicDevicesDir, name));
  }
}

for (const device of devices) {
  fs.copyFileSync(
    path.join(exportDir, device.page_file),
    path.join(publicDevicesDir, device.page_file),
  );
}

fs.mkdirSync(path.resolve('src/data'), {recursive: true});
fs.writeFileSync(path.resolve('src/data/devices.json'), `${JSON.stringify(devices, null, 2)}\n`);

console.log(
  `Synced ${devices.length} pinned production device page(s) from ${path.relative(process.cwd(), exportDir) || '.'}`,
);
