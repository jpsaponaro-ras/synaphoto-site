/**
 * Page-level copy for the SynaPhoto site, in one place so text can be edited
 * without touching JSX. Feature cards live in content/features.ts; the legal
 * pages live in content/privacy.ts and content/support.ts.
 */

export type Status = "In the app" | "In progress" | "Planned";

export const meta = {
  siteName: "SynaPhoto",
  url: "https://synaphoto.com",
  title: "SynaPhoto — private, end-to-end encrypted photo library",
  description:
    "Photos encrypted on your device, a server that can't read them, and a memory library you can ask in words. For iOS and Android.",
  ogAlt:
    "SynaPhoto — your photos, encrypted on your device. A private memory palace. Yours to ask.",
};

export const nav = {
  links: [
    { label: "How it works", href: "/#how-it-works" },
    { label: "Security", href: "/#security" },
    { label: "Privacy", href: "/privacy/" },
    { label: "Support", href: "/support/" },
  ],
  cta: { label: "Get the app", href: "/#get-the-app" },
};

export const hero = {
  kicker: "SYNAPHOTO",
  title: "Your photos, encrypted on your device. Yours to ask.",
  lead: "SynaPhoto is a private photo library for iOS and Android. Photos are sealed before they leave your phone, the server holds only ciphertext, and everything the app knows about your library is encrypted end to end. Then ask it for a memory, in words.",
  primaryCta: { label: "Get the app", href: "#get-the-app" },
  secondaryCta: { label: "Read the security model", href: "#security" },
  statusLine: "Pre-launch. Building in the open.",
};

export const promise = {
  label: "The promise, stated plainly",
  title: "The server stores. The device decides.",
  statement:
    "The server cannot read photos, filenames, tags, dates, faces, places, graph records, prompts or search text.",
  cannotSee: {
    heading: "The server cannot see",
    items: [
      "Photos",
      "Filenames",
      "Tags",
      "Dates",
      "Faces",
      "Places",
      "Graph records",
      "Prompts",
      "Search text",
    ],
  },
  canSee: {
    heading: "The server can see",
    items: [
      "Account and device identifiers",
      "Opaque object and record ids",
      "Ciphertext sizes",
      "Upload and access timestamps",
      "Access patterns",
      "IP-derived region",
      "Quota and billing counters",
    ],
  },
  footnote:
    "It can withhold, replay, drop or delete ciphertext. It cannot silently alter plaintext without detection (AEAD with associated data bound to the object and version), and it cannot forge a device-signed receipt.",
  caveat:
    "Sizes and timing are observable. A compromised device, or a lost recovery key, is not covered by this promise.",
};

export const pipeline = {
  label: "How it works",
  title: "Five steps from your camera roll to a sealed object.",
  hook: "A personal knowledge graph, encrypted end to end.",
  steps: [
    { title: "Pick", detail: "Photos, folders or a whole phone album." },
    { title: "Strip EXIF & GPS", detail: "One tag kept: when the photo was taken." },
    { title: "Encrypt on device", detail: "Re-encode, then one key per object version." },
    { title: "Store ciphertext", detail: "Opaque bytes. No name, no folder, no place." },
    {
      title: "Decrypt only on a device you enrolled",
      detail: "Keys unwrap inside the trusted client.",
    },
  ],
};

export const keyHierarchy = {
  label: "The key hierarchy",
  title: "A key you hold, wrapped for each device and for recovery.",
  caption:
    "Nothing in this diagram is stored on a server in unwrapped form. The server holds envelopes and public keys, never a key that opens a photo, a tag or a search.",
  rootTitle: "User Root Key (URK)",
  rootDetail:
    "256-bit random, generated on the first trusted device. Never leaves a device unwrapped.",
  branches: [
    {
      title: "Device keys",
      detail:
        "Wrapped once per enrolled device, hardware-backed where available (iOS Keychain, Android Keystore).",
    },
    {
      title: "Recovery key + passphrase",
      detail:
        "Shown once, wrapped with an optional passphrase stretched with Argon2id.",
    },
    {
      title: "Domain keys",
      detail:
        "HKDF-SHA256(URK, “syna/v1/<domain>”) gives file-wrap, graph, search-index and share-wrap.",
    },
    {
      title: "Identity keypair (X25519)",
      detail: "The public half is published; the private half is wrapped by the URK.",
    },
    {
      title: "File key, one per object version",
      detail:
        "A 256-bit key per object version, wrapped under file-wrap, with AAD bound to account, object id, version and suite.",
    },
  ],
  collectionTitle: "Collection Key — one per shared album or household library",
  collectionDetail:
    "Wraps the file keys of the objects in that collection, and is wrapped to each member's X25519 public key. A grant is a wrapped key.",
};

export const asking = {
  label: "Asking, not guessing",
  title: "The app asks; it does not decide.",
  body: "Ask for a memory, in words. Instead of a chat box and a black box, SynaPhoto asks a small, budgeted number of well-chosen questions and shows its reasoning. A suggestion is only a suggestion until you accept it.",
  modes: [
    { name: "Recognition", detail: "Is this the same person?" },
    { name: "Confirmation", detail: "Is this what happened?" },
    { name: "Choice", detail: "Which of these is right?" },
    { name: "Conversational", detail: "An open question, in words." },
    { name: "Passive", detail: "Noticing what you do, without asking." },
  ],
  engine:
    "A deterministic acquisition engine picks the mode and the question, so the same library state produces the same prompt. Questions arrive inside daily and weekly budgets, with cooldowns, quiet hours, snooze and a hard pause switch. The app retires a prompt that was skipped rather than asking it again.",
  inbox:
    "Prompts and derived memories arrive in a memories inbox you can clear in seconds, and the questions asked are logged as encrypted graph records you can read and revoke. When there is nothing to ask, the app says so.",
  quote: "An empty inbox is a normal day.",
  mock: {
    kicker: "MEMORIES INBOX",
    question: "Is this the same person?",
    why: "Why this: you named this face in your Camera Roll photos.",
    changes: "What it changes: a name in People, and in search.",
    skip: "Skip — this prompt will not be asked again.",
    actions: ["Yes, same person", "Someone else", "Skip"],
    footer: "A suggestion is only a suggestion.",
  },
};

export const people = {
  label: "People, on your phone",
  title: "People, grouped on your phone.",
  body: [
    "Face grouping is opt-in. It runs over bytes already decrypted in memory, on your phone, and stores no face template at rest: embeddings are recomputed on every scan, and no vector or centroid is sent anywhere.",
    "A scan is bounded — at most 200 photos, 2 reference photos per known person and 8 in total — and clusters are anchored, so ids survive the next scan. Matching runs against the faces you confirmed, not a global model of faces.",
    "Naming, renaming, merging and forgetting are ordinary encrypted graph edits. A name attached to a face is personal data.",
    "Android first: the on-device face module (FaceLocal) ships on Android first. It bundles MediaPipe BlazeFace short-range and a 192-float MobileFaceNet embedder, about 5.5 MB, Apache-2.0, through TensorFlow Lite.",
  ],
  mock: {
    kicker: "PEOPLE · ANDROID FIRST",
    title: "People",
    note: "Off until you turn it on.",
    rows: [
      { name: "Unnamed group", meta: "Suggested — waiting for your answer" },
      { name: "Confirmed by you", meta: "Matched against your named faces only" },
      { name: "No template stored", meta: "Embeddings recomputed on every scan" },
    ],
    footer: "A name attached to a face is personal data.",
  },
};

export const sharing = {
  label: "Sharing without a public link",
  title: "Sharing by wrapped keys, not by trust.",
  body: [
    "A shared album delivers a wrapped Collection Key to each member's account. The server's access list is defense in depth, never the confidentiality boundary. Roles are viewer or co-manager, and revoking a grant rotates keys.",
    "A family library without a shared password. Reads are scoped to the household and writes to the uploader, so one family shares one set of folders and albums, and each person keeps their own account.",
  ],
  quote: "No public links. Ever.",
  points: [
    "No URLs, no invite tokens, no public galleries.",
    "A grant goes to an existing account's email, wrapped to that account's key.",
    "Revoking a grant rotates the keys it depended on.",
    "Confidentiality rests on keys, not on a server-side permission check.",
  ],
};

export const honesty = {
  label: "What this does not claim",
  title: "Honest about what encryption does not hide.",
  body: "The app's own documentation says this out loud, so the website does too.",
  items: [
    {
      title: "Metadata is observable",
      detail:
        "The server can see ciphertext sizes and upload timestamps. Padding is not a v1 claim.",
    },
    {
      title: "A compromised device is not covered",
      detail:
        "Encryption protects data in transit and at rest on the server. It cannot protect a phone that is already compromised.",
    },
    {
      title: "A lost recovery key is not recoverable",
      detail:
        "The server holds no key that opens your library. If every key factor is lost, the photos cannot be decrypted by anyone.",
    },
    {
      title: "The server can withhold or drop",
      detail:
        "It can withhold, replay, drop or delete ciphertext. It cannot silently alter plaintext without detection, and it cannot forge a device-signed receipt.",
    },
  ],
  closing: "Never guess. Never delete for the user.",
};

export const faq = {
  label: "FAQ",
  title: "Questions people ask first.",
  items: [
    {
      q: "Is my photo uploaded in plaintext?",
      a: "No. Import strips EXIF and GPS, re-encodes the image, encrypts it with a per-object key on your device, and uploads ciphertext. The upload never contains plaintext, a filename, a folder label or a location.",
    },
    {
      q: "What if I lose my phone?",
      a: "Revoke it from another enrolled device. The wrapped copy of your User Root Key that the lost phone held can no longer be used, and revoking a device re-wraps what it could read. Enrol a new device from one you still hold, or with your recovery key.",
    },
    {
      q: "What if I lose every key?",
      a: "The server holds no key that opens your library, so it cannot recover the library for you. That is the promise, not a defect. Your recovery key, its optional passphrase and a second enrolled device are the ways back in — keep the recovery key somewhere you trust.",
    },
    {
      q: "Can I share an album with someone who doesn't use SynaPhoto?",
      a: "Not through a public link — there are none, ever. A shared album delivers a wrapped Collection Key to an existing account's email, so the other person needs a SynaPhoto account and an enrolled device to unwrap it.",
    },
    {
      q: "Can I get my photos out?",
      a: "Yes. Your photos are yours to export. In the app, Settings → Export writes a JSON copy of your data.",
    },
    {
      q: "Do you train models on my photos?",
      a: "No. Nothing in your library is used to train models, and photos are never read on the server to learn from them. Face grouping runs on your phone, against the people you confirmed, using models bundled with the app.",
    },
    {
      q: "Do you use my photos for ads?",
      a: "No. There are no ad SDKs, no advertising identifiers, and no third-party trackers on this site or in the app.",
    },
    {
      q: "What platforms?",
      a: "iOS and Android. On-device face grouping ships on Android first, as a local Expo module called FaceLocal.",
    },
    {
      q: "Is there a web app?",
      a: "No. At launch there is no web client. The app runs on iOS and Android; the server holds ciphertext and the directory needed to deliver it.",
    },
    {
      q: "What happens if I delete my account?",
      a: "Deletion is a two-service transaction: erase the opaque records, enqueue the media erase, confirm it, destroy the wrapped keys (crypto-shred), and keep an erasure receipt. Shared albums hand over to the remaining household rather than being destroyed.",
    },
    {
      q: "Does the app ask me a lot of questions?",
      a: "No. Questions are budgeted daily and weekly, with quiet hours, snooze and a hard pause switch, and a prompt can be retired after a single skip. An empty inbox is a normal day.",
    },
  ],
};

export const waitlist = {
  label: "Get the app",
  title: "Pre-launch. Building in the open.",
  body: "There is no App Store or Play listing yet, and this page will not pretend there is. Join the waitlist and we will write when the beta opens.",
  signup: {
    label: "Waitlist signup",
    href: "https://synaphoto.launchlist.page/",
    cta: "Join the waitlist",
    note: "Opens our waitlist page, hosted by LaunchList, in a new tab. This site loads no third-party scripts.",
  },
  facts: [
    {
      label: "Store listings",
      value: "Coming soon — App Store and Google Play listings are not live yet.",
    },
    {
      label: "Pricing",
      value: "Free up to 20 GB of storage. Beyond 20 GB: $10 per added GB.",
    },
  ],
  apps: "iOS and Android · bundle id com.synaphoto.mobile · deep links synaphoto://",
};

export const footer = {
  descriptor: "Private, end-to-end encrypted photo library for iOS and Android.",
  links: [
    { label: "Privacy", href: "/privacy/" },
    { label: "Terms", href: "/terms/" },
    { label: "Support", href: "/support/" },
    { label: "Security", href: "/#security" },
  ],
  legal: "© 2026 SynaPhoto LLC · 2208 New Hope Drive, Chapel Hill, NC 27514",
  trademark: "SynaPhoto™ is a trademark of SynaPhoto LLC.",
  privacyLine: "No trackers, no cookies, no analytics that see your photos.",
};

