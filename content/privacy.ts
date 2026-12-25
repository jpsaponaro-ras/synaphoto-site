export interface PolicyTable {
  headers: string[];
  rows: string[][];
}

export interface PolicySection {
  id: string;
  number: number;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: PolicyTable;
}

export const privacyPage = {
  title: "Privacy policy",
  metaTitle: "Privacy policy",
  banner: "Draft for engineering review. Have counsel review before launch.",
  effectiveLabel: "Effective date",
  effective: "December 25, 2026",
  intro:
    "This policy describes what SynaPhoto stores, what it cannot read, and what it never does. It is written in the same plain voice as the app.",
};

export const privacySections: PolicySection[] = [
  {
    id: "who-we-are",
    number: 1,
    title: "Who we are",
    paragraphs: [
      "SynaPhoto is operated by SynaPhoto LLC, 2208 New Hope Drive, Chapel Hill, NC 27514.",
      "For privacy questions, write to privacy@synaphoto.com.",
    ],
  },
  {
    id: "what-is-stored",
    number: 2,
    title: "What SynaPhoto stores about you",
    paragraphs: [
      "The server stores the minimum it needs to deliver ciphertext to your devices and run your account:",
    ],
    bullets: [
      "Account email and account identifiers",
      "Device identifiers, device labels and public keys",
      "Opaque object and record ids",
      "Ciphertext",
      "Ciphertext sizes",
      "Upload and access timestamps",
      "Access patterns",
      "IP-derived region",
      "Quota and billing counters",
    ],
  },
  {
    id: "what-cannot-be-read",
    number: 3,
    title: "What SynaPhoto cannot read",
    paragraphs: [
      "The server cannot read photos, filenames, tags, dates, faces, places, graph records, prompts or search text.",
      "Your User Root Key is generated on your first trusted device and never leaves a device unwrapped. It is wrapped once per enrolled device, through iOS Keychain or Android Keystore, and once more by a recovery key plus an optional passphrase stretched with Argon2id. Domain keys are derived from it with HKDF-SHA256 under versioned syna/v1 info strings: file-wrap, graph, search-index and share-wrap. Each object version has its own 256-bit File Key, wrapped under file-wrap, with associated data bound to the account, object id, version and suite. A Collection Key wraps the File Keys of a shared album and is wrapped to each member's X25519 public key.",
      "The server can see account and device identifiers, opaque ids, ciphertext sizes, upload and access timestamps, access patterns, IP-derived region, and quota and billing counters. It can withhold, replay, drop or delete ciphertext. It cannot silently alter plaintext without detection (AEAD bound to the object and version), and it cannot forge a device-signed receipt.",
      "Sizes and timing are observable. A compromised device, or a lost recovery key, is not covered by this promise.",
    ],
  },
  {
    id: "what-we-never-do",
    number: 4,
    title: "What we never do",
    bullets: [
      "We do not sell personal information.",
      "We do not use advertising identifiers.",
      "There are no third-party trackers on this website or in the app, and no cookies on this website.",
      "We do not train models on your photos, and photos are never read on the server to learn from them.",
      "Plaintext filenames, folder labels, GPS and EXIF never leave your device.",
      "There are no public links, no invite tokens and no public galleries.",
    ],
    paragraphs: [
      "Tagging, face grouping, duplicate detection, quality scoring, OCR and search run inside the trusted client, not on the server.",
    ],
  },
  {
    id: "leaving-the-device",
    number: 5,
    title: "When anything leaves your device",
    paragraphs: [
      "Local models are the default and first-class. If external model calls ever exist, they originate from the trusted client, only after an explicit per-call consent screen that renders the payload, names the provider, the purpose and the retention, and mints an expiring consent token on the device.",
      "Results from an external call are tagged provenance=external and are purgeable.",
      "An absent capability fails closed and says so; it never falls back to a cloud call.",
    ],
  },
  {
    id: "faces",
    number: 6,
    title: "Faces",
    paragraphs: [
      "Face grouping is opt-in only and can be turned off at any time.",
      "No face template is stored at rest. Embeddings are recomputed per scan, and no vector or centroid is sent anywhere.",
      "Face names, boxes and exclusions exist only as encrypted graph records.",
      "A name attached to a face is personal data. Naming, renaming, merging and forgetting are ordinary encrypted graph edits.",
    ],
  },
  {
    id: "sharing",
    number: 7,
    title: "Sharing",
    paragraphs: [
      "A grant is a wrapped Collection Key delivered to an existing account's email. There are no public links.",
      "Roles are viewer and co-manager. Revoking a grant rotates the keys it depended on. The server's access list is defense in depth, never the confidentiality boundary.",
    ],
  },
  {
    id: "retention",
    number: 8,
    title: "Retention",
    paragraphs: [
      "Some things are not retained at all: OCR text is never part of an upload payload, search text is never uploaded, and prompts and answers exist only as encrypted graph records in your vault.",
      "Everything else is kept for the shortest period that does the job it needs to do:",
    ],
    bullets: [
      "Account record and ciphertext: kept while your account is active.",
      "After you delete your account: opaque records are erased immediately, encrypted media is purged within 30 days, and the wrapped keys are destroyed at deletion (crypto-shred). Encrypted backups, where any exist, expire within 90 days.",
      "Support emails: kept for 24 months.",
      "Access and upload timestamps, and IP-derived region: kept for 30 days.",
      "Erasure receipts: kept for 12 months, because they are the proof a deletion happened.",
      "Waitlist email address: kept until the beta opens or you ask us to remove it.",
    ],
  },
  {
    id: "deletion",
    number: 9,
    title: "Deletion",
    paragraphs: [
      "Deletion is a two-service transaction: erase the opaque records, enqueue the media erase, confirm it, then destroy the wrapped keys (crypto-shred), and keep an erasure receipt.",
      "Device-side copies follow the device. Deleting the app removes the local slots and the wrapped key copies held on that device.",
      "To delete your account, open Settings → Account → Delete account in the app.",
    ],
  },
  {
    id: "export",
    number: 10,
    title: "Export and portability",
    paragraphs: [
      "Your photos are yours to export. In the app, Settings → Export writes a JSON copy of your data.",
    ],
  },
  {
    id: "where-data-lives",
    number: 11,
    title: "Where data lives",
    paragraphs: [
      "At launch, SynaPhoto is offered in the United States only. Data lives in AWS us-east-2 (Ohio). There is no EU offering yet.",
    ],
  },
  {
    id: "security",
    number: 12,
    title: "Security",
    paragraphs: [
      "The security model is stated on the landing page in full, including what it does not claim.",
      "Report a security issue to security@synaphoto.com. There is no bug bounty at this time.",
    ],
  },
  {
    id: "children",
    number: 13,
    title: "Children",
    paragraphs: [
      "SynaPhoto is not directed at children under 13, and we do not knowingly collect personal information from anyone under 13. If you believe a child under 13 has created an account, write to privacy@synaphoto.com and we will delete the account and its data.",
    ],
  },
  {
    id: "changes",
    number: 14,
    title: "Changes",
    paragraphs: ["When this policy changes, the date below changes with it."],
    table: {
      headers: ["Effective date", "Change"],
      rows: [["December 25, 2026", "Initial version."]],
    },
  },
  {
    id: "contact",
    number: 15,
    title: "Contact",
    paragraphs: ["Email privacy@synaphoto.com."],
  },
];
