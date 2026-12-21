import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  UNSIGNED_DRAFT_BADGE,
  deviceBadgeLabel,
  deviceStatusLabel,
  isUntrustedDraft,
  mustNeverRenderSupported,
  type DeviceAttestationFields,
} from '../src/lib/deviceStatus';

assert.equal(UNSIGNED_DRAFT_BADGE, 'Experimental / Unsigned Draft');

const samples: Array<[string, DeviceAttestationFields]> = [
  ['experimental', {experimental: true, hardware_attested: true, tested_units: 3}],
  ['unattested', {experimental: false, hardware_attested: false, tested_units: 3}],
  ['zero-units', {experimental: false, hardware_attested: true, tested_units: 0}],
  ['negative-units', {experimental: false, hardware_attested: true, tested_units: -1}],
  [
    'unpinned-tier',
    {
      experimental: false,
      hardware_attested: true,
      tested_units: 1,
      trust_tier: 'custom_key_unpinned',
    },
  ],
];

for (const [name, sample] of samples) {
  assert.equal(isUntrustedDraft(sample) || sample.trust_tier === 'custom_key_unpinned', true, name);
  assert.equal(deviceBadgeLabel(sample), UNSIGNED_DRAFT_BADGE, name);
  assert.equal(deviceStatusLabel(sample).toLowerCase().includes('supported'), false, name);
  assert.equal(mustNeverRenderSupported(sample), true, name);
}

const pinnedAttested = {
  experimental: false,
  hardware_attested: true,
  tested_units: 1,
  trust_tier: 'pinned_production_key',
};
assert.equal(deviceBadgeLabel(pinnedAttested), 'Hardware Attested');
assert.equal(deviceStatusLabel(pinnedAttested), 'Hardware Attested');
assert.equal(deviceStatusLabel(pinnedAttested).includes('Supported'), false);
assert.equal(mustNeverRenderSupported(pinnedAttested), false);

const devices = JSON.parse(fs.readFileSync('src/data/devices.json', 'utf8'));
for (const device of devices) {
  const markdownSafe = {...device, trust_tier: device.trust_tier};
  if (isUntrustedDraft(markdownSafe) || device.trust_tier !== 'pinned_production_key') {
    assert.equal(deviceBadgeLabel(markdownSafe), UNSIGNED_DRAFT_BADGE, device.codename);
    assert.equal(mustNeverRenderSupported(markdownSafe), true, device.codename);
  }
  assert.equal(deviceStatusLabel(markdownSafe).includes('Supported'), false, device.codename);
}

const drafts = JSON.parse(fs.readFileSync('src/data/unsigned-drafts.json', 'utf8')).drafts;
for (const draft of drafts) {
  assert.equal(isUntrustedDraft(draft), true, draft.codename);
  assert.equal(deviceBadgeLabel(draft), UNSIGNED_DRAFT_BADGE, draft.codename);
  assert.equal(deviceStatusLabel(draft), 'Unsigned Draft — Not Signed', draft.codename);
  assert.equal(deviceStatusLabel(draft).includes('Supported'), false, draft.codename);
  assert.equal(mustNeverRenderSupported(draft), true, draft.codename);
}

console.log(
  `PASS: device renderer status assertions hold for ${devices.length} signed and ${drafts.length} unsigned device entries`,
);
