import assert from 'node:assert/strict';
import {lintTextForState} from './claims-lint.mjs';

// 1. Clean nightly copy must pass
const clean =
  'RomPilot is a read-only Android preview for testing. Scans phones over USB or Wi-Fi and checks ROM files. Cannot flash yet.';
assert.deepEqual(lintTextForState(clean, 'nightly'), []);

// 2. Seeded forbidden phrases must fail in nightly state
const seededCases = [
  'RomPilot is a production flasher.',
  'Use our one-click installer today.',
  'Guaranteed safe results on every device.',
  'This zip is safe to flash right now.',
  'Works on all phones out of the box.',
  'Now in GA with signed recipes.',
  'Download v1.0.0 today.',
  'Flash with confidence.',
  'RomPilot is generally available.',
  'The stable release is here.',
];

for (const sample of seededCases) {
  const hits = lintTextForState(sample, 'nightly');
  assert.ok(hits.length > 0, `Expected violation for seeded phrase: "${sample}"`);
}

console.log(`[test-claims-lint] PASS: 1 clean sample accepted, ${seededCases.length} seeded forbidden phrases rejected.`);
