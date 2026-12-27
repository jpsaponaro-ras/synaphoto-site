# SynaPhoto marketing site — synaphoto.com

The official marketing website for **SynaPhoto**, a private, end-to-end encrypted photo library for iOS and Android. Pre-launch. Static export, no server runtime, no database, no cookies, no analytics. Zero third-party runtime requests: the "Join the waitlist" button links out to the LaunchList-hosted signup page (`https://synaphoto.launchlist.page/`). Cloudflare zone-level Web Analytics (RUM) must stay **off** — it is the only thing that has ever injected a third-party request into this site (see the deployment record and the Cloudflare Web Analytics decision).

Built to the site brief: Next.js 15 (App Router) + TypeScript + Tailwind CSS, static export (`output: 'export'`).

## Pages

| Route | File | What it is |
|---|---|---|
| `/` | `app/(marketing)/page.tsx` | Landing: hero, the promise, how it works, key hierarchy, 32 feature cards with status pills, asking, people, sharing, honesty box, FAQ, get-the-app block (outbound "Join the waitlist" button to the LaunchList-hosted signup page, store listings "coming soon", pricing) |
| `/privacy/` | `app/(legal)/privacy/page.tsx` | Privacy policy: 15 numbered sections, engineering-review banner, change log |
| `/terms/` | `app/(legal)/terms/page.tsx` | Terms of service: 13 numbered sections (pre-launch, waitlist, keys, acceptable use, pricing, liability, governing law), engineering-review banner, change log |
| `/support/` | `app/(legal)/support/page.tsx` | Support: get help, set-up FAQ, account & data, report a problem, report a security issue, status & roadmap, legal links (privacy + terms) |
| `/404` | `app/not-found.tsx` | Not-found page in the brand voice |

## How to run

```bash
npm install        # installs Next.js 15, React 19, Tailwind 3, TypeScript, ESLint
npm run dev        # local dev server at http://localhost:3000
npm run lint       # ESLint (next/core-web-vitals)
npm run build      # type-checks, lints, and writes the static site to out/
npm run export     # alias of build: with output: 'export', the export happens during build
npm run og-image   # rasterises public/og-image.svg -> public/og-image.png (1200x630, sharp)
node scripts/check.mjs   # acceptance checks (see below)
```

The static site is `out/`: `index.html`, `privacy/index.html`, `terms/index.html`, `support/index.html`, `404.html`, `robots.txt`, `sitemap.xml`, `favicon.svg`, `og-image.svg`, `og-image.png`, `_headers`, and `_next/static/*` assets. `trailingSlash: true`, so canonical URLs are `https://synaphoto.com/privacy/`, `https://synaphoto.com/terms/` and `https://synaphoto.com/support/`.

## Go live on synaphoto.com (DNS on Cloudflare)

**Live state (2026-12-25, zone Active on Cloudflare Free):**

- Nameservers: `aida.ns.cloudflare.com`, `brady.ns.cloudflare.com` (the domain now uses Cloudflare DNS).
- **Hosting: deployed.** Pages project `synaphoto` (account `502018438031dedf61507a29f598878b`), direct upload of `out/`, production URL `https://synaphoto.pages.dev`. **Content update 2026-12-25 — deployed and verified live** (deployment `https://809eab5f.synaphoto.pages.dev`, branch `main`, 37 files): the 13 placeholders are resolved, `/terms/` was added, and the LaunchList waitlist embed replaced the placeholder facts on `/`. Live checks after deploy: `/`, `/terms/`, `/privacy/`, `/support/`, `/og-image.png`, `/sitemap.xml`, `/robots.txt` all 200 (unknown paths 404); `/` serves the LaunchList script + form and links `/terms/`, `/privacy/`, `/support/` in the footer with no "Status" line; no placeholder markers in any live HTML; `www.synaphoto.com/terms/?utm_source=test&x=1` → `301` → `https://synaphoto.com/terms/?utm_source=test&x=1`. **Second deploy 2026-12-25 — the LaunchList embed was replaced by an outbound "Join the waitlist" link** to the hosted signup page (deployment `https://dbe6c9f2.synaphoto.pages.dev`, 37 files / 10 changed). Live checks after that deploy: `/`, `/terms/`, `/privacy/`, `/support/`, `/sitemap.xml`, `/robots.txt`, `/og-image.png` all 200, unknown paths 404; `/` HTML contains `https://synaphoto.launchlist.page/` and no `embed.getlaunchlist.com`; headless probe of `/` shows **0 third-party requests, 0 cookies, 0 localStorage/sessionStorage keys, 0 iframes** (headless Chrome never receives the zone-injected Cloudflare Web Analytics beacon — see the Cloudflare Web Analytics decision), and the button opens `https://synaphoto.launchlist.page/` in a new tab with `rel="noopener"`. **Third deploy 2026-12-25 — `public/_headers` (immutable caching for `/_next/static/*`) + Cloudflare Web Analytics beacon turned off** (deployment `https://754a0ef2.synaphoto.pages.dev`, 37 files + `_headers`). Zone setting changed the same day: *Caching → Configuration → Browser Cache TTL* → **Respect Existing Headers** (it had been rewriting `/_next/static/*` to `public, max-age=14400, must-revalidate`). Live checks after that deploy: `/`, `/privacy/`, `/terms/`, `/support/`, `/sitemap.xml`, `/robots.txt`, `/og-image.png` all 200, unknown paths 404; `/_next/static/chunks/255-10e97c251ad6d290.js` answers `Cache-Control: public, max-age=31536000, immutable` on the apex; served HTML for `/`, `/privacy/`, `/terms/`, `/support/` contains no `cloudflareinsights`; a real-Chrome-UA browser audit of `/` shows **0 third-party requests, 0 cookies, empty localStorage/sessionStorage, 0 iframes**; Lighthouse mobile on the live apex: `/` **96–98 / 100 / 100 / 100** (only TBT below 1.0), `/privacy/` **100 / 100 / 100 / 100**. Redeploy later with `npx wrangler pages deploy out --project-name synaphoto --branch main --commit-dirty=true`. **Wrangler auth gotcha:** if the shell has a stale `CLOUDFLARE_API_TOKEN` set (an invalid one surfaces as `Authentication error [code: 10000]` / `Invalid access token [code: 9109]`), clear it first — `Remove-Item Env:CLOUDFLARE_API_TOKEN, Env:CLOUDFLARE_ACCOUNT_ID` — then `npx wrangler login` (browser OAuth; token is stored in `%APPDATA%\xdg.config\.wrangler\config\default.toml`).
- **Custom domains: live.** `synaphoto.com` and `www.synaphoto.com` both attached to the Pages project and serving 200 over HTTPS (`/`, `/privacy/`, `/support/`, `robots.txt`, `sitemap.xml` verified from outside). DNS: proxied `CNAME @ → synaphoto.pages.dev` and `CNAME www → synaphoto.pages.dev` (created via DNS API; Pages did not auto-create them). Apex CNAME flattening handles `@`.
- **Email Routing: enabled** (2026-12-25, done in the dashboard; destination `jpsaponaro@gmail.com` verified). The dead Namecheap `eforward*` MX records were deleted. Live DNS: MX `route1/2/3.mx.cloudflare.net` (priorities 7/81/31), SPF TXT `v=spf1 include:_spf.mx.cloudflare.net ~all`, DKIM TXT `cf2024-1._domainkey`, DMARC TXT `_dmarc` = `v=DMARC1; p=reject;` (all three TXT records written by Cloudflare). Routing rules (created via API): `support@`, `privacy@`, `security@`, `hello@` → forward to `jpsaponaro@gmail.com`; catch-all disabled (drop). **Delivery verified end-to-end 2026-12-25**: test from `joesaponaro2@gmail.com` → `security@synaphoto.com` arrived in `jpsaponaro@gmail.com` (Gmail headers: `mailed-by: synaphoto.com` = Cloudflare forwarding hop, `signed-by: gmail.com` = original DKIM intact).
- **`www → apex` 301 redirect: live** (created in the dashboard, 2026-12-25). Redirect Rule `www to apex`: When **Hostname equals `www.synaphoto.com`** → **Dynamic** URL `concat("https://synaphoto.com", http.request.uri.path)`, ✓ preserve query string, 301. Verified from outside: `www.synaphoto.com/privacy/?utm=test&a=b` → `301` → `https://synaphoto.com/privacy/?utm=test&a=b` (1 redirect, final 200); apex untouched (200). Dashboard gotchas: paste the condition into the expression editor or the simple builder's **Hostname = equals** fields — pasting `http.host eq "…"` into the Value box makes a `URI Full wildcard` that never matches; and the destination must be **Dynamic** — **Static** treats `concat(...)` as a literal URL and loops. The "This rule may not apply to your traffic" warning is a false positive for CNAME-to-`pages.dev` records (both hostnames resolve to Cloudflare proxy IPs, so traffic is proxied and the rule does apply).

Because DNS lives on Cloudflare, **Cloudflare Pages** is the host: apex CNAME flattening works there (it did not on Namecheap DNS), and Pages Free includes unlimited static requests, 500 builds/month, 100 custom domains per project.

### 1. Deploy to Cloudflare Pages

Option A — direct upload (no Git needed):

1. `npm run build` (refreshes `out/`).
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Upload assets** → project name `synaphoto` → drag the `out` folder → Deploy.
   (Or from this folder: `npx wrangler pages deploy out --project-name synaphoto` — first run opens a browser login.)

Option B — Git integration (auto-deploy on every push):

1. Push this folder to a GitHub repository (`git remote add origin …; git push -u origin main`).
2. Workers & Pages → Create → Pages → **Connect to Git** → pick the repo.
3. Build command `npm run build`; output directory `out`; add environment variable `NODE_VERSION` = `20` (or `22`).

### 2. Attach the domain (let Pages write the DNS)

Pages project → **Custom domains → Set up a custom domain** → `synaphoto.com`. Because the zone is on Cloudflare, Pages creates the proxied apex CNAME automatically (that is the piece Namecheap DNS could not do). Then add `www.synaphoto.com` the same way. Do **not** hand-create A/CNAME records for `@` or `www` — Pages adds and manages its own. SSL certificates provision automatically. Optional: a Redirect Rule in the zone sending `www.synaphoto.com/*` → `https://synaphoto.com/$1` (301) so only the apex is canonical.

### 3. Email forwarding — Cloudflare Email Routing (done 2026-12-25)

**Done: Cloudflare Email Routing is enabled**, destination `jpsaponaro@gmail.com` verified, the four rules (`support@`, `privacy@`, `security@`, `hello@`) created. The steps below are kept as the record of how it is done (and for re-setup if the zone is ever rebuilt). Namecheap's Email Forwarding is unusable here: their KB limits it to domains on BasicDNS/PremiumDNS/FreeDNS, and this zone uses Cloudflare nameservers.

**Why Cloudflare Email Routing** (free, included in every Cloudflare zone): the old Namecheap `eforward` MX/SPF records survived the nameserver move, but the aliases behind them could no longer be managed or updated. Enabling Email Routing replaces the MX (and adds Cloudflare's SPF/DKIM/DMARC TXT records) with Cloudflare's own in one step.

1. Dashboard → zone `synaphoto.com` → **Email → Email Routing → Get started**.
2. Add a **destination address** (your personal inbox) and click the verification link that arrives in that inbox.
3. **Enable Email Routing** — accept the prompt to delete the conflicting `eforward*` MX records. Cloudflare writes its own MX + SPF TXT. (No manual DNS edits; nothing else on the zone uses the old records.)
4. **Routing rules → Custom addresses**: create `support@synaphoto.com`, `privacy@synaphoto.com`, `security@synaphoto.com` (+ `hello@synaphoto.com` optional), each with action *Send to → your destination inbox*. Leave catch-all off.
5. Send a real test to `support@synaphoto.com` and confirm it lands in the destination inbox; check `dns.google` shows the new MX (`*.mx.cloudflare.net` style) and the SPF TXT. Check, don't guess, before launch.

API notes (per the Cloudflare API reference, checked 2026-12-25): enabling = `POST /zones/{zone_id}/email/routing/dns` and needs token permission **Zone → Zone Settings: Edit** (`Zone Settings Write`); creating/verifying the destination = `POST /accounts/{account_id}/email/routing/addresses` and needs **Account → Email Routing Addresses: Edit**; creating rules = `POST /zones/{zone_id}/email/routing/rules` with **Zone → Email Routing Rules: Edit** — and the destination must be verified first (`Destination address is not verified` otherwise). Plain **Zone → DNS: Edit** can delete the old `eforward*` records but cannot enable routing.

Aliases needed: `support@synaphoto.com`, `privacy@synaphoto.com`, `security@synaphoto.com` (+ `hello@synaphoto.com` optional).

### Fallback host: Vercel

If you ever prefer Vercel instead: Hobby is $0 and its fair-use guidelines list marketing sites as fair use (100 GB transfer/month). Import the repo at vercel.com, then in Vercel → Settings → Domains add `synaphoto.com` and `www` and copy the apex `A` and `www` `CNAME` values from that screen into Cloudflare DNS as **DNS only (grey cloud)** records. Keep the MX and SPF records untouched, and remove the Pages-managed CNAME records first so the two hosts don't fight over the apex.

## Acceptance checks (`node scripts/check.mjs`)

Current results at the time of writing:

- Feature cards: 32 cards, every body 61–70 words (brief range: 60–110), every card has a status pill.
- Tokens: 14/14 hex values in `styles/tokens.css` match the brief exactly.
- Forbidden strings: the brief's §5 banned-phrase list plus the pre-rename product name from §1 (the exact list lives in `scripts/check.mjs`) — 0 hits across source and built pages.
- Built pages: one `h1` each, `lang="en-US"`, external hosts in HTML are `https://synaphoto.com` (canonicals, Open Graph) and `https://synaphoto.launchlist.page` (the plain "Join the waitlist" link on `/` only); 0 third-party `<script>`/`<link rel="stylesheet">` tags on any page (this scans `out/` only — edge-injected tags such as Cloudflare Web Analytics never appear in the build; see the Cloudflare Web Analytics decision), required verbatim strings present on `/`, privacy banner and 15 sections on `/privacy/`, terms banner and 13 sections on `/terms/`, the "Never send us your photos or your recovery key" warning on `/support/`.
- No `@font-face`, no `url()` in CSS, no Google Fonts, no CDN scripts; the JS bundle is Next.js/React runtime only.
- Placeholders: 0 unique markers (all 13 resolved 2026-12-25 — values under "Resolved content values") and 0 markers in built HTML (checked by the script).

Browser checks — **run and passed on 2026-12-25** against `out/` served locally (`http://127.0.0.1:4173`), headless Chrome (Lighthouse mobile preset):

- Lighthouse: `/` **95 / 100 / 100 / 100**; `/privacy/` **100 / 100 / 100 / 100**; `/support/` **100 / 100 / 100 / 100** (performance / accessibility / best practices / SEO). All ≥ 95.
- Lighthouse on the **live apex, 2026-12-25** (mobile, after the third deploy): `/` **96–98 / 100 / 100 / 100** — the range is run-to-run variance in Total Blocking Time (160–210 ms of React hydration long tasks; the only metric below 1.0; 10 requests, 0 third-party, FCP = LCP 1.2 s, SI 1.7 s, CLS 0); `/privacy/` **100 / 100 / 100 / 100** (TBT 70 ms, 12 requests, 0 third-party).
- Layout probe at 360 / 768 / 1280 / 1440 px on all three pages: no horizontal overflow, no element past the viewport edge, 0 console errors, 0 failed requests, no cookies, no localStorage/sessionStorage. H1 28px mobile → 54px desktop on `/`. Only sub-44px targets are inline text links (24–27px tall; WCAG 2.5.8 AA needs 24px); every button/CTA is ≥ 44px.
- Visual pass (screenshots reviewed at 360 and 1280): hero, promise card, pipeline row, key hierarchy, feature cards + status pills, asking section with phone mock, footer, privacy change-log table (scrolls inside its own wrapper on mobile). Scroll-reveal settles at opacity 1; content stays visible without JS and under `prefers-reduced-motion`.
- Keyboard pass: first Tab focuses the visible "Skip to content" link (2px sky focus ring) and Enter moves to `#main`; all 11 FAQ accordions toggle with Enter (open) and Space (close), `aria-expanded` flips, `aria-controls` panel becomes visible.

Re-run these after deploying, against the live HTTPS URL, including `/terms/` and the "Join the waitlist" link on `/`.

## Design tokens (`styles/tokens.css`)

Defined once there; Tailwind maps them in `tailwind.config.ts` (`ink-*`, `blue-700`, `sky-300`, `fg-*`, `ok-400`, `warn-400`, `bad-*`). No hex value lives anywhere else.

| Token | Hex | Use |
|---|---|---|
| `--ink-900` | `#0b1220` | page canvas |
| `--ink-800` | `#111c2e` | cards, rows, panels |
| `--ink-700` | `#1e293b` | dividers, thumbnail plates |
| `--ink-950` | `#0f172a` | photo wells, deepest insets |
| `--blue-700` | `#1d4ed8` | primary action |
| `--sky-300` | `#7dd3fc` | kicker text, accent underline, focus ring |
| `--text-100` | `#f8fafc` | headings |
| `--text-200` | `#e2e8f0` | body on dark |
| `--text-400` | `#94a3b8` | secondary / meta |
| `--text-500` | `#64748b` | muted non-text marks |
| `--ok-400` | `#4ade80` | "In the app" pill, "cannot see" marks |
| `--warn-400` | `#fbbf24` | "In progress" pill, notes, caveats |
| `--bad-400` | `#f87171` | "no" marks |
| `--bad-300` | `#fca5a5` | error body text |
| `--overlay` | `rgba(2, 6, 23, 0.72)` | modal scrims |

Light "paper" tokens from the brief are defined under `.paper` in `styles/tokens.css` for print/legal use only; the site is dark everywhere.

Typography: system font stack (`--font-sans`), no webfont, no `@font-face`, no Google Fonts request. Kicker 11px/700/2px uppercase sky-300; section label 12px/700/1.2px uppercase; H1 28px mobile → 54px desktop; lead 17–20px text-400; body 16–17px line-height 1.6 text-200; card label 14px/600; card detail 12px text-400; `font-variant-numeric: tabular-nums` on numbers (`.num`). Radius: cards 12px, buttons 10px, thumbnails 8px. Motion: 180ms ease-out fade + 6px rise on scroll (`components/Reveal.tsx`), fully disabled under `prefers-reduced-motion`.

## Copy-voice rules

- Plain, quiet, specific. Short declaratives, concrete nouns. Say what the app does and what it refuses to do.
- No fear, no hype, no absolutes without scope. The §5 banned-phrase list is enforced by `scripts/check.mjs`. Never make a blanket claim about what the company can or cannot see — say exactly what the server can and cannot see.
- The app's own lines are reused verbatim: "An empty inbox is a normal day.", "Nothing shows this in your library yet.", "A suggestion is only a suggestion.", "Nothing is deleted for you.", "No public links. Ever.", "The server stores. The device decides.", "The library can see a photo twice, and keeps no picture of it.", "Never guess. Never delete for the user.", "The app asks; it does not decide.", "A name attached to a face is personal data."
- Second person, present tense; "we" used sparingly; "the app" / "your phone", never "our platform" / "our solution".
- American English. Sentence-case headings; ALL-CAPS only for small kicker labels.
- Faces: always "Android first". Never imply a web client exists.
- Numbers allowed and used: 256-bit keys; 64-bit masked perceptual signature (12 of 64 bits at 0.85, widest band); 192-float face embedding; ≤200 photos per scan; 2 reference photos per person / 8 total; thresholds 0.5 grouping / 0.65 recognition; 0.66–0.85 same person vs 0.04–0.27 different people cosine; ~5.5 MB models.
- Status pills follow reality: "In the app" only for the capabilities listed as shipped in the brief (§8); "In progress" for events, places, stories, chronology and "on this day"; everything else "Planned".

## Project structure

```
app/
  layout.tsx                  metadata, OG/Twitter (og-image.png), icon links (favicon.svg, 48 px PNG, apple-touch-icon), skip link, Nav + Footer
  globals.css                 Tailwind layers + base/component styles
  not-found.tsx               404 in brand voice
  (marketing)/page.tsx        landing page
  (legal)/privacy/page.tsx    privacy policy (PolicyArticle + content/privacy.ts)
  (legal)/terms/page.tsx      terms of service (PolicyArticle + content/terms.ts)
  (legal)/support/page.tsx    support
components/
  Nav.tsx (client)            header — brand lockup on the paper chip (40 px) — + mobile menu (aria-expanded / aria-controls)
  Footer.tsx                  links: Privacy, Terms, Support, Security; entity + address line; trademark notice
  Section.tsx                 section shell (kicker label, h2, lead)
  Card.tsx  Pill.tsx
  Accordion.tsx (client)      buttons with aria-expanded, aria-controls, hidden panels
  Reveal.tsx (client)         IntersectionObserver scroll reveal, reduced-motion aware
  KeyHierarchyDiagram.tsx     URK → device / recovery / domain / identity / file keys, Collection Key
  PipelineDiagram.tsx         Pick → Strip EXIF & GPS → Encrypt → Store ciphertext → Decrypt on enrolled device
  PhoneMock.tsx               dark phone frame for the prompt sheet and People card mockups
  PlaceholderText.tsx         highlights [marker] text in legal pages (no markers remain)
  PolicyArticle.tsx           shared shell for /privacy/ and /terms/ (banner, contents, numbered sections)
  WaitlistLink.tsx            outbound link to the LaunchList-hosted signup page (no third-party script on this site)
content/
  site.ts                     meta, nav, hero, promise, pipeline, keyHierarchy, asking, people, sharing, honesty, faq, waitlist, footer
  features.ts                 7 groups, 32 cards, 60–110 words each, status pill per card
  privacy.ts                  15 policy sections (typed)
  terms.ts                    13 terms sections (same PolicySection type as privacy.ts)
  support.ts                  support sections and accordions
styles/tokens.css             the palette (single source of truth), incl. the brand-mark --sp-paper/--sp-ink/--sp-clay tokens
public/                       favicon.svg (brand kit's simple 32 px art), og-image.svg (the brand kit's 1200×630 social card, outlined), og-image.png (its raster), robots.txt, sitemap.xml, _headers (Cloudflare Pages: /_next/static/* -> Cache-Control: public, max-age=31536000, immutable), brand/ (synaphoto lockup + mark SVGs, reversed lockup + mark SVGs, icon SVG, synaphoto-icon-1024.png, favicon-48.png — copied verbatim from the brand kit)
scripts/check.mjs             acceptance checker (word counts, tokens, banned strings, built-HTML checks)
scripts/og-image.mjs          rasterises og-image.svg → og-image.png with sharp (npm run og-image)
LEGAL-REVIEW.md               counsel review packet for /privacy/ and /terms/ (verbatim text, claims, measured facts, 28 open questions); repo root, not deployed
```

## Resolved content values (the 13 former placeholders)

All 13 markers were resolved on 2026-12-25 at the owner's direction. `node scripts/check.mjs` now reports **0 placeholders in source and 0 in built HTML**. The values live in `content/site.ts`, `content/privacy.ts`, `content/terms.ts`, `content/support.ts` and `app/layout.tsx`.

| # | Item | Value as shipped | Where |
|---|---|---|---|
| 1 | Waitlist signup | Outbound "Join the waitlist" button → `https://synaphoto.launchlist.page/` (the LaunchList-hosted signup page for form `frm_yzgcgftj2kr3`), opens in a new tab (`components/WaitlistLink.tsx`) — no script, cookie or browser storage on this site | `content/site.ts` (landing "Get the app") |
| 2 | Store listings | "Coming soon — App Store and Google Play listings are not live yet." (no store URLs yet) | `content/site.ts` (landing "Get the app") |
| 3 | Pricing | Free up to 20 GB of storage. Beyond 20 GB: $10 per added GB. | `content/site.ts` (landing "Get the app"), `content/terms.ts` §7 |
| 4 | Legal entity + address | SynaPhoto LLC, 2208 New Hope Drive, Chapel Hill, NC 27514 | `content/site.ts` (footer), `content/privacy.ts` §1, `content/terms.ts` §1 |
| 5 | Status page URL | **Skipped by decision:** footer link removed; `/support/` reads "Pre-launch: there is no public status page yet. This section is the status." | `content/site.ts` (footer), `content/support.ts` |
| 6 | Terms of service URL | Local page `/terms/`, linked from footer, `/support/` Legal section and `sitemap.xml` | `content/site.ts`, `content/support.ts`, `content/terms.ts` |
| 7 | Effective date | December 25, 2026 (header and change-log row on both legal pages) | `content/privacy.ts`, `content/terms.ts` |
| 8 | Retention periods | Account/ciphertext: while active. On deletion: records erased immediately, encrypted media purged ≤30 days, backups ≤90 days, wrapped keys destroyed at deletion (crypto-shred). Support emails: 24 months. Access/upload timestamps + IP-derived region: 30 days. Erasure receipts: 12 months. Waitlist email: until the beta opens or on request. | `content/privacy.ts` §8 |
| 9 | In-app deletion path | Settings → Account → Delete account | `content/privacy.ts` §9, `content/terms.ts` §4 and §8 |
| 10 | Export format and path | JSON via Settings → Export | `content/privacy.ts` §10, `content/site.ts` (FAQ), `content/support.ts` (Account & data) |
| 11 | Age threshold | 13+ ("not directed at children under 13…") | `content/privacy.ts` §13, `content/terms.ts` §4 |
| 12 | Support response time | 2 business days | `content/support.ts` (Get help) |
| 13 | og-image.png | `public/og-image.png`, 1200×630 PNG rasterised from `public/og-image.svg` (the brand kit's `synaphoto-og-card.svg`, outlined) with `npm run og-image` (sharp devDependency); Open Graph + Twitter metadata point at the PNG | `app/layout.tsx`, `scripts/og-image.mjs` |

Decisions recorded with the values:

- **ToS lives on this site as `/terms/`** — a minimal 13-section pre-launch Terms of Service in the same `PolicyArticle` shell as `/privacy/` (engineering-review banner kept on both).
- **No status page link for now** — the footer Status line is gone and the Support roadmap section says there is no public status page yet.
- **Waitlist links out to LaunchList's hosted page instead of embedding it.** The embed (`embed.getlaunchlist.com/v1/embed.js`) was measured on the live site: it set a Cloudflare bot-management cookie (`__cf_bm`, HttpOnly, partitioned, on `embed.getlaunchlist.com`) and wrote `localStorage["ll_fp2"]` first-party — which contradicted `/privacy/` §4 ("no third-party trackers on this website … and no cookies on this website") and the footer's "No trackers, no cookies…". Replacing the embed with a plain outbound link to `https://synaphoto.launchlist.page/` (new tab, `rel="noopener"`) returns the site to **zero third-party requests, zero cookies, zero storage**, so the existing policy wording stands as written and no privacy edit is needed. (Caveat found the same day: the headless probe used for that check missed an edge-injected Cloudflare Web Analytics beacon — it is not in the build and was turned off in the zone, see the next bullet — after which the measurement holds.)
- **Cloudflare Web Analytics (zone-level automatic setup) was injecting a beacon into `synaphoto.com` — turned off in the dashboard 2026-12-25.** Measured 2026-12-25: the apex served an edge-injected `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js/vce701823e78c4301a35b7e07294d87301792088814092" … data-cf-beacon='{"version":"2024.11.0","token":"71ea9d03418e4ffa912973454d2b7c30","r":1,"spa":2}'>` on every route (`/`, `/privacy/`, `/terms/`, `/support/`). It was **not** in `out/` — the `synaphoto.pages.dev` deployments serve HTML without it — the zone's Web Analytics automatic setup applied it at the edge. It is cookieless (0 cookies, empty localStorage/sessionStorage, 0 iframes, measured with a real Chrome UA) but it was a third-party request, so it contradicted `/privacy/` §4, the footer's "No trackers, no cookies…" line and the intro's "zero third-party runtime requests". **Probe caveat:** Cloudflare skips the injection for headless Chrome (`HeadlessChrome` client hints), so a headless-only probe reports 0 third-party requests and misses it; Lighthouse loads it (200, 10.4 kB, `legacy-javascript` flagged 10.5 kB) and so does any real-UA check. Disabled in the Cloudflare dashboard (Analytics & Logs → Web Analytics → synaphoto.com → automatic setup off); verified after: no `cloudflareinsights` in served HTML on any route, 0 third-party requests, 0 cookies, empty storage, Lighthouse `/` 96–98 / 100 / 100 / 100 and `/privacy/` 100 / 100 / 100 / 100. The wrangler OAuth token cannot flip this from the CLI (granted scopes include `zone:read`, `account:read`, `pages:write` but no analytics or zone-settings write — the RUM API and zone settings API both answer 403), and `scripts/check.mjs` #7 scans `out/` only, so it is a dashboard setting to leave off and a served-HTML check to repeat after any zone-level change.
- **Email aliases** `support@`, `privacy@`, `security@` (+ optional `hello@`) are live via Cloudflare Email Routing (see "Go live" §3).

## Decisions and deviations from the brief

- **Status pills follow §8 literally.** Sharing (wrapped Collection Key), the family/household library and per-household blind dedupe are marked **Planned**, because §8 names neither in the "In the app" nor the "In progress" list (the rule: if in doubt, Planned). The support roadmap repeats the §8 wording rather than §7.3's sample line, which called the browse read model "in progress" while §8 lists it "In the app".
- **`--text-500` is restricted to non-text marks.** `#64748b` on `#0b1220` measures 3.99:1, below WCAG AA for small text. Section labels and the "Planned" pill label therefore use `--text-400` (`#94a3b8`, 7.4:1); `--text-500` is used only for the Planned pill's dot and muted borders. Every other text pair on the site passes AA.
- **Status legend** added under the feature grid (not in the brief) so the three pills are self-explanatory.
- **Value-prop lines are verbatim.** All twelve §2 lines appear on the landing page exactly as worded, including "A personal knowledge graph, encrypted end to end." (hook under the pipeline) and "Duplicates, bursts and quality — measured on your device." (Library health group note).
- **`npm run export` is an alias of `npm run build`**: with `output: 'export'`, the static export is produced during `next build`, in `out/`.
- **`trailingSlash: true`** so the site works on any static host and canonicals are `https://synaphoto.com/privacy/` and `https://synaphoto.com/support/`.
- **OG image is PNG** (`public/og-image.png`, 1200×630) rasterised from the SVG source `public/og-image.svg` by `npm run og-image` (`scripts/og-image.mjs`, `sharp` devDependency); OG/Twitter metadata point at the PNG because social platforms prefer it. The SVG source is the brand kit's card (`docs/brand/synaphoto-og-card.svg`): paper ground `#F5F2EB`, the archway mark at `translate(110 145) scale(1.15)`, the outlined `SynaPhoto` wordmark at 76 px, two taglines at 32 px (`Your photos, encrypted on your device.` / `A private memory palace. Yours to ask.`) and the domain line `synaphoto.com · end-to-end encrypted` at 22 px — all outlines from Inter, no live text.
- **Legal pages share one shell** (`components/PolicyArticle.tsx`): `/privacy/` and `/terms/` differ only in their content files (`content/privacy.ts`, `content/terms.ts`), so layout and styling stay identical.
- **Counsel review packet is `LEGAL-REVIEW.md`** at the repo root (not deployed, not in `out/`): verbatim text of `/privacy/` and `/terms/`, the site claims they rely on, the 2026-12-25 measurements behind them (no third-party scripts, no cookies, RUM beacon off), and 28 open questions — processors/LaunchList gap (§2 omits the waitlist email, §11 says AWS us-east-2 only), retention enforcement, the pre-launch deletion path, privacy-rights regimes, face data and biometric statutes, §5 external model calls, security reporting vs acceptable use, pricing unit, liability/disclaimers/boilerplate, notices and entity address. The engineering-review banner stays on both pages until counsel answers; removing it means deleting `banner:` from both content files and the two banner strings in `scripts/check.mjs` (lines 159, 167).
- **Brand kit applied (2026-12-25)** — the synaphoto logo kit's `docs/brand/web-kit.md` (in the app repository) was followed as written. Artwork copied byte-for-byte into `public/brand/`: `synaphoto-lockup-trademark.svg` (header), `synaphoto-lockup.svg`, `synaphoto-mark-trademark.svg`, `synaphoto-mark.svg`, `synaphoto-icon.svg`, `synaphoto-icon-1024.png` (from the app repo's `frontend/assets/icon.png`, opaque square → `apple-touch-icon`), `favicon-48.png` (from `frontend/assets/favicon.png`); `synaphoto-favicon-simple.svg` → `public/favicon.svg` (replaces the earlier favicon). The SVGs declare the proper `xmlns` and carry outlined wordmark/`™`/`®` paths — no live text, no font, no recolouring. Header (`components/Nav.tsx`): the text link became `<Link aria-label="SynaPhoto home">` wrapping `synaphoto-lockup-trademark.svg` at 40 px (`h-10 w-auto`, real box 640×160 = 4:1). The header is dark (`bg-ink-900/95`) and no reversed artwork exists, so the lockup sits on the kit's paper chip (`bg-brand-paper px-3 py-2 rounded-button` = `#F5F2EB`, 8×12 padding, 10 px radius — §4). `app/layout.tsx` metadata emits the three `<link>` tags from §2 (SVG icon, 48 px PNG, apple-touch-icon). Footer adds `SynaPhoto™ is a trademark of SynaPhoto LLC.` (`footer.trademark`, `content/site.ts`) — the kit's `[owner]` filled with the entity already named in `footer.legal`; `™` per §5, `®` only once a registration issues. `--sp-paper`, `--sp-ink`, `--sp-clay` were added to `styles/tokens.css` and mapped in `tailwind.config.ts` (`brand.*`) because hex values live only in the token file. Zero runtime cost added: static SVG files, no script, no webfont, no third-party request. `scripts/check.mjs` §8 (appended at the end — the banner lines 159/167 are unchanged) now asserts the three icon links, the header lockup, the notice, the exported files and the `--sp-*` tokens.
- **Brand kit: reversed artwork and OG card (2026-12-25)** — the kit then cut the pieces it had listed as not-in-the-set: `synaphoto-lockup-trademark-reversed.svg` and `synaphoto-lockup-reversed.svg` (the ink lockups with every `#18181B` swapped to paper `#F5F2EB`, hearts left clay — no path moved), `synaphoto-mark-reversed.svg` (ink `#18181B` tile, paper archway, clay hearts) and `synaphoto-og-card.svg` (1200×630 paper card: mark, wordmark at 76 px, two taglines at 32 px, domain line at 22 px). All of them were made with the kit's `tools/outline_wordmark.py`, extended to the six type-bearing files: every run is an Inter outline, valid `xmlns`, no `<text>`, no font reference; the card's domain line is Inter rather than the draft's monospace stack, because only Inter's licence ships with the kit. **Header (`components/Nav.tsx`): the paper chip is gone** — the dark header (`bg-ink-900/95`) now draws `synaphoto-lockup-trademark-reversed.svg` at 40 px (`h-10 w-auto`, box still 640×160) straight on the header. `public/og-image.svg` is replaced by the kit's card (the earlier dark OG design is in git history) and `public/og-image.png` regenerated by `npm run og-image`; `meta.ogAlt` (`content/site.ts`) now mirrors the card's wording. The plain reversed lockup and the reversed mark are also exported under `public/brand/` (unreferenced for now). `scripts/check.mjs` §8 additionally asserts the reversed header source, that built pages contain neither the ink header source nor `bg-brand-paper`, the three new brand files, and that `og-image.svg` is the outlined 1200×630 card (paper ground, `wordmark`/`tagline-1`/`tagline-2`/`footer` path ids, no live `<text>`).
- **Waitlist links out to LaunchList** (`components/WaitlistLink.tsx`, a plain `<a>` to `https://synaphoto.launchlist.page/`) instead of embedding a third-party script, so `/` loads no third-party code at all (with zone-level Cloudflare Web Analytics off — see the deployment record); the "Get the app" cards sit in a 2-column grid under the button.
- **Hero H1** is 28px on mobile and 54px on desktop, per §6.
- **This project supersedes the earlier WordPress kit** at `../synaphoto-wordpress/` (content drafts + the WordPress.com DNS sheet). The zone's DNS is now on Cloudflare (`aida`/`brady.ns.cloudflare.com`), with the Namecheap MX (`eforward1–5`) and SPF records intact; Cloudflare Pages is the host (see "Go live" above). No WordPress.com plan is needed for this path.

