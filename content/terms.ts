import type { PolicySection } from "./privacy";

export const termsPage = {
  title: "Terms of service",
  metaTitle: "Terms of service",
  banner: "Draft for engineering review. Have counsel review before launch.",
  effectiveLabel: "Effective date",
  effective: "December 25, 2026",
  intro:
    "These terms cover the SynaPhoto app and this website, including the pre-launch waitlist. They are written in the same plain voice as the app.",
};

export const termsSections: PolicySection[] = [
  {
    id: "agreement",
    number: 1,
    title: "Who we are and what this is",
    paragraphs: [
      "SynaPhoto is operated by SynaPhoto LLC, 2208 New Hope Drive, Chapel Hill, NC 27514.",
      "By joining the waitlist or using the app, you agree to these terms. If you do not agree, do not use the waitlist or the app. The privacy policy explains what SynaPhoto stores and what it cannot read.",
    ],
  },
  {
    id: "pre-launch",
    number: 2,
    title: "Pre-launch status",
    paragraphs: [
      "SynaPhoto is not yet listed in the App Store or on Google Play. Features described on this site are a statement of direction, not a promise of a delivery date, and may change before launch.",
    ],
  },
  {
    id: "waitlist",
    number: 3,
    title: "The waitlist",
    paragraphs: [
      "When you join the waitlist, we store the email address you give us for one purpose: to tell you when the beta opens. We do not sell it, and we do not send marketing for anything else.",
      "You can ask us to remove your address at any time by writing to privacy@synaphoto.com.",
    ],
  },
  {
    id: "account-and-keys",
    number: 4,
    title: "Your account and your keys",
    paragraphs: ["A few things you are responsible for:"],
    bullets: [
      "You must be at least 13 years old to create an account.",
      "Keep your recovery key and your enrolled devices safe. The server holds no key that opens your library, so a lost recovery key cannot be recovered by us or by anyone else.",
      "You are responsible for activity that happens through your enrolled devices.",
      "You can delete your account at any time in the app: Settings → Account → Delete account.",
    ],
  },
  {
    id: "acceptable-use",
    number: 5,
    title: "Acceptable use",
    paragraphs: ["You agree not to:"],
    bullets: [
      "Use SynaPhoto for anything unlawful, or upload content you do not have the right to store.",
      "Attempt to disrupt the service, probe it for vulnerabilities outside the reporting process in the privacy policy, or access another person's account.",
      "Use the waitlist or the app to send spam or abuse.",
    ],
  },
  {
    id: "your-content",
    number: 6,
    title: "Your content",
    paragraphs: [
      "Your photos and the records about them stay yours. SynaPhoto stores them as ciphertext and cannot read them. Nothing in these terms gives us a licence to use your content for any purpose.",
      "There are no public links. Sharing works by delivering a wrapped key to an existing account and ends when the grant is revoked.",
    ],
  },
  {
    id: "pricing",
    number: 7,
    title: "Pricing",
    paragraphs: [
      "Storage is free up to 20 GB. Storage beyond 20 GB is $10 per added GB.",
      "If pricing changes, the change applies from a date stated in advance, and the date on this page changes with it.",
    ],
  },
  {
    id: "termination",
    number: 8,
    title: "Suspension and deletion",
    paragraphs: [
      "You can delete your account in the app at any time: Settings → Account → Delete account. Deletion works as described in the privacy policy.",
      "We may suspend an account that is used to attack the service or to harm another person. Where we do, we will tell you why.",
    ],
  },
  {
    id: "disclaimers",
    number: 9,
    title: "Disclaimers",
    paragraphs: [
      "The app and this website are provided as they are. Encryption protects data in transit and at rest on the server; it does not protect a compromised device, and a lost recovery key cannot be recovered. The landing page states what encryption does and does not hide.",
    ],
  },
  {
    id: "liability",
    number: 10,
    title: "Limitation of liability",
    paragraphs: [
      "To the extent the law allows, SynaPhoto LLC is not liable for indirect or consequential loss, or for loss of data that the encryption and the key model described on this site are designed to prevent.",
    ],
  },
  {
    id: "changes",
    number: 11,
    title: "Changes to these terms",
    paragraphs: [
      "When these terms change, the effective date below changes with it.",
    ],
    table: {
      headers: ["Effective date", "Change"],
      rows: [["December 25, 2026", "Initial version."]],
    },
  },
  {
    id: "governing-law",
    number: 12,
    title: "Governing law",
    paragraphs: [
      "These terms are governed by the laws of the State of North Carolina, without regard to its conflict-of-law rules.",
    ],
  },
  {
    id: "contact",
    number: 13,
    title: "Contact",
    paragraphs: [
      "Questions about these terms: support@synaphoto.com. Privacy questions: privacy@synaphoto.com.",
    ],
  },
];