# Prompt 4: update `rompilot.vercel.app` for launch

Based on `main` at `9bd9dcc` and the live page's metadata (2026-12-24).

> [!IMPORTANT]
> **What has actually launched is a read-only Preview, not a production flasher.** The repository has one release, the unsigned `nightly` pre-release (Windows, Linux and macOS installers, an Android Scout APK, `SHA256SUMS`). There is no `v0.1.0` tag, the production key tables are empty, 2 of 10 devices have been scanned and **0 phones have been flashed**. The page must say so. `docs/guides/landing-page-audit.md` already forbids "production-grade flasher" and "generally available". This prompt makes the page look and work like a launched product while every claim stays true, and it switches copy automatically as the real release state changes.

**Contents:** [Current page](#1-what-i-could-and-could-not-see) | [Launch states](#2-launch-states) | [Page structure](#3-page-structure) | [Design](#4-design-direction) | [Truth plumbing](#5-truth-plumbing) | [Production hardening](#6-production-hardening) | [Acceptance](#7-acceptance-criteria) | [Phases](#8-work-phases) | [The prompt](#9-the-prompt-paste-this) | [Owner decisions](#10-owner-decisions)

## 1. What I could and could not see
- **Seen:** the page metadata. Title "RomPilot — Read-Only Android Device Intelligence & ROM Verification"; the description already says "Writes Disabled (Nightly Safe); 0 real phones flashed". That is honest copy, so the base is sound.
- **Not seen:** the page body. It did not appear in a plain fetch, so it may be client-rendered, which hurts search and link previews. The agent must check the live DOM first.
- **Source location:** the site's code is outside the RomPilot repository. The owner must give its path.

## 2. Launch states

The page is **data-driven by the real release state**, never hand-edited per release.

| State | Trigger | Headline claim allowed | Forbidden |
|---|---|---|---|
| `nightly` (today) | only the `nightly` pre-release exists | "Preview builds for testing. Scans phones and checks ROM files. Cannot flash." | "release", "stable", "production" |
| `preview` | a tagged `v0.N.x` pre-release exists | "RomPilot v0.N Preview" plus signing status stated plainly | "GA", "ready for everyone" |
| `beta` | write-enabled Beta published | Flashing only for rows in the support matrix with attestation | Any phone not in the matrix |
| `ga` | `v1.0.0` published | "Stable", with the published support matrix | Phones outside Tier A |

Today's state is `nightly`. Do not build `beta` or `ga` copy beyond a hidden, tested template.

## 3. Page structure

| Section | Content | Source |
|---|---|---|
| Hero | One sentence on what RomPilot is, **Download Preview** and **View on GitHub**, a status line "Preview: scans and checks, cannot flash yet", and a **real redacted scan** of a real phone as the demo | `README.md`, a redacted report from the repo's fixtures (owner approves) |
| What you can do today | Scan by USB or Wi-Fi; get a verdict with the reason; Drop and Check a file (L0 to L3); find official ROMs | README |
| Download | Detects the visitor's OS, offers the matching installer, labels the channel ("Nightly, pre-release, unsigned, writes disabled"), links Android Scout | GitHub Releases at build time |
| Verify your download | Per-OS tabs: `sha256sum -c SHA256SUMS --ignore-missing` (Linux), `shasum -a 256` (macOS), `Get-FileHash` (Windows), `gh attestation verify <file> -R virtual-atharvv/RomPilot`; honest notes on SmartScreen and Gatekeeper | `docs/guides/install-notes-unsigned.md` |
| How it works | USB or Wi-Fi scan, verdict, check a file, dry-run plan; "Installing comes after hardware gates" | `roadmap.md` |
| Where we are | Public progress ledger: devices scanned, flashes done, recipes signed, keys provisioned, in plain numbers | `docs/status.json` (see section 5) |
| Phones | The five verdicts; brand reality table with dates and sources; device pages from the generated `devices.json`, each marked "Unsigned draft, experimental" until keys exist | audit doc section 3 |
| Safety | Six promises, and what RomPilot will never do (FRP, lock bypass, exploits, relocking, Telegram scraping) | README, roadmap section 4 |
| Open source | GPL-3.0, good first issues, Discussions, publisher programme for ROM maintainers, security reporting | repo |
| FAQ | Why a cable; does it erase data; can it brick; what stops working after unlocking | README |
| Footer | Licence, "not affiliated with Google or phone makers", Android trademark note, privacy statement (the app has no silent telemetry) | `LICENSE`, `SECURITY.md` |

Also: `/download` (redirect to the latest release), `/verify`, `/press` (from `docs/guides/press-kit.md`), `/status`, a 404 page.

## 4. Design direction

Use the same tokens as the app redesign (Prompt 3): ink `#100E14`, parchment `#EDE3CC`, brass `#C49B52`, oxblood `#B0414F`, verdigris `#5FA790`; Fraunces for headlines, Inter for text, IBM Plex Mono for codes and hashes, all self-hosted.

- **The memorable thing:** the real scan report as the hero, with the logo's needle settling once as the verdict appears. Nothing else animates. Respect `prefers-reduced-motion`.
- Do not use a fake product mockup. Use real screenshots (after the UI redesign) or the real report. A concept image must be labelled "concept".
- Avoid: a gradient wash, identical rounded cards, pill badges for every fact, all-caps eyebrow labels, strings joined with middle dots, "Flash with confidence" style slogans.
- Write the plan first (tokens, type, ASCII wireframes), check it against the generic SaaS landing page, revise, then build and screenshot.
- Copy: sentence case, plain verbs, no internal IDs (S1 to S12, ADR numbers) on the marketing sections.

## 5. Truth plumbing

1. **`release-state.json`**, generated at build from GitHub Releases: latest non-draft release, tag, pre-release flag, publish date, asset names and sizes, and whether installers are signed (read from the release notes). The page renders only from this file.
2. **`docs/status.json` in the RomPilot repository** (a small task for that repo): `{ state, devices_scanned, flashes, recipes_signed, keys_provisioned, updated }`, kept in step with `mind.md` by a CI check. The site reads it from `main` at build time.
3. **Claims lint:** a build step that fails when the built HTML contains a phrase not allowed in the current state, for example `production`, `one-click`, `guaranteed`, `safe to flash`, `all phones`, `GA`, `v1.0`, `flash with confidence`.
4. **Rebuilds:** a Vercel deploy hook called by the RomPilot release workflow, so the page changes when a release is published. Add a scheduled rebuild as a fallback and handle GitHub API rate limits with a token and a cached copy.
5. **Link check:** every outbound link and download URL is tested during build.

## 6. Production hardening
- **Rendering:** pre-render all content to static HTML. If the site is a client-side app, move it to static generation so previews, search and no-JS visitors see the content.
- **SEO and sharing:** unique title and description, canonical URL, Open Graph and Twitter images generated from the banner, `sitemap.xml`, `robots.txt`, `SoftwareApplication` structured data with the real version and OS list.
- **Security headers:** a strict CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`; no third-party scripts. Add `/.well-known/security.txt` pointing at GitHub Security Advisories.
- **Analytics:** none by default. The app promises no silent telemetry, so the site should not undermine that. If needed, use a cookieless counter, disclosed on the page (owner decision).
- **Accessibility and performance:** see section 7.
- **Domain:** keep `rompilot.vercel.app`; a custom domain only after the name and trademark check.

## 7. Acceptance criteria
- Lighthouse, mobile and desktop: Performance, Accessibility, Best Practices and SEO each at least 95 (report the real numbers).
- Largest Contentful Paint under 2.5 s on a throttled mobile profile; no layout shift from fonts or images; marketing JavaScript kept small, with the budget stated in the PR.
- axe-core: 0 violations on every page; keyboard-only path reaches Download and Verify; reduced motion respected; works at 320 px to 1920 px with no horizontal scroll.
- With JavaScript disabled, all text, the download links and the verification steps are present.
- The claims lint passes in state `nightly` and fails on seeded forbidden phrases (include a test).
- Every download link resolves to a real asset; checksums on the page match `SHA256SUMS`.
- The hero uses a real, redacted, owner-approved report.
- English at launch; Hindi added only if every string is reviewed.

## 8. Work phases
| Phase | Work | Stop for |
|---|---|---|
| W0 Audit | Live DOM, stack, Lighthouse baseline, claims versus `landing-page-audit.md`; design plan and wireframes | **Owner approval** |
| W1 Truth plumbing | `release-state.json`, `status.json`, claims lint, deploy hook | |
| W2 Content | Sections, downloads, verify tabs, device pages from `devices.json` | |
| W3 Design | Tokens, fonts, hero with the real report, one motion moment | Owner review of screenshots |
| W4 Hardening | SEO, headers, performance, accessibility, 404, redirects | |
| W5 Launch | Preview deployment review, owner sign-off, promotion, post-launch checks | Owner go |

## 9. The prompt (paste this)

Use the **gravitas** skill. If it does not load, stop and tell me.

Work in the landing page repository at `<PATH>`. Read these from the RomPilot repository first: `README.md`, `mind.md`, `roadmap.md`, `docs/guides/landing-page-audit.md`, `docs/guides/press-kit.md`, `docs/guides/install-notes-unsigned.md`, `docs/guides/v0.1-preview-announcement-draft.md`. The audit document's forbidden-claims table is binding.

Run only phase **W__**. Start with W0 and stop for my approval.

Rules:
- The product is a read-only Preview. Never write copy that implies it flashes phones, is production-ready, signed or generally available. If the real state is unclear, ask.
- Render from `release-state.json`; do not hard-code versions, sizes or hashes.
- Use real assets only; label any concept.
- No third-party scripts or trackers. Fonts are self-hosted.
- Do not change the RomPilot repository except the small `docs/status.json` task, as a separate pull request.
- Never claim a Lighthouse, accessibility or link-check result without tool output.

Report **What changed**, **Evidence** (Lighthouse and axe output, screenshots, deployment URL), **Not verified**, then `VERDICT: PASS` or `VERDICT: FAIL -- reason`.

## 10. Owner decisions
1. The path of the site's repository and its stack.
2. Approval to use a redacted real scan as the hero.
3. Analytics: none, or a cookieless counter.
4. Whether to tag `v0.1.0` before the launch announcement; the page's state changes when you do.
5. Custom domain after the name and trademark check.
