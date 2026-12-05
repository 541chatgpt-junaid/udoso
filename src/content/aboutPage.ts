/**
 * /about/ page copy. Source of truth: udoso-about-page-content.md (repository root).
 * Copy is used exactly as written there, with one change the file itself asks for
 * (design fix 7: "Use one heading case style across H2 and H3 headings"): process-step and
 * FAQ H3 headings use the same Title Case as the H2s.
 * Do not add history, price, review, rating, result or contact claims. The leadership section
 * uses only the names and roles udoso provided (site config `leadership`).
 */
import { offerHref } from "@/config/site";
import type { IconKey } from "@/components/Icon";
import type { FAQ } from "./services";

export const aboutMeta = {
  title: "About udoso Digital Marketing | Digital Marketing Agency UK",
  description:
    "Learn how udoso Digital Marketing helps UK businesses with web development, mobile apps, SEO, Google Ads and Meta Ads through clear scope, written quotes and simple reporting.",
  ogTitle: "About udoso Digital Marketing | Digital Marketing Agency UK",
  ogDescription:
    "udoso Digital Marketing provides websites, mobile apps, SEO, Google Ads and Meta Ads for businesses across the UK, with clear scope and written quotes.",
};

export const aboutHero = {
  eyebrow: "About udoso Digital Marketing",
  h1: "About udoso Digital Marketing — Agency for UK Businesses",
  paragraphs: [
    "udoso Digital Marketing is a digital marketing agency for businesses across the UK. We provide websites, mobile apps, SEO, Google Ads and Meta Ads with clear scope and simple reporting.",
    "Our work is planned around one practical goal: make it easy for customers to understand your offer and contact your business.",
  ],
  primary: { label: "Get a Quote", href: "/contact/" },
  secondary: { label: "View Services", href: "/services/" },
  /** At-a-glance panel (visual plan alt text: "udoso services, UK coverage and written quote summary"). */
  glance: {
    alt: "udoso Digital Marketing services, UK coverage and written quote summary",
    items: [
      { icon: "layers" as IconKey, term: "Services", detail: "Web, Apps, SEO, Google Ads, Meta Ads" },
      { icon: "pin" as IconKey, term: "Coverage", detail: "Businesses across the UK" },
      { icon: "chat" as IconKey, term: "Working style", detail: "Online meetings, updates and reports" },
      { icon: "clipboard" as IconKey, term: "Pricing", detail: "Final price confirmed in writing" },
    ],
  },
};

export const whatIs = {
  heading: "What Is udoso Digital Marketing?",
  paragraphs: [
    "udoso Digital Marketing provides web development, mobile app development, SEO, Google Ads and Meta Ads for businesses across the UK. Services can be used separately or combined in one plan.",
    "udoso Digital Marketing is best for businesses that need a clearer website, better Google visibility or adverts aimed at enquiries. Every project starts with a clear scope and a written quote.",
  ],
};

export const aboutLeadership = {
  heading: "Who Runs udoso Digital Marketing?",
  intro:
    "udoso Digital Marketing is run by a small team that works directly with every client. You speak to the people doing the work, not a sales layer.",
  people: {
    "mohsin-ikhlaq": "Mohsin founded udoso Digital Marketing to give UK businesses honest, clearly scoped digital marketing without inflated promises.",
    "junaid-mazhar":
      "Junaid leads day-to-day client work at udoso Digital Marketing, including SEO, websites and advertising, and makes sure every project follows its written plan.",
  } as Record<string, string>,
};

export const whatWeDo = {
  heading: "What We Do",
  intro:
    "We build the parts of your online presence that customers see first: your website or app, your Google visibility and your adverts. Each service has a clear purpose and a clear next step.",
  services: [
    {
      icon: "code" as IconKey,
      title: "Web Development",
      text: "Fast, mobile-friendly websites with clear service pages and easy contact options.",
      link: { label: "Explore Web Development", href: "/services/web-development/" },
    },
    {
      icon: "phone" as IconKey,
      title: "Mobile App Development",
      text: "Simple iOS and Android apps for booking, ordering and customer contact.",
      link: { label: "Explore Mobile App Development", href: "/services/mobile-app-development/" },
    },
    {
      icon: "search" as IconKey,
      title: "SEO Services",
      text: "Technical fixes, page improvements and reporting to help you appear on Google.",
      // The content file lists /services/seo-services/, which is only a redirect.
      // The working canonical SEO route is /services/seo/, so the About page links there directly.
      link: { label: "Explore SEO Services", href: "/services/seo/" },
    },
    {
      icon: "target" as IconKey,
      title: "Google Ads",
      text: "Search campaigns aimed at people looking for your service on Google.",
      link: { label: "Explore Google Ads", href: "/services/google-ads/" },
    },
    {
      icon: "megaphone" as IconKey,
      title: "Meta Ads",
      text: "Facebook and Instagram adverts aimed at enquiries, calls and website visits.",
      link: { label: "Explore Meta Ads", href: "/services/meta-ads/" },
    },
  ],
};

export const process = {
  heading: "How Working With udoso Digital Marketing Works",
  /** Process visual (visual plan alt text). */
  visualAlt: "Four-step udoso Digital Marketing process from goal to reporting",
  steps: [
    {
      number: "1.",
      title: "Tell Us Your Goal",
      short: "Goal",
      icon: "chat" as IconKey,
      text: "Share your service, location, budget and what you want to improve. A short message is enough to start.",
    },
    {
      number: "2.",
      title: "We Check Your Current Setup",
      short: "Check",
      icon: "search" as IconKey,
      text: "We review your website, Google presence or adverts where relevant. Then we suggest the simplest useful next step.",
    },
    {
      number: "3.",
      title: "You Approve a Written Quote",
      short: "Quote",
      icon: "clipboard" as IconKey,
      text: "Your quote explains the scope, deliverables and final price before work starts. For ads, management fees and ad spend are shown separately.",
    },
    {
      number: "4.",
      title: "We Build, Launch and Report",
      short: "Report",
      icon: "chart" as IconKey,
      text: "We complete the agreed work and report progress in simple language. You will know what was done and what should happen next.",
    },
  ],
  button: { label: "Get a Quote", href: "/contact/" },
};

export const honesty = {
  heading: "How We Keep Work Honest",
  paragraphs: [
    "We do not use fake reviews, fake ratings or copied dashboard numbers. Reports use your own website and advert data where tracking is available.",
    "Examples and demos must be labelled clearly. A demo website shows design and structure; it is not presented as a paid client result.",
    "No honest agency can guarantee Google rankings, leads or sales. We focus on clear deliverables, correct setup and simple reporting.",
  ],
  link: { label: "View Work and Demos", href: "/work/" },
  /** Honesty visual (visual plan alt text). Items restate the paragraph above; no numbers or results. */
  visualAlt: "Simple reporting checklist without fake results",
  checklist: [
    "No fake reviews or ratings",
    "No copied dashboard numbers",
    "Your own website and advert data",
    "Demos labelled clearly",
    "No guarantee of rankings, leads or sales",
  ],
};

export const where = {
  heading: "Where Does udoso Digital Marketing Work?",
  paragraphs: [
    "udoso Digital Marketing works online with businesses across the UK. Meetings, updates and reports are handled online, so your business location does not block the work.",
    "We do not claim physical offices in cities where we do not have one. Location pages should only be published for real service coverage and useful local content.",
  ],
};

export const afterContact = {
  heading: "What Happens After You Contact udoso Digital Marketing?",
  paragraphs: [
    "Send your business name, service, location and goal. If you have a website or advert account, include the link so we can review the right pages.",
    "We reply with the simplest recommended service and a written quote. Work starts only after you approve the scope and price.",
  ],
};

export const aboutOffer = {
  heading: "Christmas Offer — 20% Off Service Fees",
  paragraphs: [
    "This Christmas, get 20% off udoso Digital Marketing service fees for web development, mobile app development, SEO, Google Ads management and Meta Ads management.",
    "The discount applies to udoso Digital Marketing service fees only. Google and Meta ad spend is separate and is not discounted. Your final price is confirmed in writing before work starts.",
  ],
  button: { label: "Claim 20% Off", href: offerHref },
};

/** FAQ questions in the same Title Case as the H2s (content file design fix 7). Answers are exact. */
export const aboutFaqs: FAQ[] = [
  {
    question: "What Is udoso Digital Marketing?",
    answer:
      "udoso Digital Marketing is a digital marketing agency for businesses across the UK. It provides web development, mobile app development, SEO, Google Ads and Meta Ads.",
  },
  {
    question: "Where Does udoso Digital Marketing Work?",
    answer: "udoso Digital Marketing works online with businesses across the UK. Meetings, updates and reports are handled online.",
  },
  {
    question: "How Does Working With udoso Digital Marketing Work?",
    answer:
      "You share your goal, we check your current setup, and you approve a written quote before work starts. After launch, progress is reported in simple language.",
  },
  {
    question: "How Much Does udoso Digital Marketing Charge?",
    answer:
      "Each project is priced after a short check of your needs. Your final price is confirmed in writing before work starts. For ads, ad spend is separate from the management fee.",
  },
  {
    question: "Does udoso Digital Marketing Guarantee Rankings, Leads or Sales?",
    answer:
      "No. No honest agency can guarantee Google rankings, leads or sales. udoso Digital Marketing focuses on clear deliverables, correct setup and simple reporting.",
  },
  {
    question: "Does the Christmas Offer Cover Ad Spend?",
    answer:
      "No. The Christmas offer gives 20% off udoso Digital Marketing service fees only. Google and Meta ad spend is separate and is not discounted.",
  },
];

export const aboutFinalCta = {
  heading: "Ready to Grow Your UK Business Online?",
  text: "Tell us your goal and budget. We will recommend the simplest service for your business and confirm the price in writing.",
  primary: { label: "Get a Quote", href: "/contact/" },
  secondary: { label: "View Services", href: "/services/" },
  aside: {
    title: "20% Off Service Fees",
    text: "udoso Digital Marketing service fees only. Ad spend is separate and is not discounted.",
  },
};
