import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export const FORBIDDEN_BY_STATE = {
  nightly: [
    {label: 'production', regex: /\bproduction\b/i},
    {label: 'production-grade', regex: /\bproduction[-\s]grade\b/i},
    {label: 'one-click', regex: /\bone[-\s]click\b/i},
    {label: 'guaranteed', regex: /\bguaranteed\b/i},
    {label: 'safe to flash', regex: /\bsafe\s+to\s+flash\b/i},
    {label: 'all phones', regex: /\ball\s+phones\b/i},
    {label: 'GA', regex: /\bGA\b/},
    {label: 'v1.0', regex: /\bv1\.0(\.0)?\b/i},
    {label: 'flash with confidence', regex: /\bflash\s+with\s+confidence\b/i},
    {label: 'generally available', regex: /\bgenerally\s+available\b/i},
    {label: 'ready for everyone', regex: /\bready\s+for\s+everyone\b/i},
    {label: 'stable', regex: /\bstable\b/i},
  ],
  preview: [
    {label: 'production-grade', regex: /\bproduction[-\s]grade\b/i},
    {label: 'generally available', regex: /\bgenerally\s+available\b/i},
    {label: 'ready for everyone', regex: /\bready\s+for\s+everyone\b/i},
    {label: 'GA', regex: /\bGA\b/},
    {label: 'flash with confidence', regex: /\bflash\s+with\s+confidence\b/i},
  ],
  beta: [
    {label: 'generally available', regex: /\bgenerally\s+available\b/i},
    {label: 'all phones', regex: /\ball\s+phones\b/i},
  ],
  ga: [
    {label: 'guaranteed', regex: /\bguaranteed\b/i},
    {label: 'all phones', regex: /\ball\s+phones\b/i},
  ],
};

// Phrases explicitly documented as forbidden examples inside the Press Kit page (/press)
// are placed inside <section data-claims-lint-ignore="forbidden-examples"> and stripped before scanning.
export function extractVisibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<section[^>]+data-claims-lint-ignore="forbidden-examples"[^>]*>[\s\S]*?<\/section>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export function lintTextForState(text, state = 'nightly') {
  const rules = FORBIDDEN_BY_STATE[state] || FORBIDDEN_BY_STATE.nightly;
  const violations = [];
  for (const rule of rules) {
    const match = text.match(rule.regex);
    if (match) {
      const idx = Math.max(0, (match.index || 0) - 36);
      const snippet = text.slice(idx, (match.index || 0) + match[0].length + 36).trim();
      violations.push({label: rule.label, snippet});
    }
  }
  return violations;
}

function collectHtmlFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectHtmlFiles(full));
    } else if (entry.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  const distDir = path.resolve(process.cwd(), 'dist');
  const releaseStatePath = path.resolve(process.cwd(), 'src/data/release-state.json');
  const releaseState = JSON.parse(fs.readFileSync(releaseStatePath, 'utf8'));
  const state = releaseState.state || 'nightly';

  const htmlFiles = collectHtmlFiles(distDir);
  if (htmlFiles.length === 0) {
    console.error('[claims-lint] ERROR: No HTML files found in dist/. Run vite build first.');
    process.exit(1);
  }

  let totalViolations = 0;
  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    // Check meta title & description explicitly too
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    const metaDescMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    const visible = [
      titleMatch ? titleMatch[1] : '',
      metaDescMatch ? metaDescMatch[1] : '',
      extractVisibleText(html),
    ].join(' ');

    const violations = lintTextForState(visible, state);
    if (violations.length > 0) {
      totalViolations += violations.length;
      console.error(`\n[claims-lint] FAIL in ${path.relative(process.cwd(), file)} (state=${state}):`);
      for (const v of violations) {
        console.error(`  - Forbidden claim "${v.label}": "...${v.snippet}..."`);
      }
    }
  }

  if (totalViolations > 0) {
    console.error(`\n[claims-lint] FAILED with ${totalViolations} forbidden claim(s) for state "${state}".`);
    process.exit(1);
  }

  console.log(`[claims-lint] PASS: Checked ${htmlFiles.length} HTML file(s) in state "${state}" — 0 forbidden claims.`);
}
