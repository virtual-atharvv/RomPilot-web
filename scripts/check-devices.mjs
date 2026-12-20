#!/usr/bin/env node
/**
 * Fail-closed verification of the static device data consumed by DevicePages.
 * Runs before every production build.
 */
import fs from 'node:fs';
import path from 'node:path';

const failures = [];
const fail = (message) => failures.push(message);

const devicesPath = path.resolve('src/data/devices.json');
const draftsPath = path.resolve('src/data/unsigned-drafts.json');

if (!fs.existsSync(devicesPath)) {
  fail('missing src/data/devices.json');
}
if (!fs.existsSync(draftsPath)) {
  fail('missing src/data/unsigned-drafts.json');
}

if (failures.length === 0) {
  const devices = JSON.parse(fs.readFileSync(devicesPath, 'utf8'));
  if (!Array.isArray(devices)) {
    fail('src/data/devices.json must be a JSON array from rompilot-signer export-pages');
  } else {
    const requiredKeys = [
      'codename',
      'models',
      'skus',
      'family',
      'unlock_method',
      'unlock_policy',
      'experimental',
      'hardware_attested',
      'tested_units',
      'rom_count',
      'has_stock_restore',
      'bundle_key_id',
      'bundle_issued_at',
      'bundle_version',
      'trust_tier',
      'page_file',
    ];
    const seen = new Set();
    for (const device of devices) {
      for (const key of requiredKeys) {
        if (!(key in device)) {
          fail(`devices.json entry ${device?.codename || '<unknown>'} missing ${key}`);
        }
      }
      if (seen.has(device.codename)) {
        fail(`devices.json duplicate codename ${device.codename}`);
      }
      seen.add(device.codename);
      if (device.trust_tier !== 'pinned_production_key') {
        fail(
          `devices.json entry ${device.codename} has non-production trust_tier=${device.trust_tier}`,
        );
      }
      if (
        typeof device.experimental !== 'boolean' ||
        typeof device.hardware_attested !== 'boolean' ||
        !Number.isInteger(device.tested_units) ||
        device.tested_units < 0
      ) {
        fail(`devices.json entry ${device.codename} has invalid attestation fields`);
      }
      if (!/^[A-Za-z0-9._-]+\.json$/.test(device.page_file || '') || device.page_file.includes('..')) {
        fail(`devices.json entry ${device.codename} has unsafe page_file=${device.page_file}`);
      }
      if (!device.unlock_policy || typeof device.unlock_policy.kind !== 'string') {
        fail(`devices.json entry ${device.codename} missing unlock_policy.kind`);
      }
    }
  }

  const draftsFile = JSON.parse(fs.readFileSync(draftsPath, 'utf8'));
  if (!Array.isArray(draftsFile.drafts)) {
    fail('src/data/unsigned-drafts.json must contain a drafts array');
  } else {
    const expected = [
      'bluejay',
      'cupid',
      'dubai',
      'kebab',
      'lemonade',
      'lynx',
      'panther',
      'shiba',
    ];
    const actual = draftsFile.drafts.map((d) => d.codename).sort();
    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
      fail(
        `unsigned draft set drifted: expected [${expected.join(', ')}], got [${actual.join(', ')}]`,
      );
    }
    for (const draft of draftsFile.drafts) {
      if (draft.experimental !== true) {
        fail(`${draft.codename}: unsigned draft preview must have experimental: true`);
      }
      if (draft.hardware_attested !== false) {
        fail(`${draft.codename}: unsigned draft preview must have hardware_attested: false`);
      }
      if (draft.tested_units !== 0) {
        fail(`${draft.codename}: unsigned draft preview must have tested_units: 0`);
      }
      if (!draft.unlock_policy || typeof draft.unlock_policy.kind !== 'string') {
        fail(`${draft.codename}: missing unlock_policy.kind`);
      }
      if (!draft.variant_constraints || typeof draft.variant_constraints !== 'object') {
        fail(`${draft.codename}: missing variant_constraints`);
      }
      if (!Array.isArray(draft.retrieved_dates) || draft.retrieved_dates.length === 0) {
        fail(`${draft.codename}: missing retrieval dates`);
      }
      if (!Array.isArray(draft.source_urls) || draft.source_urls.length === 0) {
        fail(`${draft.codename}: missing primary-source URLs`);
      }
    }
  }
}

if (failures.length > 0) {
  console.error('FAIL: device data checks failed:');
  for (const message of failures) console.error(`  - ${message}`);
  process.exit(1);
}

console.log(
  `PASS: device data valid (signed=${JSON.parse(fs.readFileSync(devicesPath, 'utf8')).length}, unsignedDrafts=${JSON.parse(fs.readFileSync(draftsPath, 'utf8')).drafts.length})`,
);
