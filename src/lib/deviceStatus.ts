export interface DeviceAttestationFields {
  experimental: boolean;
  hardware_attested: boolean;
  tested_units: number;
  trust_tier?: string;
}

export const WRITES_DISABLED_LABEL = 'Writes Disabled (Nightly Safe)';
export const UNSIGNED_DRAFT_BADGE = 'Experimental / Unsigned Draft';
export const UNSIGNED_DRAFT_BANNER = 'Unsigned Draft — Experimental (0 units tested)';

/**
 * Any recipe that is experimental, unattested, or has zero tested units must
 * render the unsigned-draft badge and never as Supported.
 */
export function isUntrustedDraft(device: DeviceAttestationFields): boolean {
  return (
    device.experimental === true ||
    device.hardware_attested !== true ||
    !Number.isFinite(device.tested_units) ||
    device.tested_units < 1
  );
}

export function hasUnpinnedTrustTier(device: DeviceAttestationFields): boolean {
  return Boolean(device.trust_tier) && device.trust_tier !== 'pinned_production_key';
}

export function deviceBadgeLabel(device: DeviceAttestationFields): string {
  return isUntrustedDraft(device) || hasUnpinnedTrustTier(device)
    ? UNSIGNED_DRAFT_BADGE
    : 'Hardware Attested';
}

export function deviceStatusLabel(device: DeviceAttestationFields): string {
  if (isUntrustedDraft(device)) {
    return 'Unsigned Draft — Not Signed';
  }
  if (hasUnpinnedTrustTier(device)) {
    return 'Unpinned Trust Tier — Not Production Trusted';
  }
  return 'Hardware Attested';
}

export function mustNeverRenderSupported(device: DeviceAttestationFields): boolean {
  return isUntrustedDraft(device) || hasUnpinnedTrustTier(device);
}
