# SynaPhoto marketing site — synaphoto.com

The official marketing website for **SynaPhoto**, a private, end-to-end encrypted photo library for iOS and Android. Pre-launch. Static export, no server runtime, no database, no third-party runtime requests, no cookies, no analytics.

Built to the site brief: Next.js 15 (App Router) + TypeScript + Tailwind CSS, static export (`output: 'export'`).

## Pages

| Route | File | What it is |
|---|---|---|
| `/` | `app/(marketing)/page.tsx` | Landing: hero, the promise, how it works, key hierarchy, 32 feature cards with status pills, asking, people, sharing, honesty box, FAQ, get-the-app block |
| `/privacy/` | `app/(legal)/privacy/page.tsx` | Privacy policy: 15 numbered sections, engineering-review banner, change log |
| `/support/` | `app/(legal)/support/page.tsx` | Support: get help, set-up FAQ, account & data, report a problem, report a security issue, status & roadmap, legal links |
| `/404` | `app/not-found.tsx` | Not-found page in the brand voice |

## How to run

```bash
npm install        # installs Next.js 15, React 19, Tailwind 3, TypeScript, ESLint
npm run dev        # local dev server at http://localhost:3000
npm run lint       # ESLint (next/core-web-vitals)
npm run build      # type-checks, lints, and writes the static site to out/
npm run export     # alias of build: with output: 'export', the export happens during build
node scripts/check.mjs   # acceptance checks (see below)
```

The static site is `out/`: `index.html`, `privacy/index.html`, `support/index.html`, `404.html`, `robots.txt`, `sitemap.xml`, `favicon.svg`, `og-image.svg`, and `_next/static/*` assets. `trailingSlash: true`, so canonical URLs are `https://synaphoto.com/privacy/` and `https://synaphoto.com/support/`.

## Go live on synaphoto.com (DNS on Cloudflare)

**Live state (2026-12-25, zone Active on Cloudflare Free):**

- Nameservers: `aida.ns.cloudflare.com`, `brady.ns.cloudflare.com` (the domain now uses Cloudflare DNS).
- **Hosting: deployed.** Pages project `synaphoto` (account `502018438031dedf61507a29f598878b`), direct upload of `out/` (33 files), production URL `https://synaphoto.pages.dev`.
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
- Built pages: one `h1` each, `lang="en-US"`, only external host in HTML is `https://synaphoto.com` (canonicals and Open Graph), required verbatim strings present on `/`, privacy banner and 15 sections on `/privacy/`, the "Never send us your photos or your recovery key" warning on `/support/`.
- No `@font-face`, no `url()` in CSS, no Google Fonts, no CDN scripts; the JS bundle is Next.js/React runtime only.
- Placeholders: 13 unique markers (table below).

Browser checks — **run and passed on 2026-12-25** against `out/` served locally (`http://127.0.0.1:4173`), headless Chrome (Lighthouse mobile preset):

- Lighthouse: `/` **95 / 100 / 100 / 100**; `/privacy/` **100 / 100 / 100 / 100**; `/support/` **100 / 100 / 100 / 100** (performance / accessibility / best practices / SEO). All ≥ 95.
- Layout probe at 360 / 768 / 1280 / 1440 px on all three pages: no horizontal overflow, no element past the viewport edge, 0 console errors, 0 failed requests, no cookies, no localStorage/sessionStorage. H1 28px mobile → 54px desktop on `/`. Only sub-44px targets are inline text links (24–27px tall; WCAG 2.5.8 AA needs 24px); every button/CTA is ≥ 44px.
- Visual pass (screenshots reviewed at 360 and 1280): hero, promise card, pipeline row, key hierarchy, feature cards + status pills, asking section with phone mock, footer, privacy change-log table (scrolls inside its own wrapper on mobile). Scroll-reveal settles at opacity 1; content stays visible without JS and under `prefers-reduced-motion`.
- Keyboard pass: first Tab focuses the visible "Skip to content" link (2px sky focus ring) and Enter moves to `#main`; all 11 FAQ accordions toggle with Enter (open) and Space (close), `aria-expanded` flips, `aria-controls` panel becomes visible.

Re-run these after deploying, against the live HTTPS URL.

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
  layout.tsx                  metadata, OG/Twitter, skip link, Nav + Footer
  globals.css                 Tailwind layers + base/component styles
  not-found.tsx               404 in brand voice
  (marketing)/page.tsx        landing page
  (legal)/privacy/page.tsx    privacy policy
  (legal)/support/page.tsx    support
components/
  Nav.tsx (client)            header + mobile menu (aria-expanded / aria-controls)
  Footer.tsx
  Section.tsx                 section shell (kicker label, h2, lead)
  Card.tsx  Pill.tsx
  Accordion.tsx (client)      buttons with aria-expanded, aria-controls, hidden panels
  Reveal.tsx (client)         IntersectionObserver scroll reveal, reduced-motion aware
  KeyHierarchyDiagram.tsx     URK → device / recovery / domain / identity / file keys, Collection Key
  PipelineDiagram.tsx         Pick → Strip EXIF & GPS → Encrypt → Store ciphertext → Decrypt on enrolled device
  PhoneMock.tsx               dark phone frame for the prompt sheet and People card mockups
  PlaceholderText.tsx         highlights [marker] text in legal pages
content/
  site.ts                     meta, nav, hero, promise, pipeline, keyHierarchy, asking, people, sharing, honesty, faq, waitlist, footer
  features.ts                 7 groups, 32 cards, 60–110 words each, status pill per card
  privacy.ts                  15 policy sections (typed)
  support.ts                  support sections and accordions
styles/tokens.css             the palette (single source of truth)
public/                       favicon.svg, og-image.svg, robots.txt, sitemap.xml
scripts/check.mjs             acceptance checker (word counts, tokens, banned strings, built-HTML checks)
```

## Placeholders

`node scripts/check.mjs` finds exactly these 13 markers (13 rows, 18 occurrences in source content). They are the only content markers in the project — the only other places the marker word appears are this table and the regex inside `scripts/check.mjs`.

| # | Marker | Where | Who fills it in |
|---|---|---|---|
| 1 | `[PLACEHOLDER: waitlist signup URL]` | `content/site.ts` (landing "Get the app") | marketing |
| 2 | `[PLACEHOLDER: App Store and Google Play listing URLs]` | `content/site.ts` (landing "Get the app") | marketing (when listings exist) |
| 3 | `[PLACEHOLDER: pricing tiers]` | `content/site.ts` (landing "Get the app") | marketing / product |
| 4 | `[PLACEHOLDER: legal entity name and mailing address]` | `content/site.ts` (footer), `content/privacy.ts` §1 | legal |
| 5 | `[PLACEHOLDER: status page URL]` | `content/site.ts` (footer), `content/support.ts` (Status & roadmap) | support / ops |
| 6 | `[PLACEHOLDER: terms of service URL]` | `content/support.ts` (Legal links) | legal |
| 7 | `[PLACEHOLDER: effective date]` | `content/privacy.ts` (header, §14 change log) | legal |
| 8 | `[PLACEHOLDER: retention periods, to be published before launch]` | `content/privacy.ts` §8 | legal / product |
| 9 | `[PLACEHOLDER: in-app deletion path]` | `content/privacy.ts` §9 | product / support |
| 10 | `[PLACEHOLDER: export format and path]` | `content/privacy.ts` §10, `content/site.ts` (FAQ), `content/support.ts` (Account & data) | product / support |
| 11 | `[PLACEHOLDER: age threshold]` | `content/privacy.ts` §13 | legal |
| 12 | `[PLACEHOLDER: expected support response time]` | `content/support.ts` (Get help) | support |
| 13 | `[PLACEHOLDER: og-image.png 1200×630 export]` | `app/layout.tsx` (comment) | marketing / design |

Related items that are not marker text but must exist before launch: the email aliases `privacy@synaphoto.com`, `support@synaphoto.com`, `security@synaphoto.com` (forwarding via Namecheap Email Forwarding if it still delivers, otherwise Cloudflare Email Routing — see "Go live" §3), and a rasterised `public/og-image.png` exported from `public/og-image.svg` (the site references the SVG today; social platforms prefer PNG).

## Decisions and deviations from the brief

- **Status pills follow §8 literally.** Sharing (wrapped Collection Key), the family/household library and per-household blind dedupe are marked **Planned**, because §8 names neither in the "In the app" nor the "In progress" list (the rule: if in doubt, Planned). The support roadmap repeats the §8 wording rather than §7.3's sample line, which called the browse read model "in progress" while §8 lists it "In the app".
- **`--text-500` is restricted to non-text marks.** `#64748b` on `#0b1220` measures 3.99:1, below WCAG AA for small text. Section labels and the "Planned" pill label therefore use `--text-400` (`#94a3b8`, 7.4:1); `--text-500` is used only for the Planned pill's dot and muted borders. Every other text pair on the site passes AA.
- **Status legend** added under the feature grid (not in the brief) so the three pills are self-explanatory.
- **Value-prop lines are verbatim.** All twelve §2 lines appear on the landing page exactly as worded, including "A personal knowledge graph, encrypted end to end." (hook under the pipeline) and "Duplicates, bursts and quality — measured on your device." (Library health group note).
- **`npm run export` is an alias of `npm run build`**: with `output: 'export'`, the static export is produced during `next build`, in `out/`.
- **`trailingSlash: true`** so the site works on any static host and canonicals are `https://synaphoto.com/privacy/` and `https://synaphoto.com/support/`.
- **OG image is SVG** (`public/og-image.svg`, 1200×630 viewBox) with the PNG raster tracked as placeholder 13.
- **Hero H1** is 28px on mobile and 54px on desktop, per §6.
- **This project supersedes the earlier WordPress kit** at `../synaphoto-wordpress/` (content drafts + the WordPress.com DNS sheet). The zone's DNS is now on Cloudflare (`aida`/`brady.ns.cloudflare.com`), with the Namecheap MX (`eforward1–5`) and SPF records intact; Cloudflare Pages is the host (see "Go live" above). No WordPress.com plan is needed for this path.

