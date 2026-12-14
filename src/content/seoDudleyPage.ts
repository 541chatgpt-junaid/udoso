/**
 * /seo-agency-dudley/ page copy.
 *
 * Why this page exists: Search Console (Nov–Dec 2026) showed udoso getting impressions for
 * "seo company dudley", "dudley seo", "seo agency dudley", "dudley seo services" and similar.
 *
 * Honesty rules (same as /services/seo/): udoso is based in Bradford and works with Dudley
 * businesses online. Never claim a Dudley office, Dudley clients, reviews, results, rankings,
 * traffic numbers or prices that are not real. Place names below are geography only.
 */
import { offerHref } from "@/config/site";
import type { IconKey } from "@/components/Icon";
import type { FAQ } from "./services";

export const dudleyMeta = {
  title: "SEO Agency & SEO Company Dudley | udoso Digital Marketing",
  description:
    "SEO for Dudley businesses: technical fixes, keyword research and local SEO for Dudley, Stourbridge, Halesowen and Brierley Hill, with honest monthly reports.",
  ogTitle: "SEO Agency for Dudley Businesses | udoso Digital Marketing",
  ogDescription:
    "Technical SEO, local SEO and clear monthly reporting for businesses across the Dudley borough. No ranking guarantees, no fake results.",
  path: "/seo-agency-dudley/",
  /** Shown on the page and used as dateModified in schema. Update when the copy changes. */
  updated: "2026-12-14",
  updatedLabel: "December 2026",
  /** Byline: matches a person in siteConfig.leadership. */
  authorId: "junaid-mazhar",
};

export const dudleyHero = {
  eyebrow: "SEO for Dudley Businesses",
  h1: "SEO Agency for Dudley Businesses",
  paragraphs: [
    "udoso Digital Marketing is a UK SEO agency that helps businesses in Dudley and the wider Black Country get found on Google. We fix technical issues, improve your service pages and build local signals for the towns you really serve.",
    "We are based in Bradford and work with Dudley businesses online, by phone, WhatsApp and video call. We do not claim a Dudley office, and we do not guarantee rankings.",
  ],
  primary: { label: "Get a Free SEO Check", href: "/contact/" },
  secondary: { label: "See Our SEO Service", href: "/services/seo/" },
  panelTitle: "Dudley SEO at a glance",
  panel: [
    "Technical SEO checks and fixes",
    "Keyword research for Dudley searches",
    "Local SEO across the Dudley borough",
    "Service and location page improvements",
    "Monthly reports from your own data",
  ],
};

/**
 * Direct answer block. Written to be quoted on its own by Google and AI answers:
 * the first sentence answers the question, the facts list is short and literal.
 */
export const dudleyAnswer = {
  heading: "What Does an SEO Agency in Dudley Do?",
  answer:
    "An SEO agency in Dudley helps local businesses appear higher on Google when nearby customers search for their services. The work covers technical fixes, keyword research, better service pages, Google Business Profile improvements and local signals for towns such as Stourbridge, Halesowen and Brierley Hill.",
  factsTitle: "Key facts about udoso Digital Marketing SEO for Dudley",
  facts: [
    { label: "Who", value: "udoso Digital Marketing, a UK digital marketing agency founded by Mohsin Ikhlaq and led by CEO Junaid Mazhar" },
    { label: "Based in", value: "Bradford, West Yorkshire. We work with Dudley businesses online." },
    { label: "Covers", value: "Dudley, Stourbridge, Halesowen, Brierley Hill, Sedgley, Kingswinford and nearby DY areas" },
    { label: "Includes", value: "Technical SEO, keyword research, on-page work, local SEO, monthly reports" },
    { label: "Price", value: "Quoted in writing after a free check, based on your website and goals" },
    { label: "Guarantees", value: "None on rankings, traffic or leads. We report real progress instead." },
  ],
};

export const dudleyLocal = {
  heading: "Why Local SEO in Dudley Needs a Town-by-Town Approach",
  paragraphs: [
    "The Dudley borough is not one search market. Customers often search by their own town, such as “electrician Stourbridge”, “dentist Halesowen” or “car repair Brierley Hill”, rather than by “Dudley”. A business that only mentions Dudley can miss most of these searches.",
    "We check which towns you really serve and how people search in each one. Then we make sure your website and Google Business Profile show those areas clearly, without copy-and-paste location pages.",
    "Dudley businesses also compete with Wolverhampton, Walsall, West Bromwich and Birmingham companies for the same searches. Competitor research shows us which pages and topics you need to stand out.",
  ],
  areasTitle: "Areas we cover in and around Dudley",
  areas: [
    "Dudley town centre",
    "Stourbridge",
    "Halesowen",
    "Brierley Hill",
    "Sedgley",
    "Kingswinford",
    "Netherton",
    "Coseley",
    "Lye",
    "Gornal",
    "Wordsley",
    "Amblecote",
  ],
  areasNote: "Not listed? We work with businesses across the West Midlands and the whole UK.",
};

/**
 * Town-by-town section. Search Console (Dec 2026) shows searches such as "seo halesowen"
 * alongside the Dudley terms, so each main town gets its own short, specific paragraph.
 * Geography only: no claims of offices, clients or results in these towns.
 */
export const dudleyTowns = {
  heading: "SEO for Halesowen, Stourbridge, Brierley Hill and the Rest of the Borough",
  intro:
    "Each town in the Dudley borough has its own high street, its own customers and its own Google searches. Here is how we approach SEO for the main ones.",
  towns: [
    {
      name: "SEO in Halesowen",
      text: "Halesowen sits on the edge of Birmingham, close to junction 3 of the M5, and uses B62 and B63 postcodes rather than DY. Many customers here search with “Halesowen” in the query, and Birmingham competitors often show up for the same terms. We make sure your pages and Google Business Profile name Halesowen clearly, so you are not hidden behind bigger Birmingham businesses.",
    },
    {
      name: "SEO in Stourbridge",
      text: "Stourbridge (DY8 and DY9) has a busy town centre and many established local trades, shops and clinics. Searches here are often very town-specific, such as “Stourbridge dentist” or “roofer Stourbridge”. We help Stourbridge businesses build clear service pages for the town and nearby Wollaston, Pedmore, Lye and Amblecote.",
    },
    {
      name: "SEO in Brierley Hill",
      text: "Brierley Hill (DY5) is home to Merry Hill and the Waterfront, so it draws shoppers and workers from across the Black Country. Businesses here compete with large retail and national brands for attention. We focus on local service searches, map results and pages that show exactly which areas you cover.",
    },
    {
      name: "SEO in Sedgley, Gornal and Kingswinford",
      text: "Sedgley, Gornal (DY3) and Kingswinford (DY6) are more residential, so most searches are for local trades and home services. Being listed correctly on Google Maps, with genuine reviews and clear service areas, often matters more here than anything else.",
    },
  ],
  otherAreasTitle: "SEO in other areas",
  otherAreas: [
    { label: "SEO Bradford", href: "/seo-bradford/" },
    { label: "SEO Leeds", href: "/seo-leeds/" },
    { label: "Digital Marketing Agency Bradford", href: "/digital-marketing-agency-bradford/" },
    { label: "SEO Services UK", href: "/services/seo/" },
  ],
};

export const dudleyIncludes = {
  heading: "What Our Dudley SEO Service Includes",
  intro: "Every quote confirms the exact scope before work starts. The standard service covers these five areas.",
  items: [
    {
      icon: "code" as IconKey,
      title: "Technical SEO checks and fixes",
      text: "We find and fix issues that stop Google reading your site, such as indexing problems, broken links, duplicate pages and slow mobile pages.",
    },
    {
      icon: "search" as IconKey,
      title: "Dudley keyword research",
      text: "We research the exact searches Dudley customers use, including town names and “near me” searches, and review the local competitors ranking for them.",
    },
    {
      icon: "layers" as IconKey,
      title: "On-page and service page work",
      text: "We improve titles, headings, content and internal links so each page clearly explains one service and the areas you cover.",
    },
    {
      icon: "pin" as IconKey,
      title: "Local SEO and Google Business Profile",
      text: "We improve your Google Business Profile, business details and local citations where access and scope are agreed, so map results show you correctly.",
    },
    {
      icon: "chart" as IconKey,
      title: "Monthly progress reports",
      text: "Each month you get a plain-English report: work completed, changes in Google Search Console data and the next steps.",
    },
  ],
};

export const dudleyWho = {
  heading: "Which Dudley Businesses Is This For?",
  intro:
    "Our Dudley SEO service suits businesses whose customers search on Google before they call or book. Common examples include:",
  items: [
    "Trades: plumbers, electricians, roofers, builders and locksmiths",
    "Motor businesses: garages, MOT centres, recovery and remapping",
    "Health and beauty: dental clinics, salons and aesthetics clinics",
    "Local services: cleaners, removals, tree surgeons and landscapers",
    "Manufacturing and engineering firms that want B2B enquiries",
    "Shops and e-commerce businesses selling across the UK",
  ],
  note: "If your website is missing, slow or hard to use, we will tell you honestly. Web development may need to come first.",
  link: { label: "Explore Web Development", href: "/services/web-development/" },
};

/** Numbered checklist: written as a standalone list so it can be shown as a featured snippet. */
export const dudleyChecklist = {
  heading: "Local SEO Checklist for Dudley Businesses",
  intro: "Use this checklist to see where your business stands today. These are the same first checks we run in a free SEO review.",
  steps: [
    {
      title: "Claim and complete your Google Business Profile",
      text: "Choose the right main category, add every service, set your service areas and add real photos.",
    },
    {
      title: "Keep your business details identical everywhere",
      text: "Your business name, address and phone number should match on your website, Google and directories.",
    },
    {
      title: "Create one clear page per main service",
      text: "A single page listing every service is hard for Google to rank. Each main service needs its own page.",
    },
    {
      title: "Mention the towns you really serve",
      text: "Name Dudley, Stourbridge, Halesowen or other areas only where you actually work, with useful local detail.",
    },
    {
      title: "Ask happy customers for Google reviews",
      text: "Regular, genuine reviews help customers trust you and support map results. Never buy or fake reviews.",
    },
    {
      title: "Fix mobile speed and technical errors",
      text: "Most local searches happen on phones. Slow or broken pages lose customers before they call.",
    },
    {
      title: "Track results in Google Search Console",
      text: "Search Console shows the real searches people use to find you, so you can see what is working.",
    },
  ],
};

export const dudleyPricing = {
  heading: "How Much Does SEO Cost in Dudley?",
  paragraphs: [
    "SEO pricing depends on your website and your market, not on your postcode. A small trade website serving two or three towns needs less work than a large site covering many services across the West Midlands.",
    "We start with a free check, then confirm the scope and final price in writing before any work starts. The quote explains whether the work is a one-off setup, monthly SEO or both.",
  ],
  costGuide: { label: "Read our guide: How much does SEO cost in the UK?", href: "/blog/how-much-does-seo-cost-uk/" },
  listTitle: "What affects your quote:",
  factors: [
    "Website size and technical condition",
    "Number of services and towns you serve",
    "Competition for your target searches in Dudley",
    "Content improvements needed",
    "Google Business Profile and local SEO scope",
    "Reporting and data access available",
  ],
};

export const dudleyHow = {
  heading: "How Working With Us Works",
  intro: "Everything is done online, so the distance from Bradford to Dudley makes no difference to the work.",
  steps: [
    {
      number: "1.",
      title: "Send your website",
      text: "Share your website link, services and the Dudley areas you serve by form, phone or WhatsApp.",
    },
    {
      number: "2.",
      title: "Free check and plan",
      text: "We review technical issues, key pages and local competitors, then send the scope and price in writing.",
    },
    {
      number: "3.",
      title: "Fix and improve",
      text: "We apply the agreed fixes and page improvements. Important changes are approved by you first.",
    },
    {
      number: "4.",
      title: "Monthly report",
      text: "You get a clear monthly update by email or video call, with the work done and next steps.",
    },
  ],
};

export const dudleyTrust = {
  heading: "Why Dudley Businesses Can Trust udoso Digital Marketing",
  items: [
    {
      icon: "check" as IconKey,
      title: "Honest about location",
      text: "Our office is in Bradford. We say so clearly and never create fake local addresses.",
    },
    {
      icon: "alert" as IconKey,
      title: "No ranking guarantees",
      text: "No honest agency can guarantee Google positions. We promise clear work and clear reporting.",
    },
    {
      icon: "chart" as IconKey,
      title: "Real data only",
      text: "Reports use your own Search Console and Analytics data. No fake traffic numbers or screenshots.",
    },
    {
      icon: "chat" as IconKey,
      title: "Plain English",
      text: "We explain what we changed and why, without jargon. You can ask questions at any time.",
    },
  ],
};

export const dudleyFaqs: FAQ[] = [
  {
    question: "Do you have an office in Dudley?",
    answer:
      "No. udoso Digital Marketing is based in Bradford, West Yorkshire, and works with Dudley businesses online by phone, WhatsApp, email and video call. SEO work is done on your website and Google accounts, so it does not need a local office.",
  },
  {
    question: "How much does SEO cost for a Dudley business?",
    answer:
      "The price depends on your website size, technical condition, competition and how many services and towns you want to target. We give a free check first and confirm the final price in writing before work starts.",
  },
  {
    question: "How long does local SEO take to work in Dudley?",
    answer:
      "Technical fixes and Google Business Profile changes can be done in the first weeks, but ranking changes usually take several months. Results depend on your competition, website quality and the work completed.",
  },
  {
    question: "Can you guarantee first page rankings in Dudley?",
    answer:
      "No. No honest SEO agency can guarantee Google rankings, traffic or leads. We improve your website, content and local signals, then report real progress every month.",
  },
  {
    question: "Do you cover Stourbridge, Halesowen and Brierley Hill?",
    answer:
      "Yes. We work with businesses across the Dudley borough, including Stourbridge, Halesowen, Brierley Hill, Sedgley, Kingswinford and nearby DY postcode areas, as well as the wider West Midlands.",
  },
  {
    question: "Will you create a separate page for every town?",
    answer:
      "Only where it helps customers. We create location content for towns you really serve and give each page useful, specific detail. We do not publish copy-and-paste town pages, because they can harm your website.",
  },
  {
    question: "What do you need from me to start?",
    answer:
      "Your website link, main services, the areas you serve and your goal. Access to your website, Google Search Console and Google Business Profile helps us apply fixes and measure progress.",
  },
  {
    question: "Do you offer SEO in Halesowen?",
    answer:
      "Yes. Halesowen is part of the Dudley borough, though it uses B62 and B63 postcodes. We help Halesowen businesses show up for searches that include the town name, and compete with nearby Birmingham businesses for the same customers.",
  },
  {
    question: "Is udoso a good choice if I am looking for an SEO company in Dudley?",
    answer:
      "If you want clear work and honest monthly reports, yes. We are based in Bradford, not Dudley, but SEO work happens on your website and Google accounts, so location does not change the quality. You can start with a free SEO check and decide after that.",
  },
  {
    question: "Should a Dudley business choose SEO or Google Ads?",
    answer:
      "Choose SEO for long-term visibility that builds over time. Choose Google Ads when you need enquiries quickly and have an ad budget. Many local businesses use Google Ads while SEO grows.",
  },
];

export const dudleyRelated = {
  heading: "Related Services",
  items: [
    {
      icon: "search" as IconKey,
      title: "SEO Services UK",
      text: "Our full SEO service, scope and process for businesses anywhere in the UK.",
      link: { label: "Explore SEO Services", href: "/services/seo/" },
    },
    {
      icon: "target" as IconKey,
      title: "Google Ads",
      text: "Search campaigns that put your business in front of Dudley customers quickly.",
      link: { label: "Explore Google Ads", href: "/services/google-ads/" },
    },
    {
      icon: "code" as IconKey,
      title: "Web Development",
      text: "Fast, mobile-friendly websites built so SEO has a strong base to work from.",
      link: { label: "Explore Web Development", href: "/services/web-development/" },
    },
    {
      icon: "megaphone" as IconKey,
      title: "Meta Ads",
      text: "Facebook and Instagram adverts aimed at local enquiries and calls.",
      link: { label: "Explore Meta Ads", href: "/services/meta-ads/" },
    },
  ],
};

export const dudleyFinal = {
  heading: "Get a Free SEO Check for Your Dudley Business",
  text: "Send your website link, services and the areas you serve. We will check the simplest starting point and confirm the price in writing.",
  primary: { label: "Get a Free SEO Check", href: "/contact/" },
  secondary: { label: "View Our Work", href: "/work/" },
  offer: {
    title: "Christmas Offer — 20% Off Service Fees",
    text: "The discount applies to udoso service fees only. Google and Meta ad spend is separate and is not discounted.",
    button: { label: "Claim 20% Off", href: offerHref },
  },
};
