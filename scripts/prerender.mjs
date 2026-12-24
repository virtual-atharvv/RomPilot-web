import fs from 'node:fs';
import path from 'node:path';
import {build} from 'esbuild';
import {pathToFileURL} from 'node:url';

const ROOT = process.cwd();
const DIST = path.resolve(ROOT, 'dist');
const TEMP_DIR = path.resolve(ROOT, '.prerender');
const TEMP_BUNDLE = path.resolve(TEMP_DIR, 'entry-server.mjs');
const ORIGIN = 'https://rompilot.vercel.app';

const ROUTES = [
  {
    route: '/',
    outFile: 'index.html',
    title: 'RomPilot — Read-Only Android Device Intelligence & ROM Verification',
    description:
      'Preview builds for testing. Scan Android phones over USB or Wi-Fi, inspect ROM files (L0 to L3), and get reasoned verdicts. Writes disabled; 0 phones flashed.',
    canonical: `${ORIGIN}/`,
  },
  {
    route: '/download',
    outFile: 'download/index.html',
    title: 'Download RomPilot Nightly Preview — Linux, macOS, Windows & Android Scout',
    description:
      'Download the unsigned RomPilot Nightly pre-release for Linux, macOS, Windows, or the offline CanIFlash Android Scout APK. Writes are disabled.',
    canonical: `${ORIGIN}/download`,
  },
  {
    route: '/verify',
    outFile: 'verify/index.html',
    title: 'Verify Your Download — RomPilot Checksums & Attestation',
    description:
      'Verify RomPilot downloads using SHA256SUMS, sha256sum, shasum, Get-FileHash, or gh attestation verify. Honest notes on SmartScreen and Gatekeeper.',
    canonical: `${ORIGIN}/verify`,
  },
  {
    route: '/status',
    outFile: 'status/index.html',
    title: 'Public Progress Ledger — RomPilot Status',
    description:
      'Live RomPilot progress ledger showing real devices scanned, flashes completed, signed recipes, signing keys provisioned, and open hardware gates.',
    canonical: `${ORIGIN}/status`,
  },
  {
    route: '/press',
    outFile: 'press/index.html',
    title: 'Press Kit — RomPilot',
    description:
      'Fact sheet, approved descriptions, brand palette, typography, and reporting guidelines for RomPilot.',
    canonical: `${ORIGIN}/press`,
  },
  {
    route: '/404',
    outFile: '404.html',
    title: 'Page Not Found — RomPilot',
    description: 'The requested RomPilot page could not be found.',
    canonical: `${ORIGIN}/404`,
  },
];

async function main() {
  const templatePath = path.resolve(DIST, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }
  const template = fs.readFileSync(templatePath, 'utf8');

  fs.mkdirSync(TEMP_DIR, {recursive: true});

  try {
    await build({
      entryPoints: [path.resolve(ROOT, 'src/entry-server.tsx')],
      bundle: true,
      platform: 'node',
      format: 'esm',
      outfile: TEMP_BUNDLE,
      jsx: 'automatic',
      packages: 'external',
      define: {
        'process.env.NODE_ENV': '"production"',
      },
      loader: {
        '.svg': 'text',
        '.css': 'empty',
      },
    });

    const serverMod = await import(`${pathToFileURL(TEMP_BUNDLE).href}?t=${Date.now()}`);
    const renderRoute = serverMod.renderRoute;

    for (const meta of ROUTES) {
      const appHtml = renderRoute(meta.route);
      let html = template
        .replace(/<title>[\s\S]*?<\/title>/i, `<title>${meta.title}</title>`)
        .replace(
          /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
          `<meta name="description" content="${meta.description}" />`,
        )
        .replace(
          /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
          `<meta property="og:title" content="${meta.title}" />`,
        )
        .replace(
          /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
          `<meta property="og:description" content="${meta.description}" />`,
        )
        .replace(
          /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
          `<meta property="og:url" content="${meta.canonical}" />`,
        )
        .replace(
          /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
          `<link rel="canonical" href="${meta.canonical}" />`,
        )
        .replace(
          /<div id="root"><\/div>/,
          `<div id="root">${appHtml}</div>`,
        );

      const outPath = path.resolve(DIST, meta.outFile);
      fs.mkdirSync(path.dirname(outPath), {recursive: true});
      fs.writeFileSync(outPath, html, 'utf8');
      console.log(`[prerender] Wrote dist/${meta.outFile} (${html.length} bytes)`);
    }
  } finally {
    fs.rmSync(TEMP_DIR, {recursive: true, force: true});
  }
}

main().catch((err) => {
  console.error('[prerender] FAILED:', err);
  process.exit(1);
});
