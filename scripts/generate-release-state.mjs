import fs from 'node:fs';
import path from 'node:path';

const OUT_PATH = path.resolve(process.cwd(), 'src/data/release-state.json');
const REPO = 'virtual-atharvv/RomPilot';
const API_URL = `https://api.github.com/repos/${REPO}/releases`;

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return undefined;
  const mb = bytes / (1024 * 1024);
  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;
}

function classifyState(latest) {
  const tag = String(latest.tag_name || '').toLowerCase();
  if (tag === 'nightly' || !tag) return 'nightly';
  if (/^v1\.0\.0$/.test(tag) && !latest.prerelease) return 'ga';
  if (/^v0\.\d+\.\d+.*beta/.test(tag)) return 'beta';
  if (/^v0\.\d+\.\d+/.test(tag) && latest.prerelease) return 'preview';
  return 'nightly';
}

function matchAsset(assets, matcher) {
  return assets.find((a) => matcher.test(a.name));
}

async function main() {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  const shouldFetch = process.env.SYNC_GITHUB_RELEASES === '1' || Boolean(token);

  if (!shouldFetch) {
    console.log('[release-state] Using cached src/data/release-state.json (set SYNC_GITHUB_RELEASES=1 or GITHUB_TOKEN to refresh).');
    return;
  }

  try {
    const headers = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'rompilot-landing-builder',
    };
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(API_URL, {headers, signal: AbortSignal.timeout(8000)});
    if (!res.ok) {
      throw new Error(`GitHub API returned HTTP ${res.status}`);
    }

    const releases = await res.json();
    const published = Array.isArray(releases) ? releases.filter((r) => !r.draft) : [];
    const latest = published[0];
    if (!latest) {
      console.log('[release-state] No non-draft releases found; keeping cached snapshot.');
      return;
    }

    const state = classifyState(latest);
    const body = String(latest.body || '');
    const signed = /\b(signed|notarized|notarised|authenticode)\b/i.test(body) && !/\bunsigned\b/i.test(body);
    const writesEnabled = state === 'beta' || state === 'ga';
    const assetsRaw = Array.isArray(latest.assets) ? latest.assets : [];

    const linuxAsset = matchAsset(assetsRaw, /\.(AppImage|deb|rpm|tar\.gz)$/i);
    const macAsset = matchAsset(assetsRaw, /\.(dmg|pkg|zip)$/i);
    const winAsset = matchAsset(assetsRaw, /\.(msi|exe)$/i);
    const androidAsset = matchAsset(assetsRaw, /\.apk$/i);
    const checksumAsset = matchAsset(assetsRaw, /^SHA256SUMS$/i);

    const existing = JSON.parse(fs.readFileSync(OUT_PATH, 'utf8'));
    const updated = {
      ...existing,
      state,
      tag: latest.tag_name,
      name: latest.name || latest.tag_name,
      prerelease: Boolean(latest.prerelease),
      signed,
      writesEnabled,
      releaseUrl: latest.html_url || existing.releaseUrl,
      publishedDate: (latest.published_at || '').slice(0, 10) || existing.publishedDate,
      source: 'github-releases-api',
      channelLabel:
        state === 'nightly'
          ? `Nightly, pre-release, ${signed ? 'signed' : 'unsigned'}, writes disabled`
          : `${latest.tag_name}, ${latest.prerelease ? 'pre-release' : 'tagged'}, ${signed ? 'signed' : 'unsigned'}`,
      statusSummary:
        state === 'nightly'
          ? 'Preview builds for testing. Scans phones and checks ROM files. Cannot flash.'
          : state === 'preview'
            ? `RomPilot ${latest.tag_name} preview (${signed ? 'signed' : 'unsigned'}). Read-only verification.`
            : existing.statusSummary,
      checksumsUrl: checksumAsset?.browser_download_url || undefined,
      assets: [
        {
          id: 'linux',
          os: 'Linux',
          label: 'Linux desktop installer',
          formats: linuxAsset ? `${linuxAsset.name} (${formatBytes(linuxAsset.size)})` : existing.assets[0].formats,
          notes: existing.assets[0].notes,
          url: linuxAsset?.browser_download_url || latest.html_url,
          fileName: linuxAsset?.name,
          size: linuxAsset ? formatBytes(linuxAsset.size) : undefined,
        },
        {
          id: 'macos',
          os: 'macOS',
          label: 'macOS desktop app',
          formats: macAsset ? `${macAsset.name} (${formatBytes(macAsset.size)})` : existing.assets[1].formats,
          notes: existing.assets[1].notes,
          url: macAsset?.browser_download_url || latest.html_url,
          fileName: macAsset?.name,
          size: macAsset ? formatBytes(macAsset.size) : undefined,
        },
        {
          id: 'windows',
          os: 'Windows',
          label: 'Windows desktop installer',
          formats: winAsset ? `${winAsset.name} (${formatBytes(winAsset.size)})` : existing.assets[2].formats,
          notes: existing.assets[2].notes,
          url: winAsset?.browser_download_url || latest.html_url,
          fileName: winAsset?.name,
          size: winAsset ? formatBytes(winAsset.size) : undefined,
        },
        {
          id: 'android',
          os: 'Android',
          label: 'CanIFlash (Android Scout APK)',
          formats: androidAsset ? `${androidAsset.name} (${formatBytes(androidAsset.size)})` : existing.assets[3].formats,
          notes: existing.assets[3].notes,
          url: androidAsset?.browser_download_url || latest.html_url,
          fileName: androidAsset?.name,
          size: androidAsset ? formatBytes(androidAsset.size) : undefined,
        },
      ],
    };

    fs.writeFileSync(OUT_PATH, JSON.stringify(updated, null, 2) + '\n', 'utf8');
    console.log(`[release-state] Updated from GitHub Releases API (state=${state}, tag=${latest.tag_name}).`);
  } catch (err) {
    console.warn(`[release-state] Refresh skipped, using cached snapshot: ${err.message}`);
  }
}

main();
