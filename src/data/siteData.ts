import releaseStateJson from './release-state.json';
import statusJson from './status.json';
import unsignedDraftsJson from './unsigned-drafts.json';

export const GITHUB_REPO_URL = 'https://github.com/virtual-atharvv/RomPilot';
export const GITHUB_DISCUSSIONS_URL = 'https://github.com/virtual-atharvv/RomPilot/discussions';
export const GITHUB_ISSUES_URL = 'https://github.com/virtual-atharvv/RomPilot/issues';
export const GITHUB_SECURITY_URL = 'https://github.com/virtual-atharvv/RomPilot/security/advisories/new';
export const GITHUB_CONTRIBUTING_URL = 'https://github.com/virtual-atharvv/RomPilot/blob/main/CONTRIBUTING.md';
export const GITHUB_LICENSE_URL = 'https://github.com/virtual-atharvv/RomPilot/blob/main/LICENSE';
export const GITHUB_PUBLISHERS_URL = 'https://github.com/virtual-atharvv/RomPilot/blob/main/docs/publishers/README.md';
export const GITHUB_RELEASE_URL = releaseStateJson.releaseUrl;

export const TELEGRAM_URL = 'https://t.me/virtual_athrvv';
export const TELEGRAM_HANDLE = '@virtual_athrvv';
export const INSTAGRAM_URL = 'https://instagram.com/virtual_athrvv';
export const INSTAGRAM_HANDLE = '@virtual_athrvv';

export const RELEASE_STATE = releaseStateJson;
export const PROJECT_STATUS = statusJson;
export const DEVICE_DRAFTS = {
  note: unsignedDraftsJson.note,
  drafts: unsignedDraftsJson.drafts.map((d) => ({
    codename: d.codename,
    family: d.family,
    status: 'Unsigned draft, experimental',
    install: 'Not available',
  })),
};

export const CONTRIBUTORS = [
  {
    name: 'Atharv',
    handle: '@virtual-atharvv',
    role: 'Creator and maintainer',
    githubUrl: 'https://github.com/virtual-atharvv',
  },
  {
    name: 'Rameshvar Mishra',
    handle: '@mishraxram',
    role: 'Contributor',
    githubUrl: 'https://github.com/mishraxram',
  },
];

export interface ScanReportSample {
  id: string;
  label: string;
  verdictLabel: string;
  verdictNote: string;
  sourceNote: string;
  fields: {key: string; value: string}[];
  jsonPreview: string;
}

export const REAL_SCAN_EXAMPLES: ScanReportSample[] = [
  {
    id: 'rmx5030',
    label: 'realme RMX5030',
    verdictLabel: 'No verified ROM',
    verdictNote: 'Read-only scan completed on Linux over USB. No signed recipe exists for this device yet.',
    sourceNote: 'Based on recorded Linux USB scan (RMX5030, Android 16). Exact serial, IMEI, and MAC fields are redacted. Pending owner fixture approval.',
    fields: [
      {key: 'model', value: 'RMX5030'},
      {key: 'manufacturer', value: 'realme'},
      {key: 'android_version', value: '16'},
      {key: 'transport', value: 'USB cable (read-only)'},
      {key: 'serial', value: '[REDACTED]'},
      {key: 'imei', value: '[REDACTED]'},
      {key: 'writes_sent', value: '0'},
    ],
    jsonPreview: `{
  "schema": "rompilot.scout.v1",
  "mode": "read_only_preview",
  "transport": "usb_adb",
  "host_os": "linux",
  "device": {
    "manufacturer": "realme",
    "model": "RMX5030",
    "android_release": "16"
  },
  "redacted": ["serial", "imei", "mac", "account"],
  "writes_executed": 0,
  "verdict": "NoVerifiedRom"
}`,
  },
  {
    id: 'sm-t225',
    label: 'Samsung SM-T225',
    verdictLabel: 'No verified ROM',
    verdictNote: 'Read-only scan completed on Linux over USB. Reported codename gta7lite; no signed recipe exists.',
    sourceNote: 'Based on recorded Linux USB scan (SM-T225 / gta7lite, Android 14). Exact serial, IMEI, and MAC fields are redacted. Pending owner fixture approval.',
    fields: [
      {key: 'model', value: 'SM-T225'},
      {key: 'codename', value: 'gta7lite'},
      {key: 'manufacturer', value: 'Samsung'},
      {key: 'android_version', value: '14'},
      {key: 'transport', value: 'USB cable (read-only)'},
      {key: 'serial', value: '[REDACTED]'},
      {key: 'writes_sent', value: '0'},
    ],
    jsonPreview: `{
  "schema": "rompilot.scout.v1",
  "mode": "read_only_preview",
  "transport": "usb_adb",
  "host_os": "linux",
  "device": {
    "manufacturer": "Samsung",
    "model": "SM-T225",
    "codename": "gta7lite",
    "android_release": "14"
  },
  "redacted": ["serial", "imei", "mac", "account"],
  "writes_executed": 0,
  "verdict": "NoVerifiedRom"
}`,
  },
];

export const CAPABILITIES_TODAY = [
  {
    number: '01',
    title: 'Scan by USB or Wi-Fi',
    body: 'Connect any Android phone over a USB cable (including phones older than Android 11) or pair over Wi-Fi debugging on Android 11 and later. Nothing is written to the phone.',
    detail: 'Also imports offline reports from CanIFlash, our zero-permission Android scanner.',
  },
  {
    number: '02',
    title: 'Get a verdict with the reason',
    body: 'Each scan ends in one of five clear outcomes with the exact device facts and policy rules behind it—including when unlocking is blocked by the maker or carrier.',
    detail: 'Refuses to guess when model or fastboot identifiers disagree.',
  },
  {
    number: '03',
    title: 'Drop and check a file (L0 to L3)',
    body: 'Drop a local ROM zip, bare image, or add-on to inspect whether it fits your phone and check its trust tier without running any bundled scripts.',
    detail: 'L3 signed registry, L2 official HTTPS hash, L1 unknown origin, L0 refused.',
  },
  {
    number: '04',
    title: 'Find official ROMs',
    body: 'Browse official HTTPS feeds from LineageOS, crDroid, and /e/OS, or follow direct Pixel installer links. No random mirrors and no Telegram channel scraping.',
    detail: 'Verifies exact byte sizes and SHA-256 checksums before staging.',
  },
];

export const VERIFY_TABS = [
  {
    id: 'linux',
    label: 'Linux',
    command: 'sha256sum -c SHA256SUMS --ignore-missing',
    note: 'Place the downloaded installer and SHA256SUMS in the same folder, then run the command above. Look for "OK" next to the file name.',
    osWarningTitle: 'Permissions and USB access',
    osWarningBody: 'If an AppImage does not launch, make it executable with chmod +x <file>. For USB scanning, your user may need udev rules or adb group access.',
  },
  {
    id: 'macos',
    label: 'macOS',
    command: 'shasum -a 256 -c SHA256SUMS --ignore-missing',
    note: 'Run in Terminal inside the folder containing your download and SHA256SUMS. Or run shasum -a 256 <file> and compare the hash directly.',
    osWarningTitle: 'Gatekeeper warning on unsigned builds',
    osWarningBody: 'Because Nightly builds are unsigned and not notarised yet, macOS Gatekeeper will block the first double-click. Verify the checksum first, then decide whether to open it from Privacy & Security settings.',
  },
  {
    id: 'windows',
    label: 'Windows',
    command: 'Get-FileHash .\\<downloaded-file> -Algorithm SHA256',
    note: 'Run in PowerShell and compare the printed Hash value (case-insensitive) against the matching line inside SHA256SUMS from the same GitHub pre-release.',
    osWarningTitle: 'SmartScreen warning on unsigned builds',
    osWarningBody: 'Nightly Windows installers are not Authenticode-signed yet. SmartScreen will show an unrecognized publisher warning. Only proceed after verifying the SHA-256 hash matches SHA256SUMS.',
  },
  {
    id: 'attestation',
    label: 'GitHub attestation',
    command: 'gh attestation verify <file> -R virtual-atharvv/RomPilot',
    note: 'Uses GitHub CLI to check build provenance generated by the repository workflow. Requires gh installed and authenticated.',
    osWarningTitle: 'What attestation proves (and does not prove)',
    osWarningBody: 'An attestation or signature confirms the file came from the RomPilot build workflow or publisher. It does not guarantee a ROM is bug-free or safe for every variant.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Connect and scan',
    transport: 'USB cable or Wi-Fi (read-only)',
    body: 'Read hardware properties, codename, Android version, and unlock status without altering storage. Export a redacted report with serials and IMEIs stripped.',
  },
  {
    number: '02',
    title: 'Read the verdict',
    transport: 'Offline check',
    body: 'See whether a device is unlockable, blocked by carrier or OEM policy, missing a verified ROM, or unrecognized—with every reason shown.',
  },
  {
    number: '03',
    title: 'Check a file',
    transport: 'Local inspector or official HTTPS',
    body: 'Drop a ROM archive or browse official feeds to inspect compatibility, companion add-ons, and trust tier (L0 to L3).',
  },
  {
    number: '04',
    title: 'Review a dry-run plan',
    transport: 'Zero device writes',
    body: 'Compile and read the steps that would run before any cable flash exists. Installing comes after hardware gates.',
  },
];

export const FIVE_VERDICTS = [
  {
    name: 'Supported',
    meaning: 'A maintained, verified ROM exists and the phone meets every prerequisite.',
    nextStep: 'Wait for hardware-attested releases',
    tone: 'verdigris' as const,
  },
  {
    name: 'Needs prerequisite',
    meaning: 'Possible after an action such as a firmware update or vendor unlock code.',
    nextStep: 'Complete the listed prerequisite first',
    tone: 'brass' as const,
  },
  {
    name: 'Unlock blocked',
    meaning: 'The phone maker or carrier does not allow bootloader unlocking on this variant.',
    nextStep: 'Stop with the reason and source',
    tone: 'oxblood' as const,
  },
  {
    name: 'No verified ROM',
    meaning: 'Hardware may be unlockable, but no ROM meets the verification bar yet.',
    nextStep: 'Stop; open a device support request',
    tone: 'neutral' as const,
  },
  {
    name: 'Unknown device',
    meaning: 'Identifiers are missing or conflicting, so RomPilot refuses to guess.',
    nextStep: 'Stop; nothing is written',
    tone: 'neutral' as const,
  },
];

export const BRAND_SURVEY = [
  {brand: 'Google Pixel', unlock: 'Yes', note: 'Carrier-locked units remain restricted', tone: 'verdigris' as const},
  {brand: 'OnePlus (global)', unlock: 'Yes', note: 'T-Mobile and China variants; anti-rollback on some models', tone: 'verdigris' as const},
  {brand: 'Nothing, Fairphone', unlock: 'Yes', note: 'Older Fairphone software needs a code', tone: 'verdigris' as const},
  {brand: 'Motorola, Sony Xperia', unlock: 'Many models', note: 'Unlock code required; carrier or region exclusions', tone: 'brass' as const},
  {brand: 'Xiaomi, Redmi, POCO', unlock: 'Restricted', note: 'Official approval required', tone: 'brass' as const},
  {brand: 'OPPO, realme', unlock: 'Limited', note: 'Selected models and regions only', tone: 'brass' as const},
  {brand: 'Samsung (One UI 8 and later)', unlock: 'No', note: 'OEM unlocking option removed according to press reports', tone: 'oxblood' as const},
  {brand: 'Huawei, Honor, ASUS, vivo, iQOO', unlock: 'No', note: 'No public bootloader unlock programme', tone: 'oxblood' as const},
];

export const SAFETY_PROMISES = [
  'Unknown device, state, or response stops the process immediately rather than guessing.',
  'Files are staged into a private read-only directory and hashed before inspection.',
  'Guided checks accept only signed registry matches or official HTTPS hashes; unknown files are never treated as verified.',
  'A verified stock restore image must exist on disk before any future destructive step.',
  'Every future destructive step is journaled before and after so interruptions can resume or recover.',
  'Data erasure requires one explicit, plain-language consent plus physical confirmation on the phone.',
];

export const NEVER_LIST = [
  'No FRP, Google account, carrier-lock, or screen-lock bypasses',
  'No bootloader unlock exploits',
  'No automatic bootloader relocking',
  'No scraping of Telegram channels',
  'No execution of bundled vendor shell scripts',
  'No silent telemetry inside the app or on this site',
];

export const FAQ_LIST = [
  {
    q: 'Why do I need a cable if scanning can work over Wi-Fi?',
    a: 'Wireless debugging runs inside Android itself and needs Android 11 or later. Unlocking and flashing happen after Android exits (in bootloader, fastbootd, or recovery), where consumer phones offer no dependable Wi-Fi path. USB works for scanning on any phone and will be required for flashing once hardware gates pass.',
  },
  {
    q: 'Will installing a custom ROM erase my phone?',
    a: 'Yes. Official bootloader unlocking wipes user data on modern Android phones. RomPilot backup tools cover user media and files, not all app data. Today’s Nightly preview cannot unlock or write to phones.',
  },
  {
    q: 'Can RomPilot brick my phone?',
    a: 'Any flashing tool carries real risk, and RomPilot makes no promise of zero failures. Today’s Nightly preview compiles out all device write commands and has flashed 0 phones. Future write builds will require strict matching, verified stock restore files, and journaled recovery.',
  },
  {
    q: 'What stops working after unlocking the bootloader?',
    a: 'Some banking, payment, streaming, and enterprise apps may refuse to run on an unlocked bootloader or custom ROM. Always check the apps you rely on first, and test only on a spare phone.',
  },
  {
    q: 'Can it bypass a Google account lock (FRP) or screen lock?',
    a: 'No. FRP bypasses, screen-lock bypasses, carrier-lock bypasses, and unlock exploits are permanently out of scope. Requests for them are closed.',
  },
];

export const PRESS_KIT = {
  shortDescription:
    'RomPilot is an open-source (GPL-3.0) desktop app that scans Android phones over USB or Wi-Fi without modifying them, explains ROM compatibility with evidence, and verifies local ROM files. Current Nightly pre-releases are read-only previews with device writes disabled.',
  longDescription:
    'Installing an Android custom ROM usually means matching codenames by hand and trusting unverified forum links. RomPilot replaces guesswork with an honest, read-only preview built in Rust and Tauri 2 for Linux, macOS, and Windows, paired with CanIFlash, a zero-permission offline Android scanner. It inspects hardware identity, evaluates official feeds (LineageOS, crDroid, /e/OS, Pixel links), classifies dropped ROM files from L0 (refused) to L3 (signed registry match), and prints plain-language reasons when a phone cannot be unlocked. Today’s Nightly pre-release is unsigned, keeps all write commands disabled, and has flashed zero phones.',
  approvedFacts: [
    'Licence: GNU GPL-3.0 (CanIFlash device list separately under CC BY-SA 3.0)',
    'Current channel: unsigned Nightly pre-release with writes disabled',
    'Recorded Linux USB read-only scans: 2 of 10 target devices (realme RMX5030, Samsung SM-T225)',
    'Physical phones flashed to date: 0',
    'Signed recipes published: 0 (6 unsigned experimental drafts in the registry)',
    'Signing keys provisioned: 0 (awaiting owner offline key ceremony)',
  ],
  forbiddenExamples: [
    'production-grade flasher',
    'generally available',
    'flash with confidence',
    'one-click installer',
    'works on all phones',
    'safe to flash',
    'guaranteed zero bricks',
    'stable v1.0',
  ],
  palette: [
    {name: 'Ink', hex: '#100E14', role: 'Canvas background'},
    {name: 'Parchment', hex: '#EDE3CC', role: 'Primary text'},
    {name: 'Brass', hex: '#C49B52', role: 'Actions and compass accent'},
    {name: 'Verdigris', hex: '#5FA790', role: 'Verified states (paired with text)'},
    {name: 'Oxblood', hex: '#B0414F', role: 'Blocked or refused states (paired with text)'},
  ],
};
