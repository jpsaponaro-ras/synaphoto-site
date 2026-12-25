# Legal review packet — `/privacy/` and `/terms/`

Prepared by engineering on December 25, 2026, for counsel's review. **This packet is not legal advice and records no legal advice.** It contains the source text of the two legal pages, the claims elsewhere on the site that those pages depend on, the facts those claims were measured against, and the questions engineering would like counsel to answer.

## Scope and status

Only two pages are in scope:

| Page | Source file | Live URL | Length |
|---|---|---|---|
| Privacy policy | `content/privacy.ts` (`privacyPage`, `privacySections`) | https://synaphoto.com/privacy/ | 15 numbered sections |
| Terms of service | `content/terms.ts` (`termsPage`, `termsSections`) | https://synaphoto.com/terms/ | 13 numbered sections |

The marketing copy on `/` and `/support/` is out of scope, except where quoted under "Claims elsewhere on the site".

- Both pages render a review banner: `Draft for engineering review. Have counsel review before launch.` It is set in `banner:` in `content/privacy.ts` (line 18) and `content/terms.ts` (line 6) and drawn by `components/PolicyArticle.tsx` (lines 92–94).
- Both pages show `Effective date: December 25, 2026` and a one-row change log (`Initial version.`).
- Repo state: branch `main`, commit `05a735f`. Live site: Cloudflare Pages deployment `https://754a0ef2.synaphoto.pages.dev` (production), served at `https://synaphoto.com`.

## How the text is stored and changed

- Page text is TypeScript data, not markup. Every paragraph, bullet and table cell is a plain string in `content/privacy.ts` / `content/terms.ts`; `PolicyArticle.tsx` only wraps them in headings, lists and tables. Nothing is added to the wording.
- A wording change is an edit to a string in the content file. A post-review change also adds a row to the change-log table at the end of the page (privacy §14, terms §11) and bumps `effective:` in the page header.
- Removing the review banner means deleting the `banner:` line from both content files **and** the two required strings in `scripts/check.mjs` (line 159 for `privacy/index.html`, line 167 for `terms/index.html`), then `node scripts/check.mjs` must pass again.
- Nothing on these pages comes from a CMS, a template, or a translation file. The text quoted below is the whole of both pages.

## `/privacy/` — verbatim page text

Title: **Privacy policy** · Banner: *Draft for engineering review. Have counsel review before launch.* · Effective date: December 25, 2026

Intro: "This policy describes what SynaPhoto stores, what it cannot read, and what it never does. It is written in the same plain voice as the app."

### 1. Who we are

SynaPhoto is operated by SynaPhoto LLC, 2208 New Hope Drive, Chapel Hill, NC 27514.

For privacy questions, write to privacy@synaphoto.com.

### 2. What SynaPhoto stores about you

The server stores the minimum it needs to deliver ciphertext to your devices and run your account:

- Account email and account identifiers
- Device identifiers, device labels and public keys
- Opaque object and record ids
- Ciphertext
- Ciphertext sizes
- Upload and access timestamps
- Access patterns
- IP-derived region
- Quota and billing counters

### 3. What SynaPhoto cannot read

The server cannot read photos, filenames, tags, dates, faces, places, graph records, prompts or search text.

Your User Root Key is generated on your first trusted device and never leaves a device unwrapped. It is wrapped once per enrolled device, through iOS Keychain or Android Keystore, and once more by a recovery key plus an optional passphrase stretched with Argon2id. Domain keys are derived from it with HKDF-SHA256 under versioned syna/v1 info strings: file-wrap, graph, search-index and share-wrap. Each object version has its own 256-bit File Key, wrapped under file-wrap, with associated data bound to the account, object id, version and suite. A Collection Key wraps the File Keys of a shared album and is wrapped to each member's X25519 public key.

The server can see account and device identifiers, opaque ids, ciphertext sizes, upload and access timestamps, access patterns, IP-derived region, and quota and billing counters. It can withhold, replay, drop or delete ciphertext. It cannot silently alter plaintext without detection (AEAD bound to the object and version), and it cannot forge a device-signed receipt.

Sizes and timing are observable. A compromised device, or a lost recovery key, is not covered by this promise.

### 4. What we never do

- We do not sell personal information.
- We do not use advertising identifiers.
- There are no third-party trackers on this website or in the app, and no cookies on this website.
- We do not train models on your photos, and photos are never read on the server to learn from them.
- Plaintext filenames, folder labels, GPS and EXIF never leave your device.
- There are no public links, no invite tokens and no public galleries.

Tagging, face grouping, duplicate detection, quality scoring, OCR and search run inside the trusted client, not on the server.

### 5. When anything leaves your device

Local models are the default and first-class. If external model calls ever exist, they originate from the trusted client, only after an explicit per-call consent screen that renders the payload, names the provider, the purpose and the retention, and mints an expiring consent token on the device.

Results from an external call are tagged provenance=external and are purgeable.

An absent capability fails closed and says so; it never falls back to a cloud call.

### 6. Faces

Face grouping is opt-in only and can be turned off at any time.

No face template is stored at rest. Embeddings are recomputed per scan, and no vector or centroid is sent anywhere.

Face names, boxes and exclusions exist only as encrypted graph records.

A name attached to a face is personal data. Naming, renaming, merging and forgetting are ordinary encrypted graph edits.

### 7. Sharing

A grant is a wrapped Collection Key delivered to an existing account's email. There are no public links.

Roles are viewer and co-manager. Revoking a grant rotates the keys it depended on. The server's access list is defense in depth, never the confidentiality boundary.

### 8. Retention

Some things are not retained at all: OCR text is never part of an upload payload, search text is never uploaded, and prompts and answers exist only as encrypted graph records in your vault.

Everything else is kept for the shortest period that does the job it needs to do:

- Account record and ciphertext: kept while your account is active.
- After you delete your account: opaque records are erased immediately, encrypted media is purged within 30 days, and the wrapped keys are destroyed at deletion (crypto-shred). Encrypted backups, where any exist, expire within 90 days.
- Support emails: kept for 24 months.
- Access and upload timestamps, and IP-derived region: kept for 30 days.
- Erasure receipts: kept for 12 months, because they are the proof a deletion happened.
- Waitlist email address: kept until the beta opens or you ask us to remove it.

### 9. Deletion

Deletion is a two-service transaction: erase the opaque records, enqueue the media erase, confirm it, then destroy the wrapped keys (crypto-shred), and keep an erasure receipt.

Device-side copies follow the device. Deleting the app removes the local slots and the wrapped key copies held on that device.

To delete your account, open Settings → Account → Delete account in the app.

### 10. Export and portability

Your photos are yours to export. In the app, Settings → Export writes a JSON copy of your data.

### 11. Where data lives

At launch, SynaPhoto is offered in the United States only. Data lives in AWS us-east-2 (Ohio). There is no EU offering yet.

### 12. Security

The security model is stated on the landing page in full, including what it does not claim.

Report a security issue to security@synaphoto.com. There is no bug bounty at this time.

### 13. Children

SynaPhoto is not directed at children under 13, and we do not knowingly collect personal information from anyone under 13. If you believe a child under 13 has created an account, write to privacy@synaphoto.com and we will delete the account and its data.

### 14. Changes

When this policy changes, the date below changes with it.

| Effective date | Change |
|---|---|
| December 25, 2026 | Initial version. |

### 15. Contact

Email privacy@synaphoto.com.

## `/terms/` — verbatim page text

Title: **Terms of service** · Banner: *Draft for engineering review. Have counsel review before launch.* · Effective date: December 25, 2026

Intro: "These terms cover the SynaPhoto app and this website, including the pre-launch waitlist. They are written in the same plain voice as the app."

### 1. Who we are and what this is

SynaPhoto is operated by SynaPhoto LLC, 2208 New Hope Drive, Chapel Hill, NC 27514.

By joining the waitlist or using the app, you agree to these terms. If you do not agree, do not use the waitlist or the app. The privacy policy explains what SynaPhoto stores and what it cannot read.

### 2. Pre-launch status

SynaPhoto is not yet listed in the App Store or on Google Play. Features described on this site are a statement of direction, not a promise of a delivery date, and may change before launch.

### 3. The waitlist

When you join the waitlist, we store the email address you give us for one purpose: to tell you when the beta opens. We do not sell it, and we do not send marketing for anything else.

You can ask us to remove your address at any time by writing to privacy@synaphoto.com.

### 4. Your account and your keys

A few things you are responsible for:

- You must be at least 13 years old to create an account.
- Keep your recovery key and your enrolled devices safe. The server holds no key that opens your library, so a lost recovery key cannot be recovered by us or by anyone else.
- You are responsible for activity that happens through your enrolled devices.
- You can delete your account at any time in the app: Settings → Account → Delete account.

### 5. Acceptable use

You agree not to:

- Use SynaPhoto for anything unlawful, or upload content you do not have the right to store.
- Attempt to disrupt the service, probe it for vulnerabilities outside the reporting process in the privacy policy, or access another person's account.
- Use the waitlist or the app to send spam or abuse.

### 6. Your content

Your photos and the records about them stay yours. SynaPhoto stores them as ciphertext and cannot read them. Nothing in these terms gives us a licence to use your content for any purpose.

There are no public links. Sharing works by delivering a wrapped key to an existing account and ends when the grant is revoked.

### 7. Pricing

Storage is free up to 20 GB. Storage beyond 20 GB is $10 per added GB.

If pricing changes, the change applies from a date stated in advance, and the date on this page changes with it.

### 8. Suspension and deletion

You can delete your account in the app at any time: Settings → Account → Delete account. Deletion works as described in the privacy policy.

We may suspend an account that is used to attack the service or to harm another person. Where we do, we will tell you why.

### 9. Disclaimers

The app and this website are provided as they are. Encryption protects data in transit and at rest on the server; it does not protect a compromised device, and a lost recovery key cannot be recovered. The landing page states what encryption does and does not hide.

### 10. Limitation of liability

To the extent the law allows, SynaPhoto LLC is not liable for indirect or consequential loss, or for loss of data that the encryption and the key model described on this site are designed to prevent.

### 11. Changes to these terms

When these terms change, the effective date below changes with it.

| Effective date | Change |
|---|---|
| December 25, 2026 | Initial version. |

### 12. Governing law

These terms are governed by the laws of the State of North Carolina, without regard to its conflict-of-law rules.

### 13. Contact

Questions about these terms: support@synaphoto.com. Privacy questions: privacy@synaphoto.com.

## Claims elsewhere on the site that the policies rely on

The policies incorporate or depend on copy outside the two files. Quoted verbatim, with sources:

| Where | Text |
|---|---|
| Footer, every page (`content/site.ts` `footer.privacyLine`, line 306; rendered by `components/Footer.tsx`) | "No trackers, no cookies, no analytics that see your photos." |
| Footer, every page (`footer.legal`, line 305) | "© 2026 SynaPhoto LLC · 2208 New Hope Drive, Chapel Hill, NC 27514" |
| `/` waitlist block (`content/site.ts` `waitlist`, lines 274–294) | "There is no App Store or Play listing yet, and this page will not pretend there is. Join the waitlist and we will write when the beta opens." Button: "Join the waitlist" → `https://synaphoto.launchlist.page/`. Note under the button: "Opens our waitlist page, hosted by LaunchList, in a new tab. This site loads no third-party scripts." |
| `/` security section, anchor `#security` (`content/site.ts` `honesty`, lines 194–221; headline "Honest about what encryption does not hide.") | "The server can see ciphertext sizes and upload timestamps. Padding is not a v1 claim." · "Encryption protects data in transit and at rest on the server. It cannot protect a phone that is already compromised." · "The server holds no key that opens your library. If every key factor is lost, the photos cannot be decrypted by anyone." · "It can withhold, replay, drop or delete ciphertext. It cannot silently alter plaintext without detection, and it cannot forge a device-signed receipt." |
| `/` core promise (quoted in privacy §3 and §12) | "The server cannot read photos, filenames, tags, dates, faces, places, graph records, prompts or search text." · "Sizes and timing are observable. A compromised device, or a lost recovery key, is not covered by this promise." |
| `/support/` (`content/support.ts` `reportProblem.warning`) | "Never send us your photos or your recovery key. Support does not need them, and should never receive them." |
| `/support/` (`content/support.ts` `getHelp`, `reportSecurity`) | "Write to support@synaphoto.com. Expected response: 2 business days." · "There is no bug bounty at this time, and none is claimed here." |
| `/support/` (`content/support.ts` `accountData`) | "Deletion is a two-service transaction: the opaque records are erased, the media erase is enqueued and confirmed, the wrapped keys are destroyed (crypto-shred), and an erasure receipt is kept." · "In the app, Settings → Export writes a JSON copy of your data." |

## Facts the privacy wording was measured against (December 25, 2026)

These are measurements engineering took against the live site and the deployment configuration. They are what §4, §8, §11 and the footer line stand on.

| Fact | How it was checked | Result |
|---|---|---|
| No third-party scripts on the site | served HTML scan (all four pages) + mobile Lighthouse network log for `/` and `/privacy/` | 0 third-party script/style tags; 0 third-party requests (`/` 10 requests, `/privacy/` 12 requests, all first-party) |
| No cookies, no storage | browser session on `/` with a real Chrome user agent | 0 cookies, empty `localStorage` and `sessionStorage`, no iframes |
| Cloudflare Web Analytics (RUM) | served HTML with a real Chrome UA, before and after | It was injected at the zone edge as `beacon.min.js` (cookieless) despite being absent from the build; **disabled in the Cloudflare dashboard on 2026-12-25**. After: no `cloudflareinsights` in `/`, `/privacy/`, `/terms/`, `/support/` and 0 third-party requests. Re-enabling it would make privacy §4 and the footer line untrue. |
| Probe caveat | same URLs with a `HeadlessChrome` UA | Cloudflare skips the beacon for headless clients, so a headless-only check misses the injection. Audits must use a real browser UA. |
| Waitlist | live `/` HTML | Plain `<a href="https://synaphoto.launchlist.page/">` (new tab, `rel="noopener"`). The removed embed used to load a LaunchList script; it no longer does. The email address is typed and stored **on LaunchList's hosted page**, not on synaphoto.com. |
| Email to the addresses named in the policies | Cloudflare zone settings + a test message | Cloudflare Email Routing forwards support@, privacy@, security@ and hello@ to one Gmail mailbox. Mail to those addresses therefore passes through Cloudflare and rests in Google's mail service. |
| Hosting | Cloudflare Pages (project `synaphoto`), zone on Cloudflare nameservers, apex and www proxied | TLS terminates at Cloudflare's edge, which necessarily processes request IP and User-Agent for every visit, cookies or not. |
| App backend | policy text, not testable from this site | Per §11 the app's data lives in AWS `us-east-2` (Ohio). The app is pre-launch: not in the App Store or Google Play, so the account deletion (§9) and export (§10) instructions describe screens no end user can open yet. |
| App-side claims | engineering assertion, not testable from this site | Client-side encryption, no server-side reading, on-device face grouping (Android first), no third-party trackers in the app. Verified in engineering, not by this website audit. |

## Open questions for counsel

Each item names the section it touches. Where engineering has a constraint or a view, it is noted.

### A. Processors, sub-processors, and "where data lives"

**Q1 — The waitlist email is stored by a third party, and §2 does not mention it.** Privacy §8 lists "Waitlist email address: kept until the beta opens or you ask us to remove it", and terms §3 says "we store the email address you give us". In fact the address is captured and stored on LaunchList's hosted page (`synaphoto.launchlist.page`), and mail sent to support@, privacy@ and security@ is forwarded by Cloudflare Email Routing into a Gmail mailbox. Privacy §2 ("What SynaPhoto stores about you") lists app data only and omits the waitlist address. Should §2 include it, and should the policy name LaunchList, Cloudflare and Google as processors?

**Q2 — §11 "Where data lives" says AWS us-east-2 only.** That matches the app backend, but not the waitlist (LaunchList), inbound email (Cloudflare routing, then Gmail) or the website itself (Cloudflare's global edge). Does §11 need a sentence covering the website, the waitlist and email, or a separate processors list?

**Q3 — Written processor agreements.** Engineering can pull the Cloudflare, LaunchList, Google and AWS account terms. Which contracts or disclosures does counsel need before launch (service-provider terms, data-processing addenda, sub-processor notice)?

**Q4 — Edge logs.** Even with no analytics and no cookies, Cloudflare terminates TLS and sees IP and User-Agent for every request. Is that compatible with §2 (which lists "IP-derived region" and §8's 30-day retention for it) and with the footer's "No trackers, no cookies..." line, or should the policy note hosting-provider logging?

### B. Waitlist and how the terms are accepted

**Q5 — Assent happens on someone else's page.** Terms §1: "By joining the waitlist or using the app, you agree to these terms." The form is on LaunchList's hosted page, so a person can join without ever seeing /terms/. Engineering can add a terms link or notice there if the page is configurable; counsel should say what notice or checkbox is required for the assent sentence to hold.

**Q6 — Age for the waitlist.** Terms §4 requires 13+ "to create an account"; the waitlist (terms §3) has no age statement. Should §3 state 13+ for the waitlist as well?

**Q7 — Removal mechanics.** "You can ask us to remove your address at any time by writing to privacy@synaphoto.com." Is email-only removal acceptable, or should the hosted page carry an unsubscribe link? Should the policy state a turnaround time?

### C. Retention and deletion

**Q8 — Who enforces the §8 periods, and where do those records live?** Support emails (24 months) land in a Gmail mailbox; erasure receipts (12 months) and access/upload timestamps and IP-derived region (30 days) are backend records. Engineering will confirm what actually implements each period; counsel to confirm the periods themselves and whether "Encrypted backups, where any exist, expire within 90 days" reads as a commitment or as a loophole.

**Q9 — The pre-launch deletion path.** §9 and terms §4/§8 point to Settings → Account → Delete account in the app; the app is not published yet, and §9 gives no deletion path for the waitlist address other than emailing privacy@. Should §9 name the waitlist path until the app ships?

**Q10 — What is in an erasure receipt?** §8 keeps receipts 12 months as "the proof a deletion happened". Should the policy say what a receipt contains, so the receipt does not itself become retained personal data?

### D. Privacy-rights regimes

**Q11 — No "your rights" section.** The site is reachable worldwide, but §11 says "United States only ... no EU offering yet". Is the current wording enough, or is a rights section (access, correction, deletion, portability, objection) needed pre-launch and/or at launch?

**Q12 — California.** §4 says "We do not sell personal information", and nothing is sold or shared for advertising. Does counsel want a California notice-at-collection and rights section (categories collected — §2 is close to that — plus know/delete/correct/non-discrimination), given the waitlist captures email on a third-party form?

**Q13 — "IP-derived region".** Is this "approximate geolocation" that needs a more specific label in §2/§8?

### E. Face data and biometrics

**Q14 — On-device face grouping and biometric statutes.** §6 says grouping is opt-in, no template is stored at rest, embeddings are recomputed per scan, and no vector or centroid is sent anywhere. Under Illinois BIPA, Texas CUBI and any similar statute counsel identifies, does purely on-device processing with no transmission require a written release or consent screen, and should the app's People opt-in say so?

**Q15 — Turning it off.** Should §6 say what happens to encrypted face names, boxes and exclusions when face grouping is turned off — kept as library records, or offered for deletion?

### F. External model calls

**Q16 — §5 is a conditional future promise.** "If external model calls ever exist, they originate from the trusted client, only after an explicit per-call consent screen that renders the payload, names the provider, the purpose and the retention, and mints an expiring consent token on the device." Does counsel prefer this as written, or a plain commitment to give notice and obtain consent before any such feature ships?

**Q17 — Technical vocabulary in the policy.** §3 (HKDF-SHA256, Argon2id, X25519, AEAD, syna/v1) and §5 ("provenance=external") read like engineering notes. Is that a strength (specific, verifiable) or a liability (warranty exposure)? Should the detailed cryptography move to the landing page or a whitepaper, leaving the policy a short summary plus the §3 limits?

### G. Security reporting and the no-bounty line

**Q18 — Reporting route vs the acceptable-use ban.** Terms §5 forbids probing "outside the reporting process in the privacy policy", and that process is two sentences in §12: "Report a security issue to security@synaphoto.com. There is no bug bounty at this time." Should there be a vulnerability-disclosure policy or safe-harbor statement so good-faith research is not caught by the acceptable-use clause?

**Q19 — "The security model is stated on the landing page in full".** §12 and terms §9 point at marketing copy as the statement of the security model, so the policies follow that copy when it changes. Keep the reference, or restate the limits inside the policies?

### H. Terms: pricing, liability, boilerplate

**Q20 — Pricing unit.** Terms §7: "Storage beyond 20 GB is $10 per added GB." Per month? One-time? Before billing starts this needs a billing period, taxes, renewal, cancellation and refunds, and a view on whether auto-renewal disclosure and consent are required for the model chosen.

**Q21 — Disclaimers.** Terms §9 says "provided as they are" but has no express disclaimer of implied warranties (merchantability, fitness for a particular purpose, non-infringement). Add?

**Q22 — Limitation of liability.** Terms §10 excludes indirect and consequential loss and carves out "loss of data that the encryption and the key model described on this site are designed to prevent", with no cap and no unenforceability carve-outs. Preferred drafting?

**Q23 — Missing boilerplate.** The terms have no severability, entire agreement, assignment, no-waiver, force majeure, indemnity or survival clause, and no forum or venue for §12 (North Carolina law is chosen, but no court). Which are wanted pre-launch, for a site with no accounts yet?

**Q24 — IP notices.** No DMCA designated agent or notice address, no copyright or trademark notice, no third-party content policy. Add before launch?

**Q25 — Suspension.** Terms §8: "We may suspend an account that is used to attack the service or to harm another person. Where we do, we will tell you why." Acceptable as written?

### I. Notices, change control, identity

**Q26 — No notice of changes.** Privacy §14 and terms §11: "When this policy changes, the date below changes with it." Post-launch, should material changes be notified to account holders (email or in-app)? What about waitlist members?

**Q27 — Entity and address.** "SynaPhoto LLC, 2208 New Hope Drive, Chapel Hill, NC 27514" appears in privacy §1, terms §1 and the footer of every page. Counsel to confirm the legal name and address are right for notices.

**Q28 — Privacy-request intake.** privacy@ and security@ forward through Cloudflare Email Routing into a personal Gmail mailbox. Is that acceptable intake for privacy requests pre-launch, and should the policy state a response time (the support page promises 2 business days for support@; the policies promise none)?

## What engineering needs back from counsel

1. Answers or decisions on Q1–Q28, with wording where wording matters. Marking up this file or returning edited strings both work.
2. A go/no-go on removing the review banner ("Draft for engineering review. Have counsel review before launch.") from both pages. Engineering removes it from `content/privacy.ts`, `content/terms.ts` and the two required strings in `scripts/check.mjs` (lines 159 and 167), then rebuilds and redeploys.
3. Whether privacy §4 ("There are no third-party trackers on this website or in the app, and no cookies on this website.") and the footer line stay as written. Both are true as measured on 2026-12-25 and depend on the Cloudflare Web Analytics beacon staying off; if the beacon is ever switched back on, the sentence changes or the beacon comes off.
4. A split between "fix before launch" and "not for launch".
5. The change-log row and effective date to use for any change — today both pages read "December 25, 2026 | Initial version."

## How a change gets applied (engineering runbook)

1. Edit the string in `content/privacy.ts` or `content/terms.ts` (page text is data, not markup).
2. Add a row to the change log: privacy §14 or terms §11, and update `effective:` in the page header (`privacyPage`, `termsPage`).
3. If the banner is coming off, also delete the `banner:` line in both page objects and the two "Draft for engineering review…" entries in `scripts/check.mjs`.
4. `npm run build`, then `node scripts/check.mjs` — must report 0 placeholders, 0 banned-string hits, 0 third-party script/style tags, and every required string present.
5. `npx wrangler pages deploy out --project-name synaphoto --branch main --commit-dirty=true` (clear a stale `CLOUDFLARE_API_TOKEN` first), then confirm `/privacy/` and `/terms/` on the live apex.

## Notes on this file

- `LEGAL-REVIEW.md` is not deployed: the build exports `out/` from `app/`, `content/` and `public/`, and this file sits at the repo root.
- `scripts/check.mjs` scans every `.md` file in the repo for banned phrases and placeholder markers, so keep such markup out of this file.
- Line references are to commit `05a735f`.