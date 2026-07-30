/* =============================================================================
 * ORBYTZ — SITE CONTENT
 * =============================================================================
 * THIS IS THE FILE TO EDIT FOR TEXT AND PRODUCT INFORMATION.
 *
 * Everything a non-technical owner is likely to change lives here: headlines,
 * body copy, flavour details, Instagram handles, footer links and legal notices.
 * Change the text between the 'quote marks' and save — the site updates.
 *
 * Images live in  src/assets/  and are imported at the top of this file.
 * To swap a can photo, replace the file in src/assets with your own image of
 * the same name (PNG with a transparent background works best).
 * ---------------------------------------------------------------------------*/

import canAurora from "@/assets/can-aurora.png";
import canEclipse from "@/assets/can-eclipse.png";
import canHalo from "@/assets/can-halo.png";
import canNebula from "@/assets/can-nebula.png";
import canNova from "@/assets/can-nova.png";
import canZephyr from "@/assets/can-zephyr.png";
import heroLineup from "@/assets/hero-lineup.jpg";
import atmosStory from "@/assets/atmos-story.jpg";

export const brand = {
  name: "ORBYTZ",
  tagline: "Elevated ready-to-drink cocktails.",
  /** Shown in the browser tab and in Google results. */
  seoTitle: "Orbytz | Elevated Ready-to-Drink Cocktails",
  seoDescription:
    "Discover Orbytz: elevated ready-to-drink cocktails with premium flavour, real fruit character and a world behind every can. Join the Orbyt for launch access.",
  contactEmail: "hello@orbytz.com",
};

/* -----------------------------------------------------------------------------
 * NAVIGATION
 * `href` values beginning with # scroll to a section on the home page.
 * Add future pages (Shop, Stockists) here once those pages actually exist.
 * ---------------------------------------------------------------------------*/
export const navigation = [
  { label: "Our World", href: "#our-world" },
  { label: "Flavours", href: "#flavours" },
  { label: "About", href: "#about" },
  { label: "Follow the Journey", href: "#follow" },
];

export const primaryCta = { label: "Join the Orbyt", href: "#join" };

/* -----------------------------------------------------------------------------
 * AGE ENTRY
 * ---------------------------------------------------------------------------*/
export const ageGate = {
  title: "Welcome to the Orbyt",
  question: "Are you of legal drinking age in your country?",
  enterLabel: "Enter",
  leaveLabel: "Leave",
  /** Where visitors go if they select “Leave”. */
  leaveUrl: "https://www.google.com",
  declineMessage:
    "You must be of legal drinking age in your country to enter the Orbytz website.",
  note: "Please enjoy responsibly. 18+",
};

/* -----------------------------------------------------------------------------
 * HERO
 * ---------------------------------------------------------------------------*/
export const hero = {
  badge: "Launching soon",
  headline: "Cocktails from another orbit.",
  subline:
    "Elevated ready-to-drink cocktails made for wherever the night takes you. Premium taste. Real fruit. Real buzz.",
  primaryCta: { label: "Join the Orbyt", href: "#join" },
  secondaryCta: { label: "Explore the flavours", href: "#flavours" },
  image: heroLineup,
  imageAlt:
    "A lineup of Orbytz ready-to-drink cocktail cans floating in a midnight blue atmosphere with a golden orbital ring",
  marquee: ["Bar-inspired", "Real fruit", "Premium taste", "Canned cocktails"],
};

/* -----------------------------------------------------------------------------
 * BRAND INTRODUCTION  (“Our World”)
 * ---------------------------------------------------------------------------*/
export const intro = {
  eyebrow: "Our World",
  headline: "Every flavour has its own world.",
  body: [
    "Orbytz reimagines the ready-to-drink cocktail as something more considered: bar-inspired flavour, real fruit character and a distinctive world behind every can.",
    "Opening one should feel like stepping somewhere else — a different atmosphere, a different mood, a different orbit.",
  ],
  pillars: [
    { title: "Bar-inspired", copy: "Cocktail-led recipes, built around balance rather than sweetness." },
    { title: "Real fruit", copy: "Fruit pairings chosen for character, not just colour." },
    { title: "Designed to travel", copy: "A considered can that looks as good as it tastes." },
  ],
};

/* -----------------------------------------------------------------------------
 * THE FLAVOUR UNIVERSE
 * These are CONCEPT designs — not a confirmed launch range. Keep the wording
 * honest here. `status` controls the label on the card:
 *   "concept"  → “Concept”
 *   "coming"   → “Coming soon”
 * `featured: true` promotes a flavour into the Featured Previews section.
 * `accent` maps to a colour token defined in src/styles.css.
 * ---------------------------------------------------------------------------*/
export type FlavourStatus = "concept" | "coming";

export type Flavour = {
  /** Used in URLs later, when product pages are added. */
  slug: string;
  name: string;
  fruit: string;
  description: string;
  accent: string;
  image: string;
  imageAlt: string;
  status: FlavourStatus;
  featured?: boolean;
};

export const flavours: Flavour[] = [
  {
    slug: "aurora",
    name: "Aurora",
    fruit: "Strawberry & Lime",
    description: "Ripe strawberry lifted by sharp lime — bright, blushing and easy to fall into.",
    accent: "var(--accent-aurora)",
    image: canAurora,
    imageAlt: "Orbytz Aurora concept can with a rose-pink strawberry accent",
    status: "concept",
    featured: true,
  },
  {
    slug: "nebula",
    name: "Nebula",
    fruit: "Grape & Blackcurrant",
    description: "Deep, dark fruit with a velvet finish. The most nocturnal world in the range.",
    accent: "var(--accent-nebula)",
    image: canNebula,
    imageAlt: "Orbytz Nebula concept can with a deep violet blackcurrant accent",
    status: "concept",
    featured: true,
  },
  {
    slug: "eclipse",
    name: "Eclipse",
    fruit: "Apple & Kiwi",
    description: "Crisp green apple meeting kiwi — cool, clean and quietly sharp.",
    accent: "var(--accent-eclipse)",
    image: canEclipse,
    imageAlt: "Orbytz Eclipse concept can with a green kiwi accent",
    status: "concept",
    featured: true,
  },
  {
    slug: "nova",
    name: "Nova",
    fruit: "Coconut & Lychee",
    description: "Soft coconut and perfumed lychee. Warm, rounded and unmistakably tropical.",
    accent: "var(--accent-nova)",
    image: canNova,
    imageAlt: "Orbytz Nova concept can with a pale cream coconut accent",
    status: "concept",
  },
  {
    slug: "halo",
    name: "Halo",
    fruit: "Pineapple & Passionfruit",
    description: "Golden pineapple with passionfruit tang — the brightest orbit of them all.",
    accent: "var(--accent-halo)",
    image: canHalo,
    imageAlt: "Orbytz Halo concept can with a golden pineapple accent",
    status: "concept",
  },
  {
    slug: "zephyr",
    name: "Zephyr",
    fruit: "Pear & Mint",
    description: "Delicate pear cut with fresh mint. Light, aromatic and endlessly refreshing.",
    accent: "var(--accent-zephyr)",
    image: canZephyr,
    imageAlt: "Orbytz Zephyr concept can with a cool mint teal accent",
    status: "concept",
  },
];

export const universe = {
  eyebrow: "The Flavour Universe",
  headline: "Six worlds. One orbit.",
  body: "A concept collection exploring where Orbytz can go. These designs represent the flavour universe we're building — the confirmed launch range will be revealed to the mailing list first.",
  disclaimer: "Concept collection. Not all flavours shown will be part of the launch range.",
};

export const featured = {
  eyebrow: "Featured Previews",
  headline: "Three worlds to know first.",
  body: "Early highlights from the Orbytz universe — each with its own colour, atmosphere and fruit character.",
};

/* -----------------------------------------------------------------------------
 * BRAND STORY  (“About”)
 * ---------------------------------------------------------------------------*/
export const story = {
  eyebrow: "About",
  headline: "Made for the moment between plans.",
  body: [
    "Orbytz was created to bring a more elevated, imaginative and design-led experience to ready-to-drink cocktails — the character of a proper bar pour, in a format you can take anywhere it's appropriate to.",
    "We start with flavour rather than strength. Each cocktail is given its own identity: a name, a colour, an atmosphere and a world it belongs to. Premium enough for an occasion, effortless enough for a Tuesday.",
  ],
  image: atmosStory,
  imageAlt: "Deep midnight blue atmosphere with soft golden orbital arcs",
  points: [
    "A bar-inspired experience in a convenient format",
    "Flavour-led, never alcohol-led",
    "Designed for discovery",
    "Every cocktail with a distinct identity",
  ],
};

/* -----------------------------------------------------------------------------
 * EMAIL SIGNUP
 * ---------------------------------------------------------------------------*/
export const signup = {
  eyebrow: "Join the Orbyt",
  headline: "Be first into the Orbyt.",
  body: "Join the list for launch access, first pours, flavour reveals and invitations from the Orbytz universe.",
  firstNameLabel: "First name",
  emailLabel: "Email address",
  consentLabel:
    "Email me launch news, flavour reveals and invitations from Orbytz. You can unsubscribe at any time.",
  submitLabel: "Enter the Orbyt",
  successTitle: "You're in orbit.",
  successBody:
    "Your place on the list is saved. Watch your inbox — the first reveal lands there before anywhere else.",
  alreadyBody: "You're already on the list. We'll be in touch before launch.",
  errorBody: "Something went wrong on our side. Please try again in a moment.",
  privacyNote: "We only use your details to contact you about Orbytz.",
};

/* -----------------------------------------------------------------------------
 * SOCIAL — both accounts. Edit handles and URLs freely.
 * ---------------------------------------------------------------------------*/
export const social = {
  eyebrow: "Follow the Journey",
  headline: "Two accounts. One universe.",
  accounts: [
    {
      kicker: "Follow the product",
      handle: "@drinkorbytz",
      url: "https://instagram.com/drinkorbytz",
      copy: "Releases, flavour announcements, launches and promotions.",
    },
    {
      kicker: "Enter the world",
      handle: "@orbytz.world",
      url: "https://instagram.com/orbytz.world",
      copy: "Behind the scenes, polls, community suggestions, giveaways and culture.",
    },
  ],
};

/* -----------------------------------------------------------------------------
 * FINAL CALL TO ACTION
 * ---------------------------------------------------------------------------*/
export const finalCta = {
  headline: "The first pour is approaching.",
  body: "Join the Orbyt and be there when we launch.",
  cta: { label: "Get launch access", href: "#join" },
};

/* -----------------------------------------------------------------------------
 * FOOTER
 * Add links here as the pages behind them go live.
 * ---------------------------------------------------------------------------*/
export const footer = {
  blurb: "Elevated ready-to-drink cocktails. Premium taste. Real fruit. Real buzz.",
  columns: [
    {
      title: "Orbytz",
      links: [
        { label: "Our World", href: "#our-world" },
        { label: "Flavours", href: "#flavours" },
        { label: "About", href: "#about" },
        { label: "Join the Orbyt", href: "#join" },
      ],
    },
    {
      title: "Enquiries",
      links: [
        { label: "hello@orbytz.com", href: "mailto:hello@orbytz.com" },
        { label: "Stockist enquiries", href: "mailto:hello@orbytz.com?subject=Stockist%20enquiry" },
        { label: "Wholesale enquiries", href: "mailto:hello@orbytz.com?subject=Wholesale%20enquiry" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
        { label: "Cookies", href: "/cookies" },
        { label: "Accessibility", href: "/accessibility" },
      ],
    },
  ],
  responsibility: "18+ — Please enjoy responsibly.",
  copyright: `© ${new Date().getFullYear()} Orbytz. All rights reserved.`,
};