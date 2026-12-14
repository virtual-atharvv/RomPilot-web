export const GITHUB_REPO_URL = 'https://github.com/virtual-atharvv/RomPilot';

export interface TrustItem {
  name: string;
  category: string;
}

export const TRUST_ECOSYSTEM: TrustItem[] = [
  {name: 'Windows', category: 'Desktop Target'},
  {name: 'Linux', category: 'Desktop Target'},
  {name: 'macOS', category: 'Desktop Target'},
  {name: 'Android', category: 'Device Platform'},
  {name: 'ADB', category: 'Read-Only Discovery'},
  {name: 'Fastboot', category: 'Planned Flashing'},
  {name: 'Rust', category: 'Core Engine'},
  {name: 'Tauri', category: 'Desktop Shell'},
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
    title: 'Fragmented information',
    description:
      'Device and ROM information is scattered across different communities, forum threads, wikis, and chat channels with inconsistent formatting.',
    signal: 'Scattered build trees & changelogs',
  },
  {
    index: '02',
    title: 'Device confusion',
    description:
      'Similar retail model names, regional SKUs, carrier variants, and hardware codenames routinely lead users to incompatible downloads.',
    signal: 'Model name vs hardware codename mismatch',
  },
  {
    index: '03',
    title: 'Uncertain compatibility',
    description:
      'A ROM archive existing online does not mean it matches a specific bootloader state, firmware baseline, or device revision.',
    signal: 'Unverified files & missing prerequisites',
  },
  {
    index: '04',
    title: 'Installation risks',
    description:
      'Incorrect vendor firmware, outdated prerequisites, anti-rollback counters, or interrupted flashing sessions can leave a device unbootable.',
    signal: 'No rollback path or recovery plan',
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
    title: 'Connect',
    transport: 'Wireless ADB',
    milestoneScope: 'v0.1 Scout',
    description: 'Connect an Android device through wireless debugging for non-destructive inspection.',
  },
  {
    number: '02',
    title: 'Scan',
    transport: 'Read-Only',
    milestoneScope: 'v0.1 Scout',
    description: 'Perform a strictly read-only scan to gather system properties without modifying partitions.',
  },
  {
    number: '03',
    title: 'Identify',
    transport: 'Fingerprint Match',
    milestoneScope: 'v0.1 Scout',
    description: 'Match the device codename, retail model, hardware variant, and installed firmware details.',
  },
  {
    number: '04',
    title: 'Evaluate',
    transport: 'Signed Registry',
    milestoneScope: 'v0.2 Oracle',
    description: 'Compare the normalized device profile against the curated, cryptographically signed ROM registry.',
  },
  {
    number: '05',
    title: 'Understand',
    transport: 'Evidence Report',
    milestoneScope: 'v0.2 Oracle',
    description: 'Receive an explicit compatibility verdict backed by transparent prerequisites and explanations.',
  },
  {
    number: '06',
    title: 'Prepare',
    transport: 'SHA-256 + Backup',
    milestoneScope: 'v0.3 Vault',
    description: 'For a supported device, verify file hashes, signatures, and stock restore artifacts before proceeding.',
  },
  {
    number: '07',
    title: 'Install',
    transport: 'USB Required',
    milestoneScope: 'v0.4–v0.6 Planned',
    description: 'Connect over USB and follow a device-specific, safety-gated workflow with physical confirmation.',
  },
  {
    number: '08',
    title: 'Verify',
    transport: 'Recovery Ready',
    milestoneScope: 'v0.5–v0.6 Planned',
    description: 'Verify boot outcome via the installation journal or guide the user through stock recovery.',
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

export const COMPATIBILITY_SCENARIOS: CompatibilityScenario[] = [
  {
    id: 'supported',
    tabLabel: 'Supported Example',
    verdict: 'SUPPORTED',
    verdictTone: 'success',
    headline: 'Exact codename and firmware prerequisites align with an illustrative registry profile.',
    explanation:
      'In this conceptual example, the scanned codename, bootloader unlock capability, and installed vendor firmware match the curated registry entry. Flashing still requires USB connection, verified stock restore files, and explicit physical confirmation.',
    deviceProfile: {
      manufacturer: 'Example OEM',
      model: 'Reference Device A (Illustrative)',
      codename: 'codename_alpha',
      androidVersion: 'Android 14 (Build Illustrative)',
      bootloaderState: 'Unlockable · OEM Toggle Present',
      firmwareBaseline: 'FW-BASE-14.2.0 (Matched)',
      partitionScheme: 'Dynamic A/B · Virtual A/B',
    },
    evidence: [
      {
        id: 'match',
        label: 'Exact device match',
        status: 'pass',
        summary: 'Codename & hardware SKU verified against reference schema',
        detail:
          'Conceptual check confirms ro.product.device and hardware revision identifier match a single target board without ambiguous regional sub-variants.',
      },
      {
        id: 'source',
        label: 'ROM support source',
        status: 'pass',
        summary: 'Signed registry entry linked to verified project metadata',
        detail:
          'Metadata signature validated against the planned RomPilot curated registry key. Download verification uses SHA-256 checksums before staging.',
      },
      {
        id: 'firmware',
        label: 'Firmware requirements',
        status: 'pass',
        summary: 'Installed radio and bootloader baseline satisfies target ROM',
        detail:
          'Current baseband and vendor security patch level match the minimum requirement declared in the illustrative ROM manifest.',
      },
      {
        id: 'bootloader',
        label: 'Bootloader prerequisites',
        status: 'pass',
        summary: 'Standard fastboot unlock path supported with data wipe warning',
        detail:
          'OEM unlocking requires manual developer toggle and physical volume/power confirmation on the handset. Unlocking erases user data.',
      },
      {
        id: 'docs',
        label: 'Installation documentation',
        status: 'pass',
        summary: 'Device-specific USB preflight & recovery plan mapped',
        detail:
          'Step-by-step installation plan includes stock restore artifact verification, battery check, and journaled USB fastboot execution.',
      },
    ],
  },
  {
    id: 'prerequisite',
    tabLabel: 'Needs Prerequisite',
    verdict: 'NEEDS PREREQUISITE',
    verdictTone: 'warning',
    headline: 'Hardware is recognized, but firmware baseline or bootloader state must be updated first.',
    explanation:
      'RomPilot withholds installation readiness when installed vendor firmware lags behind the target ROM requirement. The user receives actionable prerequisite guidance rather than risking a bootloop.',
    deviceProfile: {
      manufacturer: 'Example OEM',
      model: 'Reference Device B (Illustrative)',
      codename: 'codename_beta',
      androidVersion: 'Android 13 (Outdated Firmware)',
      bootloaderState: 'Locked · Waiting Period / OEM Toggle',
      firmwareBaseline: 'FW-BASE-13.0.4 (Below 14.0.1)',
      partitionScheme: 'Dynamic A/B',
    },
    evidence: [
      {
        id: 'match',
        label: 'Exact device match',
        status: 'pass',
        summary: 'Codename and regional SKU matched unambiguously',
        detail: 'Hardware identifier aligns with the supported international variant in the conceptual schema.',
      },
      {
        id: 'source',
        label: 'ROM support source',
        status: 'pass',
        summary: 'Curated registry entry present for target codename',
        detail: 'Target build family exists in the registry, conditioned on Android 14 vendor firmware.',
      },
      {
        id: 'firmware',
        label: 'Firmware requirements',
        status: 'warn',
        summary: 'Installed firmware 13.0.4 is older than required 14.0.1',
        detail:
          'Flashing a newer ROM over older vendor blobs and bootloader images can break modem, fingerprint, or boot initialization.',
      },
      {
        id: 'bootloader',
        label: 'Bootloader prerequisites',
        status: 'warn',
        summary: 'OEM unlock prerequisite not yet completed',
        detail:
          'Requires manual developer option activation, official OEM unlock procedure where applicable, and full user backup prior to erasure.',
      },
      {
        id: 'docs',
        label: 'Installation documentation',
        status: 'pass',
        summary: 'Stock firmware upgrade instructions surfaced first',
        detail: 'Planner blocks flashing stages until firmware baseline re-scan passes.',
      },
    ],
  },
  {
    id: 'blocked',
    tabLabel: 'Unlock Blocked',
    verdict: 'UNLOCK BLOCKED',
    verdictTone: 'danger',
    headline: 'Bootloader unlocking is restricted by hardware or carrier policy on this variant.',
    explanation:
      'Certain regional or carrier-locked hardware variants permanently disallow bootloader unlocking. RomPilot detects the variant and stops clearly without suggesting bypasses or unsafe exploits.',
    deviceProfile: {
      manufacturer: 'Example OEM',
      model: 'Reference Device C (Carrier Variant)',
      codename: 'codename_gamma_carrier',
      androidVersion: 'Android 14 (Locked Variant)',
      bootloaderState: 'Locked · Unlock Disallowed by SKU',
      firmwareBaseline: 'FW-CARRIER-14.1',
      partitionScheme: 'Dynamic A/B',
    },
    evidence: [
      {
        id: 'match',
        label: 'Exact device match',
        status: 'pass',
        summary: 'Carrier-specific SKU identified accurately',
        detail: 'Regional model string differs from the unlockable retail variant despite sharing a similar marketing name.',
      },
      {
        id: 'source',
        label: 'ROM support source',
        status: 'fail',
        summary: 'No custom ROM path possible without bootloader unlock',
        detail: 'Even if unlocked variants share a similar SoC, signed boot verification blocks custom images on this SKU.',
      },
      {
        id: 'firmware',
        label: 'Firmware requirements',
        status: 'fail',
        summary: 'Fastboot flashing commands disabled in bootloader',
        detail: 'Bootloader enforces verified boot lock with no official unlock mechanism.',
      },
      {
        id: 'bootloader',
        label: 'Bootloader prerequisites',
        status: 'fail',
        summary: 'OEM unlock unavailable; bypasses are explicitly refused',
        detail: 'RomPilot never attempts or recommends bypassing carrier locks, FRP, or security boundaries.',
      },
      {
        id: 'docs',
        label: 'Installation documentation',
        status: 'fail',
        summary: 'Workflow halted safely before any modification',
        detail: 'Read-only report explains why this SKU cannot proceed.',
      },
    ],
  },
  {
    id: 'no-rom',
    tabLabel: 'No Verified ROM',
    verdict: 'NO VERIFIED ROM',
    verdictTone: 'neutral',
    headline: 'Device is identified, but no curated, evidence-backed ROM exists in the registry.',
    explanation:
      'RomPilot refuses to pull unverified files from random mirrors or unvetted forum threads. When no curated build satisfies verification rules, it returns an honest negative result.',
    deviceProfile: {
      manufacturer: 'Example OEM',
      model: 'Reference Device D (Illustrative)',
      codename: 'codename_delta',
      androidVersion: 'Android 14',
      bootloaderState: 'Unlockable',
      firmwareBaseline: 'FW-14.0.2',
      partitionScheme: 'Dynamic A/B',
    },
    evidence: [
      {
        id: 'match',
        label: 'Exact device match',
        status: 'pass',
        summary: 'Codename identified via read-only scan',
        detail: 'Device properties parsed cleanly with full partition layout visibility.',
      },
      {
        id: 'source',
        label: 'ROM support source',
        status: 'fail',
        summary: 'Zero verified ROM entries in signed registry',
        detail: 'No maintainer-backed or verified community build meets RomPilot metadata standards for this codename.',
      },
      {
        id: 'firmware',
        label: 'Firmware requirements',
        status: 'unknown',
        summary: 'Not applicable without target ROM manifest',
        detail: 'Firmware compatibility cannot be asserted without a signed target requirement.',
      },
      {
        id: 'bootloader',
        label: 'Bootloader prerequisites',
        status: 'pass',
        summary: 'Unlock status read cleanly without modifying state',
        detail: 'No unlock actions are triggered when no verified ROM target exists.',
      },
      {
        id: 'docs',
        label: 'Installation documentation',
        status: 'unknown',
        summary: 'Contribute metadata guidelines available',
        detail: 'Users can view open-source registry contribution criteria without exposing the device to unverified zips.',
      },
    ],
  },
  {
    id: 'unknown',
    tabLabel: 'Unknown Device',
    verdict: 'UNKNOWN DEVICE',
    verdictTone: 'neutral',
    headline: 'Incomplete or ambiguous hardware telemetry triggers automatic refusal.',
    explanation:
      'Unknown device or uncertain state means immediate refusal. RomPilot never guesses a codename from a marketing name when hardware identifiers are missing or conflicting.',
    deviceProfile: {
      manufacturer: 'Unrecognized / Ambiguous',
      model: 'Unverified Prototype / Partial Scan',
      codename: 'unmapped_identifier',
      androidVersion: 'Unknown Build Property',
      bootloaderState: 'Unverified',
      firmwareBaseline: 'Unresolved',
      partitionScheme: 'Not Confirmed',
    },
    evidence: [
      {
        id: 'match',
        label: 'Exact device match',
        status: 'fail',
        summary: 'No deterministic match in device schema',
        detail: 'Required properties (codename, board, SKU) were incomplete or conflicted with known signatures.',
      },
      {
        id: 'source',
        label: 'ROM support source',
        status: 'unknown',
        summary: 'Evaluation halted prior to registry lookup',
        detail: 'Registry matching is disabled when hardware identity cannot be established.',
      },
      {
        id: 'firmware',
        label: 'Firmware requirements',
        status: 'unknown',
        summary: 'Unable to validate vendor baseline',
        detail: 'Cannot safely assess anti-rollback or partition layout without verified device identity.',
      },
      {
        id: 'bootloader',
        label: 'Bootloader prerequisites',
        status: 'unknown',
        summary: 'State uncertain — write operations blocked',
        detail: 'All planning and flashing paths remain locked.',
      },
      {
        id: 'docs',
        label: 'Installation documentation',
        status: 'unknown',
        summary: 'Diagnostic export suggested for inspection',
        detail: 'Users may export a redacted read-only hardware report for community device schema work.',
      },
    ],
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
    number: '01',
    title: 'Unknown device or state means refusal',
    detail: 'Ambiguous codenames, incomplete ADB properties, or conflicting SKU signatures immediately halt evaluation.',
    gate: 'Identity Gate',
  },
  {
    number: '02',
    title: 'Exact codename and model/SKU verification',
    detail: 'Matches against board codename, regional model, and hardware revision rather than marketing names.',
    gate: 'Identity Gate',
  },
  {
    number: '03',
    title: 'Signed registry and SHA-256 verification',
    detail: 'Curated metadata signatures and cryptographic file hashes are checked before any artifact is staged.',
    gate: 'Integrity Gate',
  },
  {
    number: '04',
    title: 'Verified stock restore image before destructive actions',
    detail: 'Planned flashing workflows require a known recovery path and verified stock restore artifacts beforehand.',
    gate: 'Recovery Gate',
  },
  {
    number: '05',
    title: 'Battery, storage, and USB preflight checks',
    detail: 'Enforces sufficient charge threshold, host disk capacity, and stable wired USB transport before execution.',
    gate: 'Preflight Gate',
  },
  {
    number: '06',
    title: 'Anti-rollback protection',
    detail: 'Checks firmware and SPL version constraints to prevent downgrades that trigger permanent hardware fuses.',
    gate: 'Firmware Gate',
  },
  {
    number: '07',
    title: 'No automatic bootloader relocking',
    detail: 'Never automatically relocks bootloaders on custom builds, avoiding verified-boot bricking scenarios.',
    gate: 'Policy Guard',
  },
  {
    number: '08',
    title: 'Explicit consent before data erasure',
    detail: 'Every unlocking or partition-erasing step surfaces clear warnings and demands physical user confirmation.',
    gate: 'Consent Gate',
  },
  {
    number: '09',
    title: 'Journaled destructive operations',
    detail: 'Records each planned step and state transition to disk so interrupted sessions remain diagnosable.',
    gate: 'Execution Journal',
  },
  {
    number: '10',
    title: 'Recovery-oriented execution',
    detail: 'Every step is designed around predictable failure modes and clear return-to-stock workflows.',
    gate: 'Recovery Gate',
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
    classification: 'Primary Reference Target',
    focus: 'Clean AOSP foundation · Broad device governance',
    description:
      'Long-running open-source Android distribution known for strict device maintainer standards, reproducible builds, and clear installation documentation.',
  },
  {
    name: 'crDroid',
    classification: 'Curated Registry Target',
    focus: 'LineageOS base · Granular system customization',
    description:
      'Community-driven Android distribution extending clean AOSP fundamentals with refined performance tuning and configurable interface controls.',
  },
  {
    name: 'Evolution X',
    classification: 'Curated Registry Target',
    focus: 'Pixel-inspired UX · Active maintainer builds',
    description:
      'Feature-rich custom ROM project combining modern Pixel aesthetics with hardware-specific maintainer optimizations.',
  },
  {
    name: 'PixelOS',
    classification: 'Curated Registry Target',
    focus: 'Minimalist AOSP · Focused stability',
    description:
      'Streamlined Android distribution emphasizing clean stock-like behavior, current security patches, and minimal bloat.',
  },
  {
    name: 'Community-maintained ROMs',
    classification: 'Expandable Schema',
    focus: 'Verified metadata · Opt-in registry',
    description:
      'Additional independent ROM projects can be represented as the signed registry schema matures and maintainers provide verifiable metadata.',
  },
];

export interface RoadmapMilestone {
  version: string;
  codename: string;
  phase: string;
  summary: string;
  deliverables: string[];
}

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    version: 'v0.0',
    codename: 'Bedrock',
    phase: 'Foundation',
    summary: 'Repository foundation, workspace, CI, architecture, and simulator.',
    deliverables: [
      'Rust + Tauri workspace structure & strict lint/CI pipelines',
      'Core domain types for device profiles and verdict state machines',
      'Deterministic device simulator for safe offline testing',
    ],
  },
  {
    version: 'v0.1',
    codename: 'Scout',
    phase: 'Discovery',
    summary: 'Wireless pairing, read-only device discovery, and reports.',
    deliverables: [
      'Wireless ADB pairing flow for non-invasive inspection',
      'Read-only property collector (codename, SKU, bootloader, partitions)',
      'Structured diagnostic export report without partition writes',
    ],
  },
  {
    version: 'v0.2',
    codename: 'Oracle',
    phase: 'Intelligence',
    summary: 'Curated signed ROM registry and compatibility verdict engine.',
    deliverables: [
      'Signed JSON/TOML registry specification & verification keys',
      'Five-state verdict engine with granular evidence breakdown',
      'Firmware baseline & bootloader prerequisite matching',
    ],
  },
  {
    version: 'v0.3',
    codename: 'Vault',
    phase: 'Integrity',
    summary: 'Resumable downloads, hash/signature verification, and backups.',
    deliverables: [
      'Resumable artifact downloader with strict SHA-256 verification',
      'PGP / Ed25519 signature checks for registry and binaries',
      'Pre-flash user data backup guidance and stock image staging',
    ],
  },
  {
    version: 'v0.4',
    codename: 'Rehearsal',
    phase: 'Simulation',
    summary: 'Installation planner, executor, journal, dry-run, and fault injection.',
    deliverables: [
      'Device-specific execution plan compiler',
      'Persistent on-disk operation journal for crash safety',
      'Dry-run executor and fault-injection test harness',
    ],
  },
  {
    version: 'v0.5',
    codename: 'Lifeline',
    phase: 'Recovery First',
    summary: 'Restore-to-stock capability on a tested reference device.',
    deliverables: [
      'Verified stock firmware restoration workflow on reference hardware',
      'USB fastboot recovery orchestration and preflight verification',
      'Proof that the return path works before custom flashing ships',
    ],
  },
  {
    version: 'v0.6',
    codename: 'First Flight',
    phase: 'Guided Flashing',
    summary: 'Guided unlocking and first verified LineageOS installation.',
    deliverables: [
      'USB-enforced guided bootloader unlock with physical consent gates',
      'End-to-end verified LineageOS installation on reference hardware',
      'Post-flash boot check and recovery fallback triggers',
    ],
  },
  {
    version: 'v0.7',
    codename: 'Fleet',
    phase: 'Expansion',
    summary: 'Expansion to additional tested device families.',
    deliverables: [
      'Multi-OEM partition and fastboot quirk adapters',
      'Hardware-tested validation across broader device families',
      'Expanded registry entries for crDroid, Evolution X, and PixelOS',
    ],
  },
  {
    version: 'v0.8',
    codename: 'Armor',
    phase: 'Hardening',
    summary: 'Threat model, signed installers, notarization, and diagnostics.',
    deliverables: [
      'Published threat model and security audit remediation',
      'Signed & notarized desktop binaries for Windows, Linux, and macOS',
      'Redacted crash & diagnostic bundle tooling',
    ],
  },
  {
    version: 'v0.9',
    codename: 'Public Beta',
    phase: 'Accessibility',
    summary: 'Documentation, Hindi and English UI, incident playbook.',
    deliverables: [
      'Comprehensive user documentation and safety guides',
      'Full Hindi and English localization in the desktop interface',
      'Community incident response and recovery playbook',
    ],
  },
  {
    version: 'v1.0',
    codename: 'General Availability',
    phase: 'Production',
    summary: 'Stable registry, signed updates, and production readiness.',
    deliverables: [
      'Versioned, cryptographically verified public registry',
      'Signed auto-update mechanism with verifiable release provenance',
      'Production-ready cross-platform release',
    ],
  },
];

export interface ContributionArea {
  title: string;
  scope: string;
  description: string;
}

export const CONTRIBUTION_AREAS: ContributionArea[] = [
  {
    title: 'Rust engineering',
    scope: 'Core Engine · ADB & Fastboot',
    description: 'Build deterministic device parsers, hash verifiers, and journaled state machines.',
  },
  {
    title: 'React and UI development',
    scope: 'Tauri Desktop Shell',
    description: 'Craft clear, accessible diagnostic panels, compatibility reports, and bilingual workflows.',
  },
  {
    title: 'Android device testing',
    scope: 'Hardware Validation',
    description: 'Test read-only discovery output and verify partition/bootloader behavior on real devices.',
  },
  {
    title: 'ROM metadata',
    scope: 'Signed Registry',
    description: 'Help curate structured, verifiable device codenames, firmware baselines, and build manifests.',
  },
  {
    title: 'Documentation',
    scope: 'Guides & Architecture',
    description: 'Write clear technical explanations of prerequisites, recovery workflows, and OEM unlock steps.',
  },
  {
    title: 'Security reviews',
    scope: 'Threat Modeling',
    description: 'Audit signature verification, anti-rollback logic, and safe execution boundaries.',
  },
  {
    title: 'Cross-platform testing',
    scope: 'Windows · Linux · macOS',
    description: 'Validate USB drivers, udev rules, and desktop packaging across supported operating systems.',
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'What is RomPilot?',
    answer:
      'RomPilot is an open-source Android device intelligence and custom ROM platform in early planning and development. Its goal is to unify read-only device identification, curated ROM discovery, evidence-backed compatibility verdicts, and eventually safety-gated installation across Windows, Linux, and macOS.',
  },
  {
    question: 'Does RomPilot support every Android phone?',
    answer:
      'No. Custom ROM availability depends on hardware architecture, maintainer support, and whether an OEM allows bootloader unlocking. RomPilot will never claim universal support—when a device is unsupported, carrier-locked, or unrecognized, it explicitly refuses rather than guessing.',
  },
  {
    question: 'Can RomPilot scan devices wirelessly?',
    answer:
      'Yes—that is the planned discovery flow for milestone v0.1 (Scout). Wireless ADB debugging allows RomPilot to perform a non-destructive, read-only scan of your device model, codename, Android build, firmware version, and bootloader status without touching partitions.',
  },
  {
    question: 'Can it install ROMs over Wi-Fi?',
    answer:
      'No. Wireless ADB is strictly for discovery and read-only inspection. Planned flashing, bootloader operations, and stock restoration workflows require a direct wired USB connection and Fastboot/recovery transport for reliability and electrical stability.',
  },
  {
    question: 'Does unlocking the bootloader erase data?',
    answer:
      'Yes. On virtually all modern Android devices, unlocking the bootloader triggers a mandatory factory reset and wipes all user data for security reasons. Some manufacturers also require manual developer toggles, waiting periods, or physical button confirmation on the device.',
  },
  {
    question: 'What happens if my device is unsupported?',
    answer:
      'RomPilot returns an explicit verdict such as NO VERIFIED ROM, UNLOCK BLOCKED, or UNKNOWN DEVICE along with the exact evidence explaining why. It never recommends unverified downloads, carrier lock bypasses, or FRP workarounds.',
  },
  {
    question: 'Is RomPilot open source?',
    answer:
      'Yes. RomPilot is being developed openly on GitHub with transparency, verifiable engineering, and community participation at its core.',
  },
  {
    question: 'Which operating systems are planned?',
    answer:
      'RomPilot is architected with Rust and Tauri to target Windows, Linux, and macOS desktop environments.',
  },
  {
    question: 'Will RomPilot support LineageOS?',
    answer:
      'Yes. LineageOS is a primary focus of the initial curated registry alongside projects like crDroid, Evolution X, and PixelOS, starting with verified reference hardware in planned milestones.',
  },
  {
    question: 'Is the application available yet?',
    answer:
      'Not yet. RomPilot is currently in the PLANNING / NOT STARTED phase (prior to v0.0 Bedrock). All interfaces shown on this site are conceptual previews illustrating the planned architecture, and complete installation workflows belong to later milestones (v0.4–v0.6).',
  },
];
