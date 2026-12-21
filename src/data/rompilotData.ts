export const GITHUB_REPO_URL = 'https://github.com/virtual-atharvv/RomPilot';
export const GITHUB_RELEASES_URL =
  'https://github.com/virtual-atharvv/RomPilot/releases';
export const GITHUB_RELEASE_URL =
  'https://github.com/virtual-atharvv/RomPilot/releases/tag/nightly';
export const TELEGRAM_URL = 'https://t.me/virtual_athrvv';
export const TELEGRAM_HANDLE = '@virtual_athrvv';
export const INSTAGRAM_URL = 'https://instagram.com/virtual_athrvv';
export const INSTAGRAM_HANDLE = '@virtual_athrvv';

export interface ProjectContributor {
  name: string;
  handle: string;
  role: string;
  githubUrl: string;
}

export const PROJECT_CONTRIBUTORS: ProjectContributor[] = [
  {
    name: 'ATHARV',
    handle: '@virtual-atharvv',
    role: 'Creator & Lead Maintainer',
    githubUrl: 'https://github.com/virtual-atharvv',
  },
  {
    name: 'RAMESHVAR MISHRA',
    handle: '@mishraxram',
    role: 'Contributor',
    githubUrl: 'https://github.com/mishraxram',
  },
];

export interface TrustItem {
  name: string;
  category: string;
}

export const TRUST_ECOSYSTEM: TrustItem[] = [
  {name: 'Windows · Linux · macOS', category: 'Desktop Targets'},
  {name: 'Rust (11 Crates + fuzz/)', category: 'Core Engine'},
  {name: 'Tauri 2 + React/TS', category: 'EN / हिन्दी / ES UI'},
  {name: 'CanIFlash', category: 'Android Scout · 809 Devices'},
  {name: 'USB + Wi-Fi ADB', category: 'Read-Only · Writes Disabled (Nightly Safe)'},
  {name: 'Drop & Check', category: 'L0–L3 Trust · ADR 0011'},
  {name: 'Ed25519 + SHA-256', category: 'Keys Pending · Fail-Closed'},
  {name: 'GNU GPL-3.0', category: '+ CC BY-SA 3.0 Scout Data'},
];

export interface ProblemItem {
  index: string;
  title: string;
  description: string;
  signal: string;
}

export const PROBLEM_AREAS: ProblemItem[] = [
  {
    index: '01',
    title: 'Scattered information',
    description:
      'Installing a custom ROM usually means matching codenames by hand, reading old forum threads, and piecing together firmware prerequisites across wikis and chats.',
    signal: 'Forum guesswork & stale threads',
  },
  {
    index: '02',
    title: 'Codename & SKU confusion',
    description:
      'Similar marketing names hide different carrier locks, regional variants, and bootloader policies—sending users toward incompatible images.',
    signal: 'Marketing name ≠ board SKU',
  },
  {
    index: '03',
    title: 'Unverified compatibility & files',
    description:
      'A zip hosted online does not guarantee maintainer support, matching vendor firmware, or clean cryptographic provenance.',
    signal: 'No signature or firmware baseline check',
  },
  {
    index: '04',
    title: 'No tested undo or recovery log',
    description:
      'Anti-rollback traps, pulled cables, or missing stock restore images turn one interrupted step into an unbootable device.',
    signal: 'Zero recovery path before flashing',
  },
];

export interface WorkflowStep {
  number: string;
  title: string;
  transport: string;
  milestoneScope: string;
  description: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Pair & Scan',
    transport: 'USB or Wi-Fi ADB · Read-Only',
    milestoneScope: 'v0.1 Scout · CanIFlash',
    description:
      'Connect via USB cable (first-class for < Android 11 or any phone) or wireless debugging QR/code (Android 11+), or import a rompilot.scout.v1 report from the offline CanIFlash app—with zero writes.',
  },
  {
    number: '02',
    title: 'Drop & Check / Sources',
    transport: 'Offline Parser · Official HTTPS',
    milestoneScope: 'v0.3 Inspect & Sources',
    description:
      'Browse official feeds (LineageOS, crDroid, /e/OS, Pixel links) or drop local ROM/image sets to classify trust levels (L3–L0) and detect companion mismatches—plus Telegram Path A/B with zero scraping.',
  },
  {
    number: '03',
    title: 'Verdict',
    transport: 'Pinned Ed25519 Registry',
    milestoneScope: 'v0.2 Oracle · 5 Brand Policies',
    description:
      'Evaluate the scanned DeviceProfile against signed recipes and brand unlock-policy records—outputting one of five evidence-backed verdicts (production keys pending owner ceremony).',
  },
  {
    number: '04',
    title: 'Download, Verify & Back Up',
    transport: 'HTTPS Allowlist + SHA-256',
    milestoneScope: 'v0.3–v0.4 Vault & Rehearsal',
    description:
      'Resumably stage target ROM and stock restore images on disk, verify SHA-256 digests, back up media/files (app data is NOT fully backed up), and compile a dry-run FlashPlan with battery ≥ 60% checks.',
  },
  {
    number: '05',
    title: 'Unlock, Flash & Recover',
    transport: 'USB Only · Disabled in Nightly',
    milestoneScope: 'v0.5–v0.6 (--features test-flash)',
    description:
      'Write commands are compiled out of default and Nightly builds (real_flash_enabled: false). Step 5 unlock, journaled install, expert L1 lane, and Lifeline stock rollback live behind opt-in test-flash builds (0 real phones flashed).',
  },
];

export type VerdictType =
  | 'SUPPORTED'
  | 'NEEDS PREREQUISITE'
  | 'UNLOCK BLOCKED'
  | 'NO VERIFIED ROM'
  | 'UNKNOWN DEVICE';

export interface EvidenceCategory {
  id: string;
  label: string;
  status: 'pass' | 'warn' | 'fail' | 'unknown';
  summary: string;
  detail: string;
}

export interface CompatibilityScenario {
  id: string;
  tabLabel: string;
  verdict: VerdictType;
  verdictTone: 'success' | 'warning' | 'danger' | 'neutral';
  headline: string;
  explanation: string;
  deviceProfile: {
    manufacturer: string;
    model: string;
    codename: string;
    androidVersion: string;
    bootloaderState: string;
    firmwareBaseline: string;
    partitionScheme: string;
  };
  evidence: EvidenceCategory[];
}

export const COMPATIBILITY_CASES: CompatibilityScenario[] = [
  {
    id: 'supported',
    tabLabel: 'Supported',
    verdict: 'SUPPORTED',
    verdictTone: 'success',
    headline: 'A maintained, verified ROM exists and the scanned device meets every prerequisite.',
    explanation:
      'In this illustrative scenario, Android and fastboot codenames, hardware SKU, unlock policy, and firmware baseline match a signed registry recipe. Flashing still requires a wired USB cable, verified stock restore image on disk, and explicit S12 consent.',
    deviceProfile: {
      manufacturer: 'Example OEM',
      model: 'Reference Device A (Illustrative)',
      codename: 'bluejay (Illustrative)',
      androidVersion: 'Android 16 · Stock Baseline',
      bootloaderState: 'Unlockable · OEM Toggle Present',
      firmwareBaseline: 'Minimum SPL & Radio Matched',
      partitionScheme: 'Dynamic A/B · Virtual A/B',
    },
    evidence: [
      {
        id: 'match',
        label: 'S2 · Codename & SKU match',
        status: 'pass',
        summary: 'Android getprop and fastboot getvar identifiers agree',
        detail:
          'Rule S2 requires codename and model/SKU to match in both Android and fastboot before any flash plan is built.',
      },
      {
        id: 'source',
        label: 'S3 · Signed registry verification',
        status: 'pass',
        summary: 'Ed25519 signature verified prior to parsing recipe metadata',
        detail:
          'crates/registry validates the offline Ed25519 signature and SHA-512 bundle digest before recipe entries are trusted.',
      },
      {
        id: 'firmware',
        label: 'S6 · Firmware & anti-rollback',
        status: 'pass',
        summary: 'Installed firmware satisfies recipe minimum without rollback risk',
        detail:
          'Anti-rollback index and minimum firmware prerequisites are checked to avoid irreversible hardware fuse mismatches.',
      },
      {
        id: 'bootloader',
        label: 'S12 · Bootloader & consent gate',
        status: 'pass',
        summary: 'Vendor unlock supported; manual physical confirmation required',
        detail:
          'Official unlocking erases all user data and requires manual OEM toggling, physical button confirmation, and plain-language S12 consent.',
      },
      {
        id: 'docs',
        label: 'S4 · Stock restore lifeline',
        status: 'pass',
        summary: 'Verified stock restore artifact mapped ahead of flashing',
        detail:
          'Planner refuses to stage destructive steps unless a SHA-256 verified stock restore image exists on host disk.',
      },
    ],
  },
  {
    id: 'prerequisite',
    tabLabel: 'NeedsPrerequisite',
    verdict: 'NEEDS PREREQUISITE',
    verdictTone: 'warning',
    headline: 'Possible after a prerequisite action, such as a firmware update or vendor unlock key.',
    explanation:
      'RomPilot withholds installation readiness when vendor firmware lags behind the recipe minimum or when a manufacturer unlock code (such as Motorola oem get_unlock_data) or approval step has not been completed.',
    deviceProfile: {
      manufacturer: 'Example OEM',
      model: 'Reference Device B (Illustrative)',
      codename: 'codename_beta',
      androidVersion: 'Android 15 (Outdated Firmware)',
      bootloaderState: 'Locked · Waiting Period / Key Pending',
      firmwareBaseline: 'FW-BASE-15.0.4 (Below Minimum)',
      partitionScheme: 'Dynamic A/B',
    },
    evidence: [
      {
        id: 'match',
        label: 'S2 · Codename & SKU match',
        status: 'pass',
        summary: 'Codename and regional SKU matched unambiguously',
        detail: 'Hardware identifier aligns with the supported global variant in the registry schema.',
      },
      {
        id: 'source',
        label: 'S3 · Signed registry verification',
        status: 'pass',
        summary: 'Signed recipe entry present for target codename',
        detail: 'Target build family exists in the curated registry, gated on updated vendor firmware.',
      },
      {
        id: 'firmware',
        label: 'S6 · Firmware & anti-rollback',
        status: 'warn',
        summary: 'Installed firmware is older than the recipe minimum',
        detail:
          'Flashing a custom ROM over older vendor blobs and bootloader partitions can break modem, sensors, or boot initialization.',
      },
      {
        id: 'bootloader',
        label: 'Bootloader prerequisites',
        status: 'warn',
        summary: 'Official OEM unlock prerequisite incomplete',
        detail:
          'Requires vendor unlock toggle/key/approval and user backup prior to any data-erasing unlock step.',
      },
      {
        id: 'docs',
        label: 'Guided prerequisite path',
        status: 'pass',
        summary: 'Actionable prerequisite checklist surfaced before USB stage',
        detail: 'Planner blocks flashing until a fresh Scout scan confirms prerequisites are met.',
      },
    ],
  },
  {
    id: 'blocked',
    tabLabel: 'UnlockBlocked',
    verdict: 'UNLOCK BLOCKED',
    verdictTone: 'danger',
    headline: 'The device maker or carrier does not allow unlocking on this hardware or SKU.',
    explanation:
      'Certain regional, carrier-locked, or CID-restricted variants (such as Samsung One UI 8+, Huawei, vivo, ASUS, carrier Pixels, or T-Mobile/China OnePlus variants) block bootloader unlocking. RomPilot stops cleanly with the reason and never offers exploits.',
    deviceProfile: {
      manufacturer: 'Example OEM',
      model: 'Reference Device C (Carrier / Restricted SKU)',
      codename: 'codename_gamma_carrier',
      androidVersion: 'Android 16 (Restricted Variant)',
      bootloaderState: 'Locked · Unlock Disallowed by Policy',
      firmwareBaseline: 'FW-CARRIER-16.1',
      partitionScheme: 'Dynamic A/B',
    },
    evidence: [
      {
        id: 'match',
        label: 'S2 · Codename & SKU match',
        status: 'pass',
        summary: 'Restricted carrier, CID, or regional SKU identified accurately',
        detail: 'VariantConstraints detect blocked carrier/region variants even when sharing the same retail name.',
      },
      {
        id: 'source',
        label: 'Unlock policy evaluation',
        status: 'fail',
        summary: 'No custom ROM path exists without bootloader unlocking',
        detail: 'Verified boot rejects custom images on locked bootloaders.',
      },
      {
        id: 'firmware',
        label: 'Fastboot capability',
        status: 'fail',
        summary: 'Bootloader flashing commands disabled by vendor/carrier policy',
        detail: 'No official unlock token or OEM toggle is exposed on this variant.',
      },
      {
        id: 'bootloader',
        label: 'S10 · Non-negotiable policy guard',
        status: 'fail',
        summary: 'Bypasses and unlock exploits are permanently prohibited',
        detail: 'RomPilot never attempts FRP, carrier-lock, or screen-lock bypasses, or unlock exploits.',
      },
      {
        id: 'docs',
        label: 'Read-only termination',
        status: 'fail',
        summary: 'Workflow stopped cleanly with zero modifications',
        detail: 'Redacted ScoutReport explains why unlocking is blocked on this SKU.',
      },
    ],
  },
  {
    id: 'no-rom',
    tabLabel: 'NoVerifiedRom',
    verdict: 'NO VERIFIED ROM',
    verdictTone: 'neutral',
    headline: 'Hardware is unlockable, but no maintained ROM meets the registry’s verification bar.',
    explanation:
      'RomPilot refuses to scrape unvetted forum zips or random mirrors. When no signed recipe satisfies registry standards, it outputs an honest stop and points to the Device Support Request track.',
    deviceProfile: {
      manufacturer: 'Example OEM',
      model: 'Reference Device D (Illustrative)',
      codename: 'codename_delta',
      androidVersion: 'Android 15',
      bootloaderState: 'Unlockable',
      firmwareBaseline: 'FW-15.0.2',
      partitionScheme: 'Dynamic A/B',
    },
    evidence: [
      {
        id: 'match',
        label: 'S2 · Codename & SKU match',
        status: 'pass',
        summary: 'Codename and partition layout parsed cleanly',
        detail: 'Read-only Scout telemetry completed without modifying device storage.',
      },
      {
        id: 'source',
        label: 'S3 · Signed registry lookup',
        status: 'fail',
        summary: 'Zero verified ROM entries in signed registry',
        detail: 'No LineageOS or curated community recipe with SHA-256 and stock restore URL exists.',
      },
      {
        id: 'firmware',
        label: 'S6 · Firmware & anti-rollback',
        status: 'unknown',
        summary: 'Not applicable without a signed ROM recipe',
        detail: 'Firmware compatibility is never guessed without a target manifest.',
      },
      {
        id: 'bootloader',
        label: 'Unlock safety guard',
        status: 'pass',
        summary: 'Device left untouched — no unnecessary unlock suggested',
        detail: 'RomPilot avoids prompting users to wipe data when no verified ROM target exists.',
      },
      {
        id: 'docs',
        label: 'Device support request',
        status: 'unknown',
        summary: 'Contributors can submit a Device Support Request',
        detail: 'Requires spare hardware, primary sources, ROM + stock SHA-256 hashes, and physical test evidence.',
      },
    ],
  },
  {
    id: 'unknown',
    tabLabel: 'UnknownDevice',
    verdict: 'UNKNOWN DEVICE',
    verdictTone: 'neutral',
    headline: 'RomPilot cannot identify the device with certainty — automatic S1 refusal.',
    explanation:
      'Invariant S1 states that an unknown device, state, or response means refuse. RomPilot never guesses a codename from a marketing name when getprop or fastboot identifiers are missing or conflicting.',
    deviceProfile: {
      manufacturer: 'Unrecognized / Ambiguous',
      model: 'Unverified / Conflicting Telemetry',
      codename: 'unmapped_identifier',
      androidVersion: 'Incomplete Property Set',
      bootloaderState: 'Unverified',
      firmwareBaseline: 'Unresolved',
      partitionScheme: 'Not confirmed',
    },
    evidence: [
      {
        id: 'match',
        label: 'S1 / S2 · Deterministic identity',
        status: 'fail',
        summary: 'Required identifiers incomplete or conflicting',
        detail: 'Android getprop and fastboot getvar disagree or miss required fields.',
      },
      {
        id: 'source',
        label: 'Registry evaluation',
        status: 'unknown',
        summary: 'Halted prior to matching',
        detail: 'Recipe lookup is skipped whenever hardware identity cannot be proved.',
      },
      {
        id: 'firmware',
        label: 'Firmware & rollback check',
        status: 'unknown',
        summary: 'Cannot verify vendor baseline',
        detail: 'Anti-rollback safety cannot be asserted on an unidentified board.',
      },
      {
        id: 'bootloader',
        label: 'Execution gates',
        status: 'unknown',
        summary: 'All write & planning paths locked',
        detail: 'Planner and Executor strictly refuse unverified profiles.',
      },
      {
        id: 'docs',
        label: 'Redacted diagnostic report',
        status: 'unknown',
        summary: 'Serials, IMEIs, accounts & MACs scrubbed on export',
        detail: 'Users can export a redacted ScoutReport (JSON/Markdown) to open an issue safely.',
      },
    ],
  },
];

export interface BrandUnlockabilityRow {
  brand: string;
  officialUnlock: 'Yes' | 'Many models' | 'Restricted' | 'Limited' | 'No';
  tone: 'yes' | 'partial' | 'no';
  watchOutFor: string;
}

export const BRAND_UNLOCKABILITY_SOURCE =
  'https://droid-developers.com/bootloader-unlock-brands-2026/';
export const BRAND_UNLOCKABILITY_AS_OF = 'November 2026';

export const BRAND_UNLOCKABILITY_SURVEY: BrandUnlockabilityRow[] = [
  {
    brand: 'Google Pixel',
    officialUnlock: 'Yes',
    tone: 'yes',
    watchOutFor: 'Carrier-locked units (e.g., Verizon) excluded',
  },
  {
    brand: 'OnePlus (global)',
    officialUnlock: 'Yes',
    tone: 'yes',
    watchOutFor: 'T-Mobile and China variants; anti-rollback on some models',
  },
  {
    brand: 'Nothing, Fairphone',
    officialUnlock: 'Yes',
    tone: 'yes',
    watchOutFor: 'Older Fairphone software needs an unlock code',
  },
  {
    brand: 'Motorola, Sony Xperia',
    officialUnlock: 'Many models',
    tone: 'partial',
    watchOutFor: 'Unlock code required; carrier or regional exclusions',
  },
  {
    brand: 'Xiaomi, Redmi, POCO',
    officialUnlock: 'Restricted',
    tone: 'partial',
    watchOutFor: 'Official account approval required (HyperOS); approval wait and quotas',
  },
  {
    brand: 'OPPO, realme',
    officialUnlock: 'Limited',
    tone: 'partial',
    watchOutFor: 'Selected models and regions only',
  },
  {
    brand: 'Samsung (One UI 8+)',
    officialUnlock: 'No',
    tone: 'no',
    watchOutFor: 'OEM unlocking option removed according to press reports',
  },
  {
    brand: 'Huawei, Honor, ASUS, vivo, iQOO',
    officialUnlock: 'No',
    tone: 'no',
    watchOutFor: 'No public bootloader unlock programme',
  },
];

export interface SafetyPrinciple {
  number: string;
  title: string;
  detail: string;
  gate: string;
}

export const SAFETY_PRINCIPLES: SafetyPrinciple[] = [
  {
    number: 'S1',
    title: 'Unknown device, state or response means refuse',
    detail: 'Incomplete ADB/fastboot responses or unrecognized devices halt immediately rather than guessing.',
    gate: 'Identity Gate',
  },
  {
    number: 'S2',
    title: 'Codename and model/SKU must match in Android and fastboot',
    detail: 'Both Android getprop and fastboot getvar identifiers—plus variant/carrier/CID checks—must agree with the signed recipe.',
    gate: 'Identity Gate',
  },
  {
    number: 'S3',
    title: 'Guided installs need trust level L2 or L3; L1 expert only; L0 never',
    detail: 'ADR 0011 classifies files via crates/inspect and crates/registry: L3 (signed registry/pinned key) and L2 (official HTTPS SHA-256) allow guided flows; L1 is expert lane only; L0 is always refused.',
    gate: 'Integrity Gate',
  },
  {
    number: 'S4',
    title: 'Verified stock restore image on disk before destructive steps',
    detail: 'Planner and Lifeline refuse to proceed unless a verified stock return-to-factory artifact exists on disk first.',
    gate: 'Recovery Gate',
  },
  {
    number: 'S5',
    title: 'Battery ≥ 60%, enough host disk, stable USB connection',
    detail: 'Preflight checks block execution if power, host disk capacity, or USB transport reliability is insufficient.',
    gate: 'Preflight Gate',
  },
  {
    number: 'S6',
    title: 'Check anti-rollback data; never downgrade past it',
    detail: 'Validates firmware minimums and anti-rollback counters declared by device recipes before partition writes.',
    gate: 'Preflight Gate',
  },
  {
    number: 'S7',
    title: 'Never relock the bootloader automatically',
    detail: 'Prevents verified-boot bricks caused by automatically relocking a bootloader running custom builds.',
    gate: 'Policy Guard',
  },
  {
    number: 'S8',
    title: 'Never touch bootloader, modem, EFS, persist or partition-table unreviewed',
    detail: 'Critical low-level partitions are guarded by CriticalPartitionBlocked unless explicitly declared in a reviewed recipe.',
    gate: 'Policy Guard',
  },
  {
    number: 'S9',
    title: 'Journal every destructive step before and after; resume or recover',
    detail: 'Atomic on-disk ExecutionJournal tracks every operation so power or cable faults resume or trigger Lifeline stock recovery.',
    gate: 'Recovery Gate',
  },
  {
    number: 'S10',
    title: 'No FRP, carrier-lock or screen-lock bypass; no unlock exploits',
    detail: 'Bypasses and exploits are permanently out of scope; requests for them are closed immediately.',
    gate: 'Policy Guard',
  },
  {
    number: 'S11',
    title: 'Registry data selects typed actions only; never run vendor scripts',
    detail: 'Recipes are purely declarative YAML/JSON selecting typed enums—never arbitrary shell strings or bundled scripts.',
    gate: 'Integrity Gate',
  },
  {
    number: 'S12',
    title: 'Data erasure needs one explicit, plain-language consent',
    detail: 'Unlocking and wiping data require clear physical confirmation on the device plus explicit user consent.',
    gate: 'Policy Guard',
  },
];

export interface TrustLevelItem {
  level: 'L3' | 'L2' | 'L1' | 'L0';
  label: string;
  meaning: string;
  installPolicy: string;
  tone: 'verified' | 'source' | 'warn' | 'refuse';
}

export const TRUST_LEVELS: TrustLevelItem[] = [
  {
    level: 'L3',
    label: 'Verified',
    meaning: 'Matches the signed registry, or a project signature checked against a pinned key.',
    installPolicy: 'Guided',
    tone: 'verified',
  },
  {
    level: 'L2',
    label: 'Source-matched',
    meaning: 'Matches the SHA-256 hash an official source publishes over HTTPS.',
    installPolicy: 'Guided, source shown',
    tone: 'source',
  },
  {
    level: 'L1',
    label: 'Fits, unknown origin',
    meaning: 'Device metadata matches, but nothing vouches for the file (GSI zips are hard-capped at L1).',
    installPolicy: 'Expert lane only',
    tone: 'warn',
  },
  {
    level: 'L0',
    label: 'Refused',
    meaning: 'Wrong device, unreadable, incoherent companion set, ambiguous, or dangerous.',
    installPolicy: 'Never, no override',
    tone: 'refuse',
  },
];

export interface ReleaseTrustRule {
  id: string;
  rule: string;
}

export const RELEASE_TRUST_RULES: ReleaseTrustRule[] = [
  {id: 'R1', rule: 'Production builds verify only against compiled-in pinned keys (tables currently empty &[]).'},
  {id: 'R2', rule: 'Default and nightly builds cannot write to a phone (real_flash_enabled: false).'},
  {id: 'R3', rule: 'A signature means "from this publisher", never "safe".'},
  {id: 'R4', rule: 'Experimental recipes never enable a guided install.'},
  {id: 'R5', rule: 'A published tag is never moved or deleted; fix forward.'},
  {id: 'R6', rule: 'Simulator results are never hardware evidence.'},
];

export interface SupportTier {
  tier: string;
  meaning: string;
  install: string;
  tone: 'tierA' | 'tierB' | 'tierC' | 'tierD';
}

export const SUPPORT_TIERS: SupportTier[] = [
  {
    tier: 'Tier A · Attested',
    meaning: 'Signed recipe, official ROM at L2 or L3, hardware attestation (0 devices yet).',
    install: 'Guided',
    tone: 'tierA',
  },
  {
    tier: 'Tier B · Experimental',
    meaning: 'Draft recipe exists, not signed or attested (8 unsigned drafts; 0 signed).',
    install: 'Verdict only; expert lane in test build',
    tone: 'tierB',
  },
  {
    tier: 'Tier C · Known blocked',
    meaning: 'Maker or carrier blocks unlocking (5 brand unlock-policy records).',
    install: 'None; reason and source shown',
    tone: 'tierC',
  },
  {
    tier: 'Tier D · Unknown',
    meaning: 'Cannot be identified with certainty.',
    install: 'Refuse',
    tone: 'tierD',
  },
];

export interface HorizonItem {
  horizon: string;
  versions: string;
  promise: string;
  writes: string;
}

export const THREE_HORIZONS: HorizonItem[] = [
  {
    horizon: '1. Know (First Public Product)',
    versions: 'v0.1 – v0.4',
    promise: 'Scan, verdict, inspect your own files, find official ROMs, rehearse a plan.',
    writes: 'No writes',
  },
  {
    horizon: '2. Install safely',
    versions: 'v0.5 – v0.9',
    promise: 'Restore to stock first, then guided installs on attested devices.',
    writes: 'Test builds, then attested',
  },
  {
    horizon: '3. Ecosystem',
    versions: 'v1.0+',
    promise: 'Signed recipes, opt-in publishers, and community attestations.',
    writes: 'Attested devices only',
  },
];

export interface EcosystemProject {
  name: string;
  classification: string;
  focus: string;
  description: string;
}

export const ROM_ECOSYSTEM_PROJECTS: EcosystemProject[] = [
  {
    name: 'LineageOS',
    classification: 'Primary Official Feed',
    focus: 'Live API v2 · 1-click primary & companion boot/recovery .img handoffs',
    description:
      'Structured per-device metadata and official HTTPS connector via crates/sources—including companion recovery/boot image prefill for Drop & Check.',
  },
  {
    name: 'crDroid',
    classification: 'Official Feed · Draft Recipe',
    focus: 'LineageOS base · panther (crDroid 13.1) unsigned draft',
    description:
      'Integrated in crates/sources over allowlisted HTTPS. Draft recipes remain experimental: true with zero production-trusted entries until signed & attested.',
  },
  {
    name: '/e/OS',
    classification: 'Official Feed · Draft Recipe',
    focus: 'De-Googled privacy Android · shiba (/e/OS 4.5.2) unsigned draft',
    description:
      'Supported as an official HTTPS source feed with SHA-256 verification and strict codename checks. Hardware attestation remains pending.',
  },
  {
    name: 'Pixel · GrapheneOS · CalyxOS',
    classification: 'Official Installer Links',
    focus: 'Direct vendor & upstream web installer handoffs',
    description:
      'For Pixel devices, RomPilot surfaces official upstream installer links directly instead of mirroring or repacking vendor images.',
  },
  {
    name: 'Telegram Path A & Path B',
    classification: 'No Channel Scraping',
    focus: 'User drop (Path A) · Signed rompilot.json (Path B)',
    description:
      'Bots cannot read unadministered channels and scraping breaches Telegram terms. Users drop files into Step 3, or opted-in publishers sign manifests rendered "Signed by <publisher> — NOT vouched safe".',
  },
  {
    name: 'OpenAndroidInstaller & Gravitas',
    classification: 'Prior Art & Discipline',
    focus: 'GNU GPL-3.0 Ecosystem · Verified-fact engineering',
    description:
      'RomPilot builds openly under GNU GPL-3.0 (Scout devices.tsv separately under CC BY-SA 3.0), pairing guided-installer lessons with an evidence-backed verdict engine.',
  },
];

export type RoadmapStatus =
  | 'Passed'
  | 'Built · Gates Parked'
  | 'Built (test-flash) · Parked'
  | 'Simulator Only'
  | 'Partly Built'
  | 'Not Releasable Yet'
  | 'Planned';

export interface RoadmapMilestone {
  version: string;
  codename: string;
  phase: string;
  status: RoadmapStatus;
  summary: string;
  deliverables: string[];
  exitGate: string;
}

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    version: 'v0.0',
    codename: 'Bedrock',
    phase: 'Foundation · No Release',
    status: 'Passed',
    summary: 'Cargo workspace, Tauri 2 + React shell, CI, ADRs, GNU GPL-3.0, and simulator skeleton.',
    deliverables: [
      'Merged PR #1..#66 to main with CodeQL & cross-OS Build & Nightly workflows',
      '11-crate Rust workspace + standalone fuzz/ + Tauri 2 shell in apps/desktop/',
      'Protect main ruleset JSON ready for owner import (PR gate + CodeQL + 1 review)',
    ],
    exitGate: 'CI green on PR; 3-OS build artifacts; simulator answers a fake scan (Passed)',
  },
  {
    version: 'v0.1',
    codename: 'Scout',
    phase: 'Horizon 1 · Preview',
    status: 'Built · Gates Parked',
    summary: 'USB & Wi-Fi ADB discovery, redacted reports, licensed platform-tools, and CanIFlash Android Scout.',
    deliverables: [
      'First-run Google platform-tools (r37.0.3) HTTPS provisioning with SHA-256 verification',
      'USB-first + Wi-Fi QR/code scanning with 2s polling, USB-preferred dedup, and raw getprop redaction',
      'CanIFlash offline Java app (809 devices, CC BY-SA 3.0); 2/10 real Linux scans done (RMX5030, SM-T225)',
    ],
    exitGate: '10 real devices across ≥4 brands incl. <Android 11 (V2/V5), Wi-Fi pairing (V18), dual dedup (V3), Linux & clean Windows (V1/V4)',
  },
  {
    version: 'v0.2',
    codename: 'Oracle',
    phase: 'Horizon 1 · Preview',
    status: 'Built · Gates Parked',
    summary: 'Pinned-key Ed25519 registry verification, 5-state verdict engine, brand unlock policies, and draft recipes.',
    deliverables: [
      'Strict ed25519-dalek verification before parsing payloads; production pinned key tables currently empty (&[])',
      '5 brand unlock-policy records (registry/brands/) and 8 unsigned experimental: true recipe drafts (0 signed)',
      'Redacted per-codename Public Device Readiness Pages & offline non-uploading LocalCheckMetrics',
    ],
    exitGate: 'Golden tests for every verdict; owner offline key ceremony (O1), first signed bundle, ruleset enforcement (V17)',
  },
  {
    version: 'v0.3',
    codename: 'Vault',
    phase: 'Horizon 1 · Preview',
    status: 'Built · Gates Parked',
    summary: 'Verified downloads, media/file backup, Drop & Check (L0–L3), and Official ROM Sources.',
    deliverables: [
      'crates/inspect Drop & Check: OTA, fastboot, updater-script, bare .img & companion add-on coherency (ADR 0011)',
      'crates/sources: LineageOS, crDroid, /e/OS, Pixel links, Telegram Path A/B signed rompilot.json (no scraping)',
      'Resumable HTTPS .part downloads + FIPS SHA-256 + BackupManifest (explicitly notes app data is NOT fully backed up)',
    ],
    exitGate: 'Real ROM zips incl. wrong-device & edited ones (V6); live source parity (V7); live HTTPS download & backup restore (V8)',
  },
  {
    version: 'v0.4',
    codename: 'Rehearsal',
    phase: 'Horizon 1 · Dry Run Only',
    status: 'Passed',
    summary: 'Safety-gated FlashPlan compiler, atomic ExecutionJournal, dry-run wrapper, and fault injection.',
    deliverables: [
      'build_verified_plan enforcing S3/S4/S5/S11/S12 guards before any step runs',
      'Atomic disk ExecutionJournal with resume_plan and stock-recovery fallback',
      'Simulator gate passed: interrupting every step cleanly resumes or lands in recovery (20/20)',
    ],
    exitGate: 'Passed (simulator gate). Remaining: non-expert readable dry-run output. Simulator output is never hardware evidence (R6).',
  },
  {
    version: 'v0.5',
    codename: 'Lifeline',
    phase: 'Horizon 2 · Test Build',
    status: 'Built (test-flash) · Parked',
    summary: 'Wired USB transport, fastboot probe, and resumable stock restore before any custom ROM install.',
    deliverables: [
      'Typed USB ADB/fastboot CommandSpecs + S8 critical partition blocks (crates/transport)',
      '8-item preflight, OS wake/disk guards, Step5ProgressLedger (5/5 stock streak), and recovery guide (EN/HI/ES)',
      'Compiled OUT of default & Nightly builds (real_flash_enabled: false); 0/5 physical stock restores tested',
    ],
    exitGate: '5 consecutive physical restores on reference Pixel (V9) + second-person recovery test from guide alone (V12)',
  },
  {
    version: 'v0.6',
    codename: 'First Flight',
    phase: 'Horizon 2 · Test Build',
    status: 'Built (test-flash) · Parked',
    summary: 'Guided unlock, sideload install, automatic Lifeline stock rollback, and warned L1 expert lane.',
    deliverables: [
      'execute_first_flight_install & execute_expert_lane_install (L1, plain full-access warning, S8 exclusion)',
      '20/20 simulated installs pass with 0 unrecovered failures (crates/sim only)',
      'Default/Nightly builds keep writes disabled; 0/20 real phones flashed yet',
    ],
    exitGate: '20 consecutive clean physical installs, 0 unrecovered failures (V10), cable-drop trials at interrupt-safe steps (V11)',
  },
  {
    version: 'v0.7',
    codename: 'Fleet',
    phase: 'Horizon 2 · Beta (Invite)',
    status: 'Simulator Only',
    summary: 'Multi-family capability layer across 4 device families with carrier/CID/region refusals.',
    deliverables: [
      'Pixel, Motorola (unlock code), OnePlusGlobal, and Xiaomi draft family metadata & VariantConstraints',
      'Carrier/CID/region refusal checks in crates/verdict + multi-family simulator suite',
      '0 physical units attested per family yet (simulator only per R6)',
    ],
    exitGate: 'Physical hardware_attested = true (tested_units ≥ 1) per extra family with same V9–V11 gates (V13)',
  },
  {
    version: 'v0.8',
    codename: 'Armor',
    phase: 'Horizon 2 · Release Candidates',
    status: 'Partly Built',
    summary: 'T1–T10 threat model, 7 libfuzzer-sys targets, cargo deny, SBOM, SHA-pinned CI, and hardened capabilities.',
    deliverables: [
      'Standalone fuzz/ workspace (7 libfuzzer-sys targets + corpora), deny.toml, SBOMs, and SHA-pinned workflows',
      'Tightened Tauri capabilities/CSP, VerifiedFlashStage 0700 staging, and isolated offline crates/signer CLI',
      'External human review of executor & registry trust still pending; installer signing secrets awaiting owner',
    ],
    exitGate: 'Independent external human review (V16); no open P0 or P1; live signing & notarisation secrets provisioned',
  },
  {
    version: 'v0.9',
    codename: 'Public Beta',
    phase: 'Horizon 2 · Public Beta',
    status: 'Simulator Only',
    summary: 'Trilingual EN/हिन्दी/ES UI (279 keys), first-run wizard, user & recovery guides, and opt-in ledger.',
    deliverables: [
      'Trilingual desktop UI (EN / हिन्दी / Español, 279 i18n keys) & user-guide-en/hi/es.md',
      'Incident Response Playbook, 15 ready-to-file good-first-issues, and CanIFlash APK release attachment',
      'Fail-closed BetaInstallLedger validated in simulator only (0/100 real opt-in beta installs)',
    ],
    exitGate: '100 opt-in installs on physical hardware + published field success rate (V15) + landing page audit (O10)',
  },
  {
    version: 'v1.0',
    codename: 'General Availability',
    phase: 'Horizon 3 · Stable',
    status: 'Not Releasable Yet',
    summary: 'Frozen 1.0.0 registry format, custom active-flash-locked updater (ADR 0013), and packaging generators.',
    deliverables: [
      'Frozen 1.0.0 recipe.schema.json & custom Ed25519 anti-rollback updater (active-flash-locked, ADR 0013)',
      'Package manifest generators for winget, Homebrew, Flatpak, and AUR',
      'Support matrix remains empty until Tier A attestation; production builds fail closed while pinned keys are &[]',
    ],
    exitGate: 'Zero unrecovered bricks in final beta window, external audit complete, owner key ceremony (O1/O9), signed v1.0.0 tag',
  },
  {
    version: 'v1.x',
    codename: 'Expansion',
    phase: 'Horizon 3 · Ecosystem',
    status: 'Planned',
    summary: 'More ROM projects, opt-in publisher programme, metadata-only Telegram bot, and community attestations.',
    deliverables: [
      'Phase H software tracks built on pvt: 8 unsigned experimental drafts (LineageOS, crDroid, /e/OS), ES locale',
      'Community attestation records (ADR 0015), publisher identity bindings, and GSI detection hard-capped at L1 Expert-only',
      'Metadata-only Telegram channel-bot script (10 unit tests) for opted-in publisher channels (zero scraping)',
    ],
    exitGate: 'Opted-in maintainer key onboarding, verified community attestations, and expanded Tier A support matrix',
  },
];

export interface ContributionArea {
  title: string;
  scope: string;
  goodFirstStep: string;
  sparePhone: string;
  description: string;
}

export const CONTRIBUTION_AREAS: ContributionArea[] = [
  {
    title: 'Rust core engineering',
    scope: 'crates/{transport,probe,registry,vault,inspect,sources,signer,verdict,planner,executor}',
    goodFirstStep: 'Pick from 15 good-first-issues',
    sparePhone: 'No',
    description:
      'Build deterministic parsers, Drop & Check inspectors, official HTTPS source connectors, Ed25519/SHA-256 verifiers, and resumable state machines offline.',
  },
  {
    title: 'Desktop UI & Android Scout',
    scope: 'apps/desktop (Tauri 2) · apps/android-scout (Java)',
    goodFirstStep: 'Accessibility, EN/HI/ES wording, CanIFlash data',
    sparePhone: 'No',
    description:
      'Refine interactive workflows, plain-language erasure warnings, trilingual i18n (279 keys), and the zero-permission offline CanIFlash scanner.',
  },
  {
    title: 'Simulator & fuzzing',
    scope: 'crates/sim · fuzz/ (7 libfuzzer-sys targets)',
    goodFirstStep: 'Add a failure case or parser corpus entry',
    sparePhone: 'No',
    description:
      'Expand fault-injection matrices and fuzz corpora across ADB/fastboot responses, OTA/fastboot zips, manifests, and multi-family states.',
  },
  {
    title: 'Device recipe & packaging',
    scope: 'registry/ · winget / Homebrew / Flatpak / AUR',
    goodFirstStep: 'Open a Device support request',
    sparePhone: 'Yes (Spare phone)',
    description:
      'Submit declarative YAML/JSON recipes (never shell commands) with verified hashes and test results, or help maintain cross-OS package manifests.',
  },
  {
    title: 'Real-device read-only scans',
    scope: 'v0.1 Gate · 2/10 Linux scans completed',
    goodFirstStep: 'Run a scan & submit a redacted report',
    sparePhone: 'Any phone for scanning',
    description:
      'Help close the 8 remaining read-only scan slots across 4+ brands (especially < Android 11 USB and dual USB+Wi-Fi dedup). Serials and IMEIs are scrubbed.',
  },
  {
    title: 'Docs & EN / हिन्दी / ES translation',
    scope: 'README · user-guide-{en,hi,es}.md · 539 links',
    goodFirstStep: 'Review guides or fix confusing wording',
    sparePhone: 'No',
    description:
      'Review English, Hindi, and Spanish setup instructions, safety warnings, recovery steps, and contributor onboarding docs.',
  },
];

export const CONTRIBUTING_GROUND_RULES: string[] = [
  'No FRP, screen-lock, or carrier-lock bypasses, and no unlock exploits.',
  'No automatic bootloader relocking (enforces invariant S7).',
  'No code that guesses when a device, variant, or response is unknown (S1).',
  'Never commit ROM images, binaries, signing keys, tokens, or personal identifiers.',
  'Never submit device facts, firmware limits, SHA-256 hashes, or links that were not verified.',
];

export interface TestingRequirement {
  crateOrArea: string;
  requirement: string;
}

export const CONTRIBUTING_TESTING_MATRIX: TestingRequirement[] = [
  {
    crateOrArea: 'crates/transport',
    requirement: 'Parsing tests for good, malformed, and timed-out ADB/fastboot responses.',
  },
  {
    crateOrArea: 'crates/inspect & fuzz/',
    requirement: 'Pure read-only archive tests (traversal, bombs, symlinks, L0–L3) + libfuzzer-sys corpora.',
  },
  {
    crateOrArea: 'crates/sources & crates/registry',
    requirement: 'Allowlisted HTTPS, Path B manifest verification, bad signatures, mismatched hashes, and unknown fields.',
  },
  {
    crateOrArea: 'crates/verdict',
    requirement: 'A golden file per new case, including a refusal (UPDATE_GOLDEN=1 cargo test -p verdict --test golden).',
  },
  {
    crateOrArea: 'crates/planner, crates/executor',
    requirement: 'Fault injection at every new step showing deterministic resume or stock recovery.',
  },
  {
    crateOrArea: 'apps/desktop & apps/android-scout',
    requirement: 'Vitest/ESLint/typecheck/build pass, EN/HI/ES key parity, plus offline Java Scout tests.',
  },
];

export const CONTRIBUTING_SAFETY_EVIDENCE: string[] = [
  'Which safety invariants (S1 to S12) the change touches.',
  'Full cargo test / crates/sim simulator output.',
  'Exact behaviour if the USB cable, power, or app fails halfway.',
  'Hardware tested (exact model/codename/firmware), or explicitly "none".',
];

export interface IssueReportType {
  situation: string;
  template: string;
  guidance: string;
}

export const CONTRIBUTING_REPORT_TYPES: IssueReportType[] = [
  {
    situation: 'Phone does not boot or lost data',
    template: 'Flash failure (urgent)',
    guidance: 'Stop immediately. Do not relock the bootloader or keep flashing.',
  },
  {
    situation: 'Wrong behaviour, phone fine',
    template: 'Bug report',
    guidance: 'Include OS, commit/nightly version, and redacted logs.',
  },
  {
    situation: 'New phone support',
    template: 'Device support request',
    guidance: 'Provide exact codename, SKU bounds, primary links, and spare-phone test status.',
  },
  {
    situation: 'Improvement or feature idea',
    template: 'Feature request',
    guidance: 'Open an issue before starting work larger than a small fix.',
  },
  {
    situation: 'Security vulnerability',
    template: 'Private report (SECURITY.md)',
    guidance: 'Never disclose exploits or key/signature bugs in public issues.',
  },
];

export const CONTRIBUTING_SETUP_COMMANDS = `# Debian / Kali Linux dependencies + Rust toolchain
sudo apt update && sudo apt install -y git nodejs npm adb fastboot build-essential curl wget file \\
  libwebkit2gtk-4.1-dev libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Fork, clone & branch from upstream/dev
git clone https://github.com/<your-username>/RomPilot.git && cd RomPilot
git remote add upstream https://github.com/virtual-atharvv/RomPilot.git
git fetch upstream && git switch -c feat/sim-unplug-case upstream/dev`;

export const CONTRIBUTING_VERIFY_COMMANDS = `# Mandatory checks before every push (never touch a real phone in automated tests)
cargo fmt --all --check
cargo clippy --workspace --all-targets --locked -- -D warnings
cargo test --workspace --locked

cd apps/desktop
npm ci && npm run lint && npm run typecheck && npm test && npm run build`;

export const CONTRIBUTING_RECIPE_YAML = `# Recipes are declarative data — never shell commands
codename: <codename>
models: [<model-number>]
experimental: true
unlock: { method: <typed-method>, source: <url> }
firmware: { minimum: <version>, anti_rollback: <index-or-unknown> }
rom: { url: <url>, sha256: <sha256>, source: <url> }
stock: { url: <url>, sha256: <sha256> }
tested: []`;

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'What is RomPilot, and is there a production release yet?',
    answer:
      'RomPilot is an early v0.0.1 pre-alpha, open-source (GNU GPL-3.0) desktop app built with Tauri 2 and Rust for Windows, Linux, and macOS. There is no production release yet, and the first public product will be a read-only Preview (v0.1.0). Default and Nightly builds compile out all device write commands (real_flash_enabled: false). Only 2/10 real devices have been scanned read-only on Linux (realme RMX5030 & Samsung SM-T225/gta7lite), and 0 real phones have been flashed.',
  },
  {
    question: 'Why do I need a USB cable if scanning works over Wi-Fi?',
    answer:
      'Wireless ADB runs inside Android itself (and requires Android 11+). Bootloader unlocking and custom ROM flashing take place in bootloader, fastbootd, or recovery after Android exits, where consumer phones offer no dependable Wi-Fi path. RomPilot treats USB as a first-class scan path for any phone (< Android 11 included) alongside Wi-Fi (ADR 0010), and strictly requires wired USB for flashing.',
  },
  {
    question: 'What are Drop & Check trust levels (L0–L3) and CanIFlash?',
    answer:
      'Drop & Check (crates/inspect, ADR 0011) inspects local ROM zips, bare images, and companion add-ons without executing bundled scripts: L3 Verified (signed registry/pinned key) and L2 Source-matched (official HTTPS SHA-256) allow guided installs; L1 Fits, unknown origin (including all GSI zips) is expert lane only; and L0 Refused is never allowed. CanIFlash (apps/android-scout) is an offline, zero-permission Java scanner (809 devices under CC BY-SA 3.0) that emits rompilot.scout.v1 reports.',
  },
  {
    question: 'Will installing a custom ROM erase my phone?',
    answer:
      'Yes. Official bootloader unlocking triggers a mandatory factory wipe of user data on modern Android phones, and requires manual OEM toggling, physical button confirmation, and plain-language S12 consent. Vault backup covers user media and files—it explicitly does NOT back up all app data.',
  },
  {
    question: 'Can RomPilot brick my phone?',
    answer:
      'Any flashing tool carries real risk, and RomPilot will never guarantee zero risk. It reduces risk with S1–S12 invariants and R1–R6 trust rules: refusing uncertain matches, verifying pinned keys (currently empty &[] so production builds fail closed), requiring a verified stock restore first (v0.5 Lifeline before v0.6 First Flight), and keeping writes disabled in default/Nightly builds.',
  },
  {
    question: 'Does RomPilot scrape Telegram or support Samsung / Huawei?',
    answer:
      'No to both. Telegram bots cannot read unadministered channels and scraping breaches Telegram terms—RomPilot uses Path A (user drops a file into Step 3) and opt-in Path B signed rompilot.json manifests rendered "Signed by <publisher> — NOT vouched safe". On hardware, unlockability depends on brand/carrier/region (e.g., Samsung One UI 8+ reportedly removed OEM unlocking; Huawei/Honor/vivo/ASUS offer no public unlock path), and RomPilot stops honestly with UnlockBlocked, NoVerifiedRom, or UnknownDevice.',
  },
  {
    question: 'Can RomPilot bypass FRP, carrier locks, or screen locks?',
    answer:
      'No. Under safety invariant S10 and project ground rules, FRP bypasses, screen-lock or carrier-lock bypasses, and unlock exploits are permanently prohibited, and requests for them will be closed.',
  },
  {
    question: 'What is the current repository architecture?',
    answer:
      'The workspace spans apps/desktop/ (Tauri 2 + trilingual EN/हिन्दी/ES React UI, 279 i18n keys), apps/android-scout/ (CanIFlash, offline Java, 809 devices under CC BY-SA 3.0), standalone fuzz/ (7 libfuzzer-sys targets), registry/ (8 unsigned experimental drafts + 5 brand unlock-policy records; 0 signed), and 11 Rust crates: transport, probe, registry, vault, inspect, sources, signer (isolated offline CLI, never linked into desktop), verdict, planner, executor, and sim (dev-sim only, excluded from release builds).',
  },
];
