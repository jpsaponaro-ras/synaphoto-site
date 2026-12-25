import type { Status } from "./site";

export interface FeatureCard {
  label: string;
  body: string;
  status: Status;
}

export interface FeatureGroup {
  id: string;
  title: string;
  note?: string;
  cards: FeatureCard[];
}

export const featureSection = {
  label: "What you can do",
  title: "A library you can ask, with the receipts.",
  lead: "Every card carries a status, because the product is pre-launch. In the app means the capability ships in the app today. In progress means it is being built. Planned means it is designed and not yet shipped.",
  legend: [
    { status: "In the app" as Status, meaning: "Ships in the app today" },
    { status: "In progress" as Status, meaning: "Being built now" },
    { status: "Planned" as Status, meaning: "Designed, not yet shipped" },
  ],
};

export const featureGroups: FeatureGroup[] = [
  {
    id: "privacy-keys",
    title: "Privacy & keys",
    cards: [
      {
        label: "Sealed on your device",
        body: "Import starts on your phone. SynaPhoto strips EXIF and GPS, re-encodes the image, encrypts it with its own per-object key, and only then uploads. Re-encoding drops embedded thumbnails and maker notes that carry their own metadata. The upload carries ciphertext and nothing else: no filename, no folder label, no location. Nothing readable is uploaded, and nothing readable is stored. Your photos are sealed before they leave the device.",
        status: "In the app",
      },
      {
        label: "A server that stores, not reads",
        body: "The server holds ciphertext and the directory needed to deliver it. It holds no key that opens a photo, a tag, a date, a face or a search query. Encrypted graph records travel the same way: opaque objects, versioned envelopes, public device keys and wrapped-key grants. Nothing in that list can be read by the operator. The server stores. The device decides.",
        status: "In the app",
      },
      {
        label: "One key per object version",
        body: "Every photo version gets its own 256-bit File Key, wrapped under a domain key derived from your User Root Key. Keys are 256 bits of CSPRNG output generated on the device. Associated data binds each ciphertext to its account, object id and version, so a swapped or replayed object fails authentication instead of decrypting to something else. Revoking a device rewraps what that device could read.",
        status: "In the app",
      },
      {
        label: "You hold the recovery",
        body: "The User Root Key is generated on your first trusted device and never leaves a device unwrapped. One copy is wrapped by each enrolled device, through iOS Keychain or Android Keystore. A recovery key is shown once, wrapped with an optional passphrase stretched with Argon2id. Keep the recovery key and passphrase somewhere you trust. No server-side copy exists to fall back on.",
        status: "In the app",
      },
      {
        label: "Devices you can see and revoke",
        body: "Enrolment is part of onboarding: each device gets its own key and a label you recognize. The device list is revocable. Revoke a phone you no longer hold and the wrapped copies it carried can no longer be used. There is no shared household password, and nothing the server holds can unlock a library without a key you have. Devices are enrolable and revocable from any device you still hold.",
        status: "In the app",
      },
      {
        label: "Sharing by wrapped key",
        body: "A shared album delivers a wrapped Collection Key to each member, sealed to their account's X25519 public key. The server's access list is defense in depth, never the confidentiality boundary. Roles are viewer or co-manager, and revoking a grant rotates the keys it depended on. There are no public links, no invite tokens and no public galleries. No public links. Ever.",
        status: "Planned",
      },
      {
        label: "Dedupe that ends at your household",
        body: "Duplicate detection is per household, using a blind tag computed on the client: HMAC over a key derived from your root key and the hash of the plaintext. Identical bytes in another household produce a different tag, so the server cannot link two accounts that happen to hold the same photo. Nothing about the file's name, date or device travels with the tag.",
        status: "Planned",
      },
    ],
  },
  {
    id: "import",
    title: "Import",
    cards: [
      {
        label: "Pick photos, folders or a whole album",
        body: "Choose loose photos, a folder tree, or one phone album — Camera Roll, Screenshots, whatever your system manages. Folders are mirrored as source folders, so the library keeps the shape you already understand, and picks that belong nowhere land in one unfiled bucket. The queue is offline-first: import on a plane, and the work waits until the network returns. Nothing about a folder's name is uploaded.",
        status: "In the app",
      },
      {
        label: "EXIF and GPS out, one date kept",
        body: "EXIF is stripped on the way in, GPS included. Exactly one tag is kept — when the photo was taken, time zone offset and all — so the library can be dated and ordered. The image is re-encoded, encrypted with its own key and uploaded as ciphertext. The server learns the size of the object and when it arrived. It does not learn where you stood.",
        status: "In the app",
      },
      {
        label: "Resumable, idempotent, quiet",
        body: "Uploads are resumable and the queue is offline-first. Re-importing bytes the library already holds is skipped by comparing a content hash on the device, so a repeated folder pick does not make a second copy. A failed upload retries without re-encrypting. The queue shows what is waiting, what is done and what needs attention, because the app does not do hidden uploads.",
        status: "In the app",
      },
      {
        label: "A dated library",
        body: "Because the capture date is the one tag kept, the library can be dated — “on this day”, trips, highlights and chronology. These derivations are in progress and not shipped yet. When they arrive they are computed on your device from encrypted records, over the one date the import preserved. No trip, no place and no date is derived on the server.",
        status: "In progress",
      },
    ],
  },
  {
    id: "browse",
    title: "Browse: Folders · Albums · Smart · You",
    cards: [
      {
        label: "Folders that mirror your sources",
        body: "The desktop files the folders you point it at: desktop, removable drives, network and cloud folders. The phone files the folders its system manages, such as Camera Roll and Screenshots. Both are mirrored as source folders, plus one unfiled bucket for loose picks. Paging uses keyed cursors rather than page numbers, so a large folder opens without counting every row first.",
        status: "In the app",
      },
      {
        label: "Thumbnails decrypt only what you see",
        body: "A thumbnail cache decrypts the tiles you can actually see on screen and keeps them local. Thumbnails stay inside the app process: never written back to the camera roll, never uploaded, never handed to a third-party cache. Opening a folder does not decrypt the folder; only the visible tiles are opened. Everything else stays ciphertext until it is your turn to look at it.",
        status: "In the app",
      },
      {
        label: "Albums: mine, shared, others’",
        body: "Albums are collections kept as encrypted graph records. Yours sit first; shared albums and albums other household members shared with you sit beside them. Membership is a wrapped key, not a server-side permission bit. Roles are viewer or co-manager. An album you cannot decrypt is not a thumbnail you can preview, and an empty album says it is empty rather than showing something it does not have.",
        status: "In the app",
      },
      {
        label: "Smart groups by subject",
        body: "Smart groups photos by what is in them — a subject — not by how often something appears. It is a view built from encrypted records on your device, not a server-side classifier. When nothing is known about a photo yet, the app says “Nothing shows this in your library yet.” instead of filling the gap with a guess. A suggestion is only a suggestion.",
        status: "In the app",
      },
      {
        label: "You: what the app has learned",
        body: "The You tab states plainly what the app has learned and what it still does not know: which people you confirmed, which suggestions are waiting, how many questions are budgeted this week. Suggestions stay suggestions until you accept them, and anything accepted can be revoked. Nothing becomes a fact without your verdict. The tab is a ledger, not a personality profile.",
        status: "In the app",
      },
      {
        label: "Events, places, stories, chronology",
        body: "From the one date kept and the facts you accept, the graph will derive events, places, stories and a chronology — the memory layer behind trips and highlights. This work is in progress and not shipped yet. It runs on your device over decrypted records, and every derived record carries its evidence and confidence so you can see why the app believes it.",
        status: "In progress",
      },
    ],
  },
  {
    id: "asking",
    title: "Asking (the acquisition engine)",
    cards: [
      {
        label: "Five ways to ask",
        body: "The app asks in five modes: recognition (is this the same person?), confirmation (is this what happened?), choice (which of these is right?), conversational (an open question, in words) and passive (noticing what you do without asking). A deterministic engine picks the mode and the question, so the same library state produces the same prompt. No dice, no random nagging, no invented urgency.",
        status: "In the app",
      },
      {
        label: "A prompt explains itself",
        body: "Every prompt is built from three parts: why this question, what answering it changes, and how to skip. The app shows its reasoning — the evidence, the analyzer version and the confidence — so you can agree, disagree or leave it alone. A suggestion is only a suggestion, and a skip is respected as an answer. Nothing you skip comes back as a nag.",
        status: "In the app",
      },
      {
        label: "Budgets, quiet hours and a pause switch",
        body: "Questions arrive inside daily and weekly budgets, with cooldowns between them, quiet hours when the app says nothing, and suppression for prompts you have already skipped. There is a hard pause switch, and a snooze exists too. The app retires a prompt that was skipped rather than asking it again. The app asks; it does not decide. An empty inbox is a normal day.",
        status: "In the app",
      },
      {
        label: "Assistance and autonomy, separately",
        body: "Two controls, not one. Assistance sets how much the app may suggest; autonomy sets how far it may act without asking. Setting one does not move the other. Both are visible in the You tab, and for anything that changes your library the answer on autonomy is that the app cannot act for you: nothing is deleted for you. It proposes; you decide.",
        status: "In the app",
      },
      {
        label: "The memories inbox and the questions asked",
        body: "Prompts and derived memories arrive in a memories inbox you can clear in seconds: accept, decline or leave it. When there is nothing to ask, the app says so instead of inventing work. The questions asked are logged as encrypted graph records — what was asked, what you answered, what changed — and an answer can be revoked. An empty inbox is a normal day.",
        status: "In the app",
      },
    ],
  },
  {
    id: "people",
    title: "People",
    cards: [
      {
        label: "Face grouping, opted in",
        body: "People is off until you turn it on. When you do, grouping runs over bytes already decrypted in memory, on your phone. No face template is stored at rest: embeddings are recomputed on every scan, and no vector or centroid is sent anywhere. Android first means the on-device face module ships on Android first; iOS follows. Nothing about a face leaves the scan.",
        status: "In the app",
      },
      {
        label: "A bounded scan",
        body: "A scan reads at most 200 photos, with 2 reference photos per known person and 8 in total. Clusters are anchored, so ids survive the next scan instead of being reshuffled. Matching runs against the faces you confirmed, not against a global model of faces. A new face is a question for you, not a conclusion. Grouping thresholds were calibrated at 0.5 and recognition at 0.65.",
        status: "In the app",
      },
      {
        label: "Naming, renaming, merging, forgetting",
        body: "A name attached to a face is personal data. Naming a group, renaming it, merging two or forgetting one are ordinary encrypted graph edits: they sync like any other record and are removed when you delete them. Because no template is stored, forgetting is real — the next scan starts without that group. A person page shows their photos and the relationships you confirmed.",
        status: "In the app",
      },
      {
        label: "The bundled models",
        body: "Face grouping uses models bundled inside the app: MediaPipe BlazeFace short-range for detection and a 192-float MobileFaceNet embedder, about 5.5 MB, Apache-2.0, run through TensorFlow Lite. The models ship with the app; nothing is downloaded from a server at scan time. On the measured set, the same person scores 0.66–0.85 cosine and different people 0.04–0.27. Nothing about a face leaves the scan.",
        status: "In the app",
      },
    ],
  },
  {
    id: "findability",
    title: "Findability",
    cards: [
      {
        label: "Search that reads your library, not a server.",
        body: "Search is deterministic local rules over your graph and photo facts. “With” and “and” mean all of the conditions; “or” means either. When an “and” finds nothing, the app tells you which word missed instead of quietly returning fewer results. Your search text never leaves the device: there is no query to store, log or train on. It runs on records already decrypted in memory.",
        status: "In the app",
      },
      {
        label: "Words printed in the picture",
        body: "OCR reads the words already in your photo — a receipt, a sign, a card — and makes them findable by what is printed on them. The text is a photo fact with its own provenance: origin, analyzer version, evidence and confidence. It is never part of an upload payload and never stored on the server; OCR runs inside the trusted client, on the bytes you are looking at.",
        status: "In the app",
      },
      {
        label: "More like this one",
        body: "A masked 64-bit perceptual signature, never sent on the wire, powers “more like this one”. At the widest band it compares 12 of 64 bits, correlated at 0.85, which is loose enough to find a re-framed shot that is neither a copy nor a burst frame. Tighter bands find near-duplicates. The signature is computed on your device, and the server sees none of it.",
        status: "In the app",
      },
    ],
  },
  {
    id: "library-health",
    title: "Library health",
    note: "Duplicates, bursts and quality — measured on your device.",
    cards: [
      {
        label: "The duplicate report",
        body: "Duplicates are grouped, and every match prints both measures — how close it is and how sure the app is — so a close call reads as a close call. The signature that found them is masked, computed locally and never uploaded. Groups are proposals, not verdicts. The library can see a photo twice, and keeps no picture of it. Nothing is deleted for you.",
        status: "In the app",
      },
      {
        label: "Best of a burst",
        body: "Bursts are ranked by a quality score built from focus, light and coverage, and the numbers are shown next to each frame. Quality is measured on your device. The score uses nothing about a person: no face, no expression, no age, no identity. When two frames are nearly even the app says “a close call” out loud rather than picking one and pretending.",
        status: "In the app",
      },
      {
        label: "The review queue and “Eyes closed”",
        body: "Pocket shots land in a review queue instead of being deleted. A person can veto a frame with one mark — “Eyes closed” — which is a veto, not a score, and the app does not argue with it. Delete is always staged for one-tap approval. Nothing is removed without a tap from you, and a veto is recorded as your decision. Nothing is deleted for you.",
        status: "In the app",
      },
    ],
  },
];
