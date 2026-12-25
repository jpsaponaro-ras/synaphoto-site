export interface SupportFaqItem {
  q: string;
  a: string;
}

export const supportPage = {
  title: "Support",
  metaTitle: "Support",
  intro:
    "Where to get help, how to set the app up safely, and how to tell us about a problem without giving away your photos or your keys.",
};

export const getHelp = {
  title: "Get help",
  paragraphs: [
    "Write to support@synaphoto.com. Expected response: 2 business days.",
    "There is no live chat at this time.",
  ],
};

export const setupFaq: SupportFaqItem[] = [
  {
    q: "What devices are supported?",
    a: "SynaPhoto runs on iOS and Android. On-device face grouping ships on Android first; the rest of the app is on both platforms. There is no web client at launch.",
  },
  {
    q: "How does importing work?",
    a: "Pick photos, a folder tree or a whole phone album. Each photo has its EXIF and GPS stripped on the way in, keeps exactly one tag — when it was taken, time zone offset and all — is re-encoded, encrypted with its own per-object key, and uploaded as ciphertext. Uploads are resumable, the queue is offline-first, and re-importing the same bytes is skipped using a content hash on the device.",
  },
  {
    q: "What does “Android first” mean for People?",
    a: "Face grouping is a local module called FaceLocal that ships on Android first. On iOS, People is not available yet; the rest of the app is. Android first, not Android only.",
  },
  {
    q: "Why can’t a photo be decrypted if I lose every key factor?",
    a: "Because the server holds no key that opens your library, and that is the promise. Avoid it with a recovery key kept somewhere you trust, its optional passphrase, and a second enrolled device.",
  },
  {
    q: "How do I see and revoke my devices?",
    a: "The device list is part of onboarding and lives in the app. Each device has its own key and label. Revoking a device means the wrapped copies it held can no longer be used, and it rewraps what that device could read.",
  },
  {
    q: "How do I pause the app’s questions?",
    a: "There is a hard pause switch. Separately, questions follow daily and weekly budgets, quiet hours, cooldowns, snooze and suppression; a prompt you skip is retired instead of being asked again.",
  },
  {
    q: "How do I turn face grouping off?",
    a: "People is off until you turn it on, and you can turn it off again at any time. No template is stored, so switching off leaves no embedding behind; names, boxes and exclusions can be removed as ordinary encrypted graph edits.",
  },
];

export const setupFaqTitle = "Set-up FAQ";

export const accountData = {
  title: "Account & data",
  items: [
    {
      q: "How do I delete my account?",
      a: "Deletion is a two-service transaction: the opaque records are erased, the media erase is enqueued and confirmed, the wrapped keys are destroyed (crypto-shred), and an erasure receipt is kept. Shared albums hand over to the remaining household rather than being destroyed.",
    },
    {
      q: "How do I leave a household?",
      a: "Leaving a household removes your access to its shared collections. The albums stay with the household, and each person keeps their own account.",
    },
    {
      q: "How do I export my photos?",
      a: "In the app, Settings → Export writes a JSON copy of your data.",
    },
  ] as SupportFaqItem[],
};

export const reportProblem = {
  title: "Report a problem",
  paragraphs: [
    "Write to support@synaphoto.com and include the build id (com.synaphoto.mobile), your device model and OS version, the steps that led to the problem, and whether it involved a specific photo.",
  ],
  warning:
    "Never send us your photos or your recovery key. Support does not need them, and should never receive them.",
};

export const reportSecurity = {
  title: "Report a security issue",
  paragraphs: [
    "Write to security@synaphoto.com with the details and the steps to reproduce the issue.",
    "You will get an acknowledgement and a plain answer about what happens next.",
    "There is no bug bounty at this time, and none is claimed here.",
  ],
};

export const statusRoadmap = {
  title: "Status & roadmap",
  status: "Pre-launch: there is no public status page yet. This section is the status.",
  items: [
    {
      state: "In the app" as const,
      text: "The encrypted core: client-side encryption, per-object keys, device enrolment, recovery key and passphrase, encrypted graph and vault sync, the import and decrypt round trip, the asking engine, the browse read model, the duplicate report, quality and culling, OCR words and deterministic search.",
    },
    {
      state: "In progress" as const,
      text: "Events, places, stories and chronology, including the “on this day” derivations from the one EXIF date kept.",
    },
    {
      state: "Planned" as const,
      text: "Everything else, including sharing grants, the household library and per-household blind dedupe.",
    },
  ],
  note: "No dates are promised here. This is a status, not a schedule.",
};

export interface LegalLink {
  label: string;
  href?: string;
  value?: string;
}

export const legalLinks = {
  title: "Legal",
  items: [
    { label: "Privacy policy", href: "/privacy/" },
    { label: "Terms of service", href: "/terms/" },
  ] as LegalLink[],
};
