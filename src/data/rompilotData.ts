export const GITHUB_REPO_URL = 'https://github.com/virtual-atharvv/RomPilot';
export const GITHUB_RELEASE_URL =
  'https://github.com/virtual-atharvv/RomPilot/releases/tag/nightly';
export const TELEGRAM_URL = 'https://t.me/virtual_athrvv';
export const TELEGRAM_HANDLE = '@virtual_athrvv';
export const INSTAGRAM_URL = 'https://instagram.com/virtual_athrvv';
export const INSTAGRAM_HANDLE = '@virtual_athrvv';

export interface TrustItem {
  name: string;
  category: string;
}

export const TRUST_ECOSYSTEM: TrustItem[] = [
  {name: 'Windows · Linux · macOS', category: 'Desktop Targets'},
  {name: 'Rust (8 Crates)', category: 'Core Engine'},
  {name: 'Tauri 2 + React/TS', category: 'Desktop Shell'},
  {name: 'Wi-Fi ADB', category: 'Read-Only Scout'},
  {name: 'USB Fastboot', category: 'v0.5+ Lifeline & Flash'},
  {name: 'Ed25519 + SHA-256', category: 'Signed Registry & Vault'},
  {name: 'crates/sim', category: 'Fault-Injection Harness'},
  {name: 'GNU GPL-3.0', category: 'Open-Source Licence'},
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
    transport: 'Wireless ADB · Read-Only',
    milestoneScope: 'v0.1 Scout (Software Ready)',
    description:
      'Enable wireless debugging, pair via WIFI:T:ADB QR code or pairing code, and inspect device properties without writing anything to the phone.',
  },
  {
    number: '02',
    title: 'Verdict',
    transport: 'Offline Ed25519 Registry',
    milestoneScope: 'v0.2 Oracle (Golden Verified)',
    description:
      'Evaluate the scanned DeviceProfile against signed recipes and output one of five evidence-backed verdicts—refusing if anything is uncertain.',
  },
  {
    number: '03',
    title: 'Download & Verify',
    transport: 'HTTPS + FIPS SHA-256',
    milestoneScope: 'v0.3 Vault (Simulator Ready)',
    description:
      'Resumably stage both the target ROM and a verified stock restore image on disk, rejecting truncated or mismatched archives.',
  },
  {
    number: '04',
    title: 'Back Up & Plan',
    transport: 'Wi-Fi Media Backup + Journal',
    milestoneScope: 'v0.3–v0.4 (Simulator Ready)',
    description:
      'Back up user media and files (noting app data is not fully backed up), compile a typed FlashPlan, and enforce battery >= 60% and disk preflight checks.',
  },
  {
    number: '05',
    title: 'Unlock & Flash',
    transport: 'USB Cable Required · S12 Consent',
    milestoneScope: 'v0.5–v0.6 Planned',
    description:
      'Switch to wired USB for manual vendor-required unlock taps, explicit erasure consent, journaled flashing, boot verification, or stock recovery.',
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
    headline: 'Possible after a prerequisite action, such as a firmware update or vendor approval.',
    explanation:
      'RomPilot withholds installation readiness when vendor firmware lags behind the recipe minimum or an official manufacturer unlock waiting period / request has not been completed.',
    deviceProfile: {
      manufacturer: 'Example OEM',
      model: 'Reference Device B (Illustrative)',
      codename: 'codename_beta',
      androidVersion: 'Android 15 (Outdated Firmware)',
      bootloaderState: 'Locked · Waiting Period / Approval Pending',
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
          'Requires vendor unlock toggle/approval and user backup prior to any data-erasing unlock step.',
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
      'Certain regional, carrier-locked, or policy-restricted variants (such as Samsung One UI 8+, Huawei, vivo, ASUS, or carrier-locked Pixels) block bootloader unlocking. RomPilot stops cleanly with the reason and never offers exploits.',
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
        summary: 'Restricted carrier or regional SKU identified accurately',
        detail: 'SKU differs from the unlockable retail variant despite sharing a similar retail name.',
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

export const BRAND_UNLOCKABILITY_SURVEY: BrandUnlockabilityRow[] = [
  {brand: 'Google Pixel', officialUnlock: 'Yes', tone: 'yes', watchOutFor: 'Carrier-locked units'},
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
    watchOutFor: 'Official account approval required (HyperOS)',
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
    detail: 'Both Android getprop and fastboot getvar identifiers must agree with the signed recipe before execution.',
    gate: 'Identity Gate',
  },
  {
    number: 'S3',
    title: 'No file is flashed unless SHA-256 matches a signed entry',
    detail: 'crates/registry verifies offline Ed25519 signatures and crates/vault enforces FIPS 180-4 SHA-256 before staging.',
    gate: 'Integrity Gate',
  },
  {
    number: 'S4',
    title: 'Verified stock restore image on disk before destructive steps',
    detail: 'Planner refuses to proceed unless a verified stock return-to-factory artifact exists on disk first.',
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
    title: 'Never touch bootloader or modem unless a reviewed recipe requires it',
    detail: 'Critical low-level partitions remain off-limits unless explicitly declared and peer-reviewed in a recipe.',
    gate: 'Policy Guard',
  },
  {
    number: 'S9',
    title: 'Journal every destructive step before and after; resume or recover',
    detail: 'Atomic on-disk ExecutionJournal tracks every operation so power or cable faults resume or fall back to stock.',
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
    title: 'Registry data selects typed actions only, never shell commands',
    detail: 'Recipes are purely declarative YAML/JSON selecting typed enums—never arbitrary shell strings.',
    gate: 'Integrity Gate',
  },
  {
    number: 'S12',
    title: 'Data erasure needs one explicit, plain-language consent',
    detail: 'Unlocking and wiping data require clear physical confirmation on the device plus explicit user consent.',
    gate: 'Policy Guard',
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
    name: 'LineageOS (ADR D-004)',
    classification: 'First Target Seed',
    focus: 'Public device metadata · LineageOS 24 & WebUSB context',
    description:
      'Chosen as RomPilot’s initial target distribution due to structured per-device metadata, reproducible governance, and clear firmware prerequisite docs.',
  },
  {
    name: 'crDroid',
    classification: 'Planned Expansion (v0.7+)',
    focus: 'LineageOS base · Configurable performance & UI',
    description:
      'Planned for post-v0.6 multi-family registry expansion once hardware-attested LineageOS installation is proven.',
  },
  {
    name: 'Evolution X',
    classification: 'Planned Expansion (v0.7+)',
    focus: 'Pixel-inspired UX · Maintainer builds',
    description:
      'Representable in the signed recipe schema with explicit stock restore links, minimum firmware baselines, and SHA-256 verification.',
  },
  {
    name: 'PixelOS',
    classification: 'Planned Expansion (v0.7+)',
    focus: 'Minimalist AOSP · Focused stability',
    description:
      'Clean AOSP distribution aligned with RomPilot’s preference for verifiable releases, current SPL baselines, and zero mirror scraping.',
  },
  {
    name: 'OpenAndroidInstaller & Gravitas',
    classification: 'Prior Art & Discipline',
    focus: 'GPL-3.0 Ecosystem (D-005) · Verified-fact workflow',
    description:
      'RomPilot adopts GNU GPL-3.0 so guided-installer knowledge stays shareable, pairing OpenAndroidInstaller’s lessons with an evidence-backed verdict engine.',
  },
];

export interface RoadmapMilestone {
  version: string;
  codename: string;
  phase: string;
  status: 'Done' | 'Software + Simulator Ready' | 'Planned';
  summary: string;
  deliverables: string[];
  exitGate: string;
}

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    version: 'v0.0',
    codename: 'Bedrock',
    phase: 'Foundation',
    status: 'Done',
    summary: 'Cargo workspace, Tauri 2 + React shell, CI, ADRs (D-001–D-005), GPL-3.0, and simulator skeleton.',
    deliverables: [
      'Merged PR #1 to main with CodeQL & cross-OS Build & Nightly workflows',
      'Core workspace crates + Tauri 2 desktop shell in apps/desktop/',
      'Architecture Decision Records (D-001 to D-005) & GNU GPL-3.0 LICENSE',
    ],
    exitGate: 'CI green on PR; 3-OS build artifacts; simulator answers a fake scan (Done)',
  },
  {
    version: 'v0.1',
    codename: 'Scout',
    phase: 'Discovery',
    status: 'Software + Simulator Ready',
    summary: 'Wireless WIFI:T:ADB QR/code pairing, mDNS discovery, strict read-only scan, and redacted export.',
    deliverables: [
      'ProcessTransport::scout_readonly() + static test enforcing zero write commands',
      'Serial, IMEI, account, and MAC redaction in JSON/Markdown ScoutReport exports',
      'Wireless pairing simulator & Scout desktop UI (0/10 real phones hardware gate pending)',
    ],
    exitGate: '10 real phones scanned; zero write commands (test enforced); serials redacted',
  },
  {
    version: 'v0.2',
    codename: 'Oracle',
    phase: 'Intelligence',
    status: 'Software + Simulator Ready',
    summary: 'Pure-Rust Ed25519 + SHA-512 signed registry verification, 5-state verdict engine, and "Why" screen.',
    deliverables: [
      'Offline Ed25519 verification before parsing recipe payloads (crates/registry)',
      '6/6 golden verdict tests covering Supported, UnlockBlocked, S2 SKU & fastboot refusals',
      'Desktop "Why" verdict screen ready (production signed recipes pending)',
    ],
    exitGate: 'Golden tests for every verdict kind; wrong-codename and SKU fixtures refused',
  },
  {
    version: 'v0.3',
    codename: 'Vault',
    phase: 'Integrity',
    status: 'Software + Simulator Ready',
    summary: 'Resumable HTTPS .part downloads, FIPS SHA-256 checks, archive validation, and media/file backup.',
    deliverables: [
      'Pure-Rust FIPS 180-4 SHA-256 streaming verifier & traversal/symlink archive rejection',
      'S4 stock-restore verification gate + BackupManifest restore check',
      'Vault UI explicitly stating app data is NOT fully backed up (live HTTPS/hardware pending)',
    ],
    exitGate: 'Corrupted/truncated files rejected; backup restore verified; honest app-data limit shown',
  },
  {
    version: 'v0.4',
    codename: 'Rehearsal',
    phase: 'Simulation',
    status: 'Software + Simulator Ready',
    summary: 'Safety-gated FlashPlan compiler, persistent atomic ExecutionJournal, and 20-case fault injection.',
    deliverables: [
      'build_verified_plan enforcing S3/S4/S5/S11/S12 guards before any step runs',
      'Atomic disk ExecutionJournal with resume_plan and stock-recovery fallback',
      'Exhaustive 20/20 step × fault simulator matrix + desktop Rehearsal UI on pvt',
    ],
    exitGate: 'Interrupting EVERY step in the simulator cleanly resumes or lands in recovery (20/20)',
  },
  {
    version: 'v0.5',
    codename: 'Lifeline',
    phase: 'Recovery First',
    status: 'Planned',
    summary: 'Wired USB transport and restore-to-stock validation on one non-carrier reference Pixel (e.g. bluejay).',
    deliverables: [
      'Wired USB fastboot transport in crates/transport',
      '5 consecutive verified stock restorations on reference physical hardware',
      'Recovery guide independently tested before any custom ROM flashing ships',
    ],
    exitGate: '5 consecutive stock restores succeed; recovery guide tested by a second person',
  },
  {
    version: 'v0.6',
    codename: 'First Flight',
    phase: 'Guided Flashing',
    status: 'Planned',
    summary: 'Guided bootloader unlocking and verified LineageOS installation on the reference device.',
    deliverables: [
      'On-screen vendor unlock guidance paired with S12 explicit erasure consent',
      'End-to-end verified LineageOS installation with journaled recovery fallback',
      'Real-hardware boot verification across 20 consecutive clean installs',
    ],
    exitGate: '20 consecutive clean installs on reference device, 0 unrecovered failures',
  },
  {
    version: 'v0.7',
    codename: 'Fleet',
    phase: 'Expansion',
    status: 'Planned',
    summary: 'Hardware-attested expansion to second and third device families (e.g. Motorola, global OnePlus).',
    deliverables: [
      'Multi-OEM unlock flow & partition adapters behind verified recipe tests',
      'Physical hardware attestation for each new device family',
      'Registry expansion beyond LineageOS reference hardware',
    ],
    exitGate: 'Each recipe attested on physical hardware; same safety gates per family',
  },
  {
    version: 'v0.8',
    codename: 'Armor',
    phase: 'Hardening',
    status: 'Planned',
    summary: 'Published threat model, signed/notarized installers, opt-in redacted diagnostics, external audit.',
    deliverables: [
      'External security review of executor state machine and registry trust chain',
      'Signed & notarized desktop binaries across Windows, Linux, and macOS',
      'Zero open P0/P1 safety or security defects',
    ],
    exitGate: 'External review of executor and registry trust; no open P0/P1 issues',
  },
  {
    version: 'v0.9',
    codename: 'Public Beta',
    phase: 'Accessibility',
    status: 'Planned',
    summary: 'Complete documentation, Hindi + English UI, incident playbook, and 100 opt-in installs.',
    deliverables: [
      'Bilingual Hindi and English desktop interface and user safety docs',
      'Public incident response playbook for failed flashes',
      'Published real-world install success rate across 100 opt-in runs',
    ],
    exitGate: '100 opt-in installs completed; real install success rate published openly',
  },
  {
    version: 'v1.0',
    codename: 'General Availability',
    phase: 'Production',
    status: 'Planned',
    summary: 'Stable signed registry format, verified auto-updates, and zero unrecovered beta bricks.',
    deliverables: [
      'Stable versioned device/ROM recipe schema',
      'Signature-checked desktop auto-update mechanism',
      'Production-ready v1.0 release with zero unrecovered bricks in final beta window',
    ],
    exitGate: 'Zero unrecovered bricks in final beta window (v1.x adds GSIs & community recipes)',
  },
];

export interface ContributionArea {
  title: string;
  scope: string;
  sparePhone: string;
  description: string;
}

export const CONTRIBUTION_AREAS: ContributionArea[] = [
  {
    title: 'Rust core engineering',
    scope: 'crates/{transport,probe,registry,verdict,planner,executor,vault}',
    sparePhone: 'No spare phone needed',
    description:
      'Pick a crate task in the active milestone—all automated tests run safely offline without touching physical phones.',
  },
  {
    title: 'Desktop UI & Accessibility',
    scope: 'apps/desktop (Tauri 2 + React/TS)',
    sparePhone: 'No spare phone needed',
    description:
      'Improve accessibility, clear error states, plain-language warnings, and interactive screens for Scout, Oracle, Vault, and Rehearsal.',
  },
  {
    title: 'Simulator & Fault Injection',
    scope: 'crates/sim · 20-Case Matrix',
    sparePhone: 'No spare phone needed',
    description:
      'Add failure scenarios such as mid-flash cable pulls, malformed ADB output, or truncated downloads.',
  },
  {
    title: 'Device Recipes (v0.2+)',
    scope: 'registry/ · Device Support Request',
    sparePhone: 'Needs a spare phone',
    description:
      'Recipes are data (never shell commands) requiring exact codenames, ROM + stock SHA-256 hashes, firmware minimums, and physical test proof.',
  },
  {
    title: 'Hardware Scan Testing (v0.1+)',
    scope: 'Physical Device Validation (0/10 gate)',
    sparePhone: 'Any phone for read-only scan',
    description:
      'Run a read-only Scout scan and report inaccurate codename, SKU, or bootloader detections—remembering to strip serials and IMEI from logs.',
  },
  {
    title: 'Documentation & Hindi Translation',
    scope: 'README · roadmap · Bilingual v0.9',
    sparePhone: 'No spare phone needed',
    description:
      'Fix anything confusing in setup or safety guides and help bring clear Hindi and English localization to RomPilot.',
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'What is RomPilot, and is there a release yet?',
    answer:
      'RomPilot is an open-source (GNU GPL-3.0) desktop application built with Tauri 2 and Rust for Windows, Linux, and macOS. Milestones v0.0–v0.4 are implemented in the core Rust crates and offline simulator (wireless Scout, Ed25519 Oracle verdicts, SHA-256 Vault verification, and 20-case Rehearsal fault injection), with nightly builds on GitHub—however, the 10-phone v0.1 scan gate, production signed recipes, and v0.5–v0.6 USB flashing have not shipped yet.',
  },
  {
    question: 'Why do I need a USB cable if the scan is wireless?',
    answer:
      'Wireless ADB runs inside Android itself. Bootloader unlocking and custom ROM flashing take place in bootloader, fastbootd, or recovery after Android exits, where consumer phones offer no dependable Wi-Fi path. RomPilot uses Wi-Fi strictly for read-only discovery (D-001) and requires wired USB for flashing.',
  },
  {
    question: 'Will installing a custom ROM erase my phone?',
    answer:
      'Yes. Official bootloader unlocking triggers a mandatory factory wipe of user data on modern Android phones, and requires manual OEM toggling, physical button confirmation, and plain-language S12 consent. RomPilot’s planned Vault backup covers user media and files—it explicitly does NOT back up all app data.',
  },
  {
    question: 'Can RomPilot brick my phone?',
    answer:
      'Any flashing tool carries real risk, and RomPilot will never guarantee zero risk. It mitigates risk with S1–S12 invariants: refusing uncertain matches, verifying Ed25519 registry signatures and SHA-256 digests, staging a verified stock restore image before destructive steps (v0.5 Lifeline before v0.6 First Flight), and journaling every step for resume or recovery.',
  },
  {
    question: 'Does RomPilot work with Samsung, Huawei, or every Android phone?',
    answer:
      'No. Unlockability depends on the manufacturer, carrier, and region. For example, Samsung One UI 8+ reportedly removed OEM unlocking, Huawei/Honor/vivo/ASUS offer no public unlock path, Xiaomi HyperOS requires approval, and carrier-locked units are restricted. When unlocking is disallowed or unverified, RomPilot stops honestly with UnlockBlocked, NoVerifiedRom, or UnknownDevice.',
  },
  {
    question: 'What stops working after unlocking the bootloader?',
    answer:
      'Some banking, payment, DRM video streaming, and enterprise apps may refuse to run on an unlocked bootloader or custom ROM. Always check the apps you rely on before modifying your device, and use a spare phone rather than your daily driver during early testing.',
  },
  {
    question: 'Can RomPilot bypass FRP, carrier locks, or screen locks?',
    answer:
      'No. Under safety invariant S10 and project ground rules, FRP bypasses, screen-lock or carrier-lock bypasses, and unlock exploits are permanently prohibited, and requests for them will be closed.',
  },
  {
    question: 'What is the current repository architecture?',
    answer:
      'The workspace spans apps/desktop/ (Tauri 2 + React/TS) and eight Rust crates: transport (the sole place adb/fastboot processes spawn), probe, registry (Ed25519 + SHA-512), verdict, vault (SHA-256 + backup), planner, executor (atomic ExecutionJournal), and sim (20-case fault-injection test harness).',
  },
];
