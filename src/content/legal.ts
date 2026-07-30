/* =============================================================================
 * ORBYTZ — LEGAL PAGE CONTENT
 * =============================================================================
 * Placeholder policy wording. Replace each `paragraphs` entry with your final
 * legal copy before launch — nothing here should be treated as legal advice.
 * ---------------------------------------------------------------------------*/

export type LegalPage = {
  title: string;
  description: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export const privacy: LegalPage = {
  title: "Privacy Policy",
  description:
    "How Orbytz collects, stores and uses the details you share when you join the mailing list.",
  intro:
    "This policy explains what we do with the information you give us while Orbytz is in pre-launch.",
  sections: [
    {
      heading: "What we collect",
      paragraphs: [
        "When you join the mailing list we collect your first name, your email address, whether you gave marketing consent, the date of that consent and the page you signed up from.",
      ],
    },
    {
      heading: "How we use it",
      paragraphs: [
        "We use your details only to contact you about Orbytz: launch news, flavour reveals and invitations. We do not sell your details to anyone.",
      ],
    },
    {
      heading: "Unsubscribing and your rights",
      paragraphs: [
        "You can ask us to remove your details at any time by emailing hello@orbytz.com, and every marketing email will carry an unsubscribe link.",
      ],
    },
  ],
};

export const terms: LegalPage = {
  title: "Terms",
  description: "The terms that apply to using the Orbytz pre-launch website.",
  intro: "These terms cover your use of this website while Orbytz is in pre-launch.",
  sections: [
    {
      heading: "Age restriction",
      paragraphs: [
        "This website is intended for people who are of legal drinking age in their country. By entering you confirm that you are.",
      ],
    },
    {
      heading: "Pre-launch information",
      paragraphs: [
        "Flavours and packaging shown on this site are concepts and may change. Nothing on this site is an offer to sell.",
      ],
    },
  ],
};

export const cookies: LegalPage = {
  title: "Cookies",
  description: "How Orbytz uses browser storage on this website.",
  intro: "We keep browser storage on this site to a minimum.",
  sections: [
    {
      heading: "What we store",
      paragraphs: [
        "We store a single value in your browser session to remember that you confirmed your age, so the age prompt does not reappear on every page. It is cleared when you close your browser.",
      ],
    },
  ],
};

export const accessibility: LegalPage = {
  title: "Accessibility",
  description: "Our approach to making the Orbytz website usable for everyone.",
  intro: "We want the Orbytz website to work well for as many people as possible.",
  sections: [
    {
      heading: "What we do",
      paragraphs: [
        "The site uses semantic headings, labelled form controls, visible keyboard focus, descriptive image alternatives and reduced-motion support for visitors who prefer less movement.",
      ],
    },
    {
      heading: "Telling us about a problem",
      paragraphs: [
        "If something on this site is difficult to use, email hello@orbytz.com and we will do our best to fix it.",
      ],
    },
  ],
};