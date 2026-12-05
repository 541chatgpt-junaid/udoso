/**
 * /services/seo/ page copy. Source of truth: udoso-seo-page-content.md (repository root).
 * Copy is used exactly as written there. /services/seo/ is the canonical SEO route;
 * /services/seo-services/ permanently redirects here. Do not add prices, timelines, ranking
 * claims, traffic numbers, results, team claims or contact details that are not in that file.
 */
import { offerHref } from "@/config/site";
import type { IconKey } from "@/components/Icon";
import type { FAQ } from "./services";

export const seoMeta = {
  title: "SEO Services UK | Technical & Local SEO | udoso Digital Marketing",
  description:
    "udoso Digital Marketing provides SEO services for UK businesses, including technical checks, keyword research, page improvements and monthly progress reports.",
  ogTitle: "SEO Services UK | udoso Digital Marketing",
  ogDescription:
    "Technical SEO, keyword research, page improvements and monthly reporting for businesses across the UK.",
  path: "/services/seo/",
};

export const seoHero = {
  eyebrow: "SEO for UK Businesses",
  h1: "SEO Services UK",
  paragraphs: [
    "udoso Digital Marketing provides SEO services for businesses across the UK. We work online and improve your website so Google can understand your services more clearly.",
    "SEO takes time, and no one can guarantee Google rankings, traffic, leads or sales. Our work focuses on technical fixes, useful pages and clear monthly reporting.",
  ],
  primary: { label: "Get a Quote", href: "/contact/" },
  secondary: { label: "View Services", href: "/services/" },
  panel: [
    "Technical SEO checks and fixes",
    "Keyword and competitor research",
    "Service page improvements",
    "Local SEO where relevant",
    "Monthly progress reports",
  ],
  /** Hero SEO panel alt text from the image plan (used as the coded panel's label). */
  panelAlt: "SEO checklist for technical fixes and page improvements",
};

export const seoDirect = {
  heading: "What Is udoso Digital Marketing SEO?",
  paragraphs: [
    "udoso Digital Marketing SEO is a service that helps UK businesses improve how their websites appear on Google. We check technical issues, research the searches customers use and improve key service pages.",
    "The goal is stronger visibility for relevant searches over time. Results depend on your market, competition, website quality and the work completed.",
  ],
  processAlt: "SEO steps from audit to monthly reporting",
};

export const seoWho = {
  heading: "Who Is This Service For?",
  paragraphs: [
    "This service is for UK businesses with a website that needs better Google visibility. It fits service businesses, local businesses and companies whose customers search before they enquire.",
    "If your website is missing, very slow or hard to use, web development may need to come first. We will tell you if the website needs fixing before SEO work can help.",
  ],
  link: { label: "Explore Web Development", href: "/services/web-development/" },
};

export const seoIncludes = {
  heading: "What Our SEO Service Includes",
  intro:
    "Every SEO quote confirms the exact scope before work starts. The standard service covers the core items below.",
  items: [
    {
      icon: "code" as IconKey,
      title: "Technical SEO checks and fixes",
      text: "We check issues that can stop Google from reading your pages correctly. Fixes may include indexing problems, broken links, duplicate pages and basic speed issues found in the audit.",
    },
    {
      icon: "search" as IconKey,
      title: "Keyword and competitor research",
      text: "We research the searches your customers use and review competing pages. This helps us choose service pages and topics with clear search intent.",
    },
    {
      icon: "layers" as IconKey,
      title: "On-page improvements",
      text: "We improve page titles, meta descriptions, headings and internal links on key pages. Content edits focus on clarity, relevance and simple customer language.",
    },
    {
      icon: "clipboard" as IconKey,
      title: "Service page improvements",
      text: "We improve existing service pages so each page explains one clear service. New content writing is included only where your written plan confirms it.",
    },
    {
      icon: "chart" as IconKey,
      title: "Monthly progress reports",
      text: "Monthly reports explain work completed, key visibility changes and next steps. Reports use your own website data where access is available.",
    },
  ],
};

export const seoLocal = {
  heading: "Local SEO for UK Businesses",
  paragraphs: [
    "Local SEO helps customers find your business for location-based searches. We improve service and location signals only for areas your business really serves.",
    "Google Business Profile improvements are included only where access and scope are agreed in your plan. We do not create thin location pages or claim offices you do not have.",
  ],
  link: { label: "SEO for Dudley businesses", href: "/seo-agency-dudley/" },
};

export const seoNeed = {
  heading: "What We Need From You",
  paragraphs: [
    "To start SEO work, we need your website link, services, locations and main goal. Website access helps us apply fixes, and Google Search Console or Analytics access helps us measure progress where available.",
    "You also need to approve important page changes. If access is not available, tell us before the quote so the reporting scope is clear.",
  ],
};

export const seoPricing = {
  heading: "How SEO Pricing Works",
  paragraphs: [
    "Your price depends on website size, technical issues, competition, content needs and local scope. A small service website needs less work than a large website with many locations or services.",
    "Your final price is confirmed in writing before work starts. The quote explains whether the work is one-off setup, monthly SEO or both.",
  ],
  costGuide: { label: "Read our guide: How much does SEO cost in the UK?", href: "/blog/how-much-does-seo-cost-uk/" },
  listTitle: "What affects your quote:",
  factors: [
    "Website size and technical condition",
    "Number of services and locations",
    "Competition for target searches",
    "Content improvements needed",
    "Local SEO and Google Business Profile scope",
    "Reporting and access available",
  ],
};

export const seoHow = {
  heading: "How It Works",
  steps: [
    {
      number: "1.",
      title: "Tell us your goal",
      short: "Goal",
      icon: "chat" as IconKey,
      text: "Send your website link, services, locations and what you want to improve. A short message is enough to start.",
    },
    {
      number: "2.",
      title: "Audit and plan",
      short: "Audit",
      icon: "search" as IconKey,
      text: "We check technical issues, key pages and target searches. Then we confirm the scope and final price in writing.",
    },
    {
      number: "3.",
      title: "Fix and improve",
      short: "Improve",
      icon: "code" as IconKey,
      text: "We apply the agreed technical fixes and page improvements. Important changes are approved through the process agreed in your plan.",
    },
    {
      number: "4.",
      title: "Report and next steps",
      short: "Report",
      icon: "chart" as IconKey,
      text: "Monthly reports explain work completed, key changes and next steps. We do not promise rankings or enquiries.",
    },
  ],
};

export const seoReporting = {
  heading: "Reporting and Honesty",
  paragraphs: [
    "SEO reports should show work completed and progress from your own website data where access is available. We do not use fake traffic numbers, copied dashboard screenshots or invented results.",
    "Link building is not included unless your written plan confirms it. If link building is agreed, the scope and reporting method must be explained before work starts.",
  ],
  link: { label: "View Work and Demos", href: "/work/" },
  /** Reporting visual alt text from the image plan. Labels only; no numbers or client results. */
  visualAlt: "Example SEO report summary without client results",
  visualRows: ["Work completed", "Key visibility changes", "Next steps"],
};

export const seoFaqs: FAQ[] = [
  {
    question: "How much do SEO services cost?",
    answer:
      "The price depends on website size, technical issues, competition, content needs and local scope. Your final price is confirmed in writing before work starts.",
  },
  {
    question: "How long does SEO take?",
    answer:
      "SEO takes time, and results depend on your market, competition and website quality. We agree the first work scope in writing and report progress monthly.",
  },
  {
    question: "Can you guarantee Google rankings?",
    answer:
      "No. No honest agency can guarantee Google rankings, traffic, leads or sales. We improve technical setup, page quality and relevance, then report progress clearly.",
  },
  {
    question: "What is included in udoso Digital Marketing SEO?",
    answer:
      "Standard scope includes technical checks, keyword research, on-page improvements, service page improvements and monthly reports. Your written plan confirms the exact scope.",
  },
  {
    question: "Do you provide local SEO?",
    answer:
      "Yes, where local search fits your business. We improve service and location signals for areas you really serve. Google Business Profile work is included only where access and scope are agreed.",
  },
  {
    question: "What do you need from me to start?",
    answer:
      "We need your website link, services, locations and goal. Website access, Search Console access and Analytics access help us apply and measure work where available.",
  },
  {
    question: "Is link building included?",
    answer:
      "Link building is not included unless your written plan confirms it. If it is agreed, the scope and reporting method are explained before work starts.",
  },
  {
    question: "Should I choose SEO or Google Ads first?",
    answer:
      "Choose SEO for long-term Google visibility that builds over time. Choose Google Ads when you want search visibility while ads are running and your budget allows it.",
  },
];

export const seoRelated = {
  heading: "Related Services",
  items: [
    {
      icon: "code" as IconKey,
      title: "Web Development",
      text: "Mobile-friendly business websites and landing pages with clear contact options.",
      link: { label: "Explore Web Development", href: "/services/web-development/" },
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
    {
      icon: "phone" as IconKey,
      title: "Mobile App Development",
      text: "Simple iOS and Android apps for booking, ordering and customer contact.",
      link: { label: "Explore Mobile App Development", href: "/services/mobile-app-development/" },
    },
  ],
};

export const seoFinal = {
  heading: "Ready to Start With SEO?",
  text: "Send your website link, services and locations. We will check the simplest SEO starting point and confirm the price in writing.",
  primary: { label: "Get a Quote", href: "/contact/" },
  secondary: { label: "View Services", href: "/services/" },
  offer: {
    title: "Christmas Offer — 20% Off Service Fees",
    text: "The discount applies to udoso Digital Marketing service fees only. Google and Meta ad spend is separate and is not discounted.",
    button: { label: "Claim 20% Off", href: offerHref },
  },
};
