import {useCallback, useEffect, useState} from 'react';
import releaseStateJson from '../data/release-state.json';
import {GITHUB_RELEASE_URL, GITHUB_REPO_URL} from '../data/rompilotData';

export interface LiveAsset {
  name: string;
  sizeBytes: number | null;
  downloadUrl: string;
  downloadCount: number | null;
  os: 'linux' | 'macos' | 'windows' | 'android' | 'checksum' | 'other';
}

export interface LiveContributor {
  login: string;
  avatarUrl: string | null;
  profileUrl: string;
  contributions: number | null;
}

export interface LiveCommit {
  sha: string;
  message: string;
  author: string;
  date: string;
  url: string;
}

export interface GitHubLiveState {
  status: 'loading' | 'live' | 'cached' | 'offline';
  fetchedAt: string | null;
  stars: number | null;
  forks: number | null;
  openIssues: number | null;
  pushedAt: string | null;
  releaseTag: string;
  releaseUrl: string;
  releasePublishedAt: string | null;
  releaseBody: string | null;
  assets: LiveAsset[];
  contributors: LiveContributor[];
  recentCommits: LiveCommit[];
  errorNote: string | null;
}

const CACHE_KEY = 'rompilot_gh_live_v1';
const CACHE_TTL_MS = 5 * 60 * 1000;
const API_BASE = 'https://api.github.com/repos/virtual-atharvv/RomPilot';

function classifyAsset(name: string): LiveAsset['os'] {
  const lower = name.toLowerCase();
  if (lower.includes('sha256') || lower.endsWith('.sums') || lower.endsWith('.sig')) return 'checksum';
  if (lower.endsWith('.apk')) return 'android';
  if (lower.endsWith('.appimage') || lower.endsWith('.deb') || lower.endsWith('.rpm') || lower.includes('linux')) return 'linux';
  if (lower.endsWith('.dmg') || lower.includes('macos') || lower.includes('darwin')) return 'macos';
  if (lower.endsWith('.exe') || lower.endsWith('.msi') || lower.includes('windows') || lower.includes('win64')) return 'windows';
  return 'other';
}

function getFallbackAssets(): LiveAsset[] {
  return (releaseStateJson.assets || []).map((art) => {
    const id = art.id.toLowerCase();
    const os: LiveAsset['os'] =
      id === 'linux' || id === 'macos' || id === 'windows' || id === 'android'
        ? id
        : 'other';
    return {
      name: `${art.label} (${art.formats})`,
      sizeBytes: null,
      downloadUrl: art.url || GITHUB_RELEASE_URL,
      downloadCount: null,
      os,
    };
  });
}

const INITIAL_STATE: GitHubLiveState = {
  status: 'loading',
  fetchedAt: null,
  stars: null,
  forks: null,
  openIssues: null,
  pushedAt: null,
  releaseTag: releaseStateJson.tag || 'nightly',
  releaseUrl: GITHUB_RELEASE_URL,
  releasePublishedAt: null,
  releaseBody: null,
  assets: getFallbackAssets(),
  contributors: [],
  recentCommits: [],
  errorNote: null,
};

export function formatBytes(bytes: number | null): string {
  if (bytes === null || !Number.isFinite(bytes)) return 'Size on GitHub';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(1)} MB`;
}

export function formatRelativeDate(iso: string | null): string {
  if (!iso) return 'Unavailable';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const diffSec = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diffSec < 60) return 'just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  const diffDays = Math.floor(diffSec / 86400);
  if (diffDays < 30) return `${diffDays}d ago`;
  return date.toLocaleDateString('en-US', {year: 'numeric', month: 'short', day: 'numeric'});
}

export function useGitHubLive() {
  const [data, setData] = useState<GitHubLiveState>(INITIAL_STATE);

  const load = useCallback(async (forceRefresh = false) => {
    if (typeof window === 'undefined') return;

    if (!forceRefresh) {
      try {
        const raw = window.sessionStorage.getItem(CACHE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as {ts: number; state: GitHubLiveState};
          if (Date.now() - parsed.ts < CACHE_TTL_MS) {
            setData({...parsed.state, status: 'cached'});
            return;
          }
        }
      } catch {
        // Ignore session storage errors
      }
    }

    setData((prev) => ({...prev, status: 'loading', errorNote: null}));

    const headers: HeadersInit = {
      Accept: 'application/vnd.github+json',
    };

    try {
      const [repoRes, releaseRes, contribRes, commitsRes] = await Promise.allSettled([
        fetch(API_BASE, {headers}),
        fetch(`${API_BASE}/releases/tags/nightly`, {headers}),
        fetch(`${API_BASE}/contributors?per_page=10`, {headers}),
        fetch(`${API_BASE}/commits?per_page=5`, {headers}),
      ]);

      let anyOk = false;
      const next: GitHubLiveState = {
        ...INITIAL_STATE,
        status: 'live',
        fetchedAt: new Date().toISOString(),
        assets: getFallbackAssets(),
      };

      if (repoRes.status === 'fulfilled' && repoRes.value.ok) {
        anyOk = true;
        const repo = (await repoRes.value.json()) as {
          stargazers_count?: number;
          forks_count?: number;
          open_issues_count?: number;
          pushed_at?: string;
        };
        next.stars = typeof repo.stargazers_count === 'number' ? repo.stargazers_count : null;
        next.forks = typeof repo.forks_count === 'number' ? repo.forks_count : null;
        next.openIssues = typeof repo.open_issues_count === 'number' ? repo.open_issues_count : null;
        next.pushedAt = repo.pushed_at ?? null;
      }

      if (releaseRes.status === 'fulfilled' && releaseRes.value.ok) {
        anyOk = true;
        const rel = (await releaseRes.value.json()) as {
          tag_name?: string;
          html_url?: string;
          published_at?: string;
          body?: string;
          assets?: Array<{
            name: string;
            size: number;
            browser_download_url: string;
            download_count: number;
          }>;
        };
        next.releaseTag = rel.tag_name || 'nightly';
        next.releaseUrl = rel.html_url || GITHUB_RELEASE_URL;
        next.releasePublishedAt = rel.published_at ?? null;
        next.releaseBody = rel.body ?? null;
        if (Array.isArray(rel.assets) && rel.assets.length > 0) {
          next.assets = rel.assets.map((a) => ({
            name: a.name,
            sizeBytes: typeof a.size === 'number' ? a.size : null,
            downloadUrl: a.browser_download_url,
            downloadCount: typeof a.download_count === 'number' ? a.download_count : null,
            os: classifyAsset(a.name),
          }));
        }
      }

      if (contribRes.status === 'fulfilled' && contribRes.value.ok) {
        anyOk = true;
        const list = (await contribRes.value.json()) as Array<{
          login: string;
          avatar_url?: string;
          html_url?: string;
          contributions?: number;
        }>;
        if (Array.isArray(list)) {
          next.contributors = list.map((c) => ({
            login: c.login,
            avatarUrl: c.avatar_url ?? null,
            profileUrl: c.html_url || `https://github.com/${c.login}`,
            contributions: typeof c.contributions === 'number' ? c.contributions : null,
          }));
        }
      }

      if (commitsRes.status === 'fulfilled' && commitsRes.value.ok) {
        anyOk = true;
        const list = (await commitsRes.value.json()) as Array<{
          sha: string;
          html_url?: string;
          commit?: {
            message?: string;
            author?: {name?: string; date?: string};
          };
          author?: {login?: string};
        }>;
        if (Array.isArray(list)) {
          next.recentCommits = list.map((c) => ({
            sha: c.sha.slice(0, 7),
            message: (c.commit?.message || '').split('\n')[0],
            author: c.author?.login || c.commit?.author?.name || 'contributor',
            date: c.commit?.author?.date || '',
            url: c.html_url || GITHUB_REPO_URL,
          }));
        }
      }

      if (!anyOk) {
        setData({
          ...INITIAL_STATE,
          status: 'offline',
          fetchedAt: new Date().toISOString(),
          errorNote: 'GitHub API unavailable or rate-limited — showing cached project links.',
        });
        return;
      }

      try {
        window.sessionStorage.setItem(CACHE_KEY, JSON.stringify({ts: Date.now(), state: next}));
      } catch {
        // Ignore quota errors
      }
      setData(next);
    } catch {
      setData({
        ...INITIAL_STATE,
        status: 'offline',
        fetchedAt: new Date().toISOString(),
        errorNote: 'Unable to reach GitHub API — showing cached project links.',
      });
    }
  }, []);

  useEffect(() => {
    void load(false);
  }, [load]);

  return {data, refresh: () => void load(true)};
}
