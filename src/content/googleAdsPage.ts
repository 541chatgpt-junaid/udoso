/**
 * /services/google-ads/ page copy. Source of truth: udoso-google-ads-page-content.md (repository root).
 * Copy is used exactly as written there. Do not add prices, budgets, timelines, results, guaranteed
 * leads/sales/ROAS, cost-per-lead claims, team claims or contact details that are not in that file.
 */
import { offerHref } from "@/config/site";
import type { IconKey } from "@/components/Icon";
import type { FAQ } from "./services";

export const gaMeta = {
  title: "Google Ads Services UK | udoso Digital Marketing",
  description:
    "udoso Digital Marketing manages Google Ads Search campaigns for UK businesses, with keyword research, ad copy, landing page checks and clear reporting.",
  ogTitle: "Google Ads Services UK | udoso Digital Marketing",
  ogDescription: "Google Search campaign setup and management for UK businesses. Ad spend is paid to Google separately.",
  path: "/services/google-ads/",
};

export const gaHero = {
  eyebrow: "Google Ads for UK Businesses",
  h1: "Google Ads Services UK",
  paragraphs: [
    "udoso Digital Marketing manages Google Ads Search campaigns for businesses across the UK. We work online and target searches linked to your services and agreed locations.",
    "Google Ads does not guarantee enquiries, sales, return on ad spend or a fixed cost per lead. Ad spend is paid to Google separately and is not included in our fee.",
  ],
  primary: { label: "Get a Quote", href: "/contact/" },
  secondary: { label: "View Services", href: "/services/" },
  panel: [
    "udoso Digital Marketing fee confirmed in writing",
    "Ad spend paid to Google separately",
    "Keyword research and ad copy",
    "Landing page checks before launch",
    "No guaranteed enquiries or sales",
  ],
  /** Hero cost panel alt text from the image plan (used as the coded panel's label). */
  panelAlt: "Google Ads cost summary showing fee and ad spend separation",
};

export const gaDirect = {
  heading: "What Is udoso Digital Marketing Google Ads Management?",
  paragraphs: [
    "udoso Digital Marketing Google Ads management is a service that plans, launches and improves Google Search campaigns for UK businesses. We research keywords, write ad copy, check landing pages and review campaign data.",
    "Ads can show while your budget is active and campaigns are running. Results depend on your market, competition, budget, website quality and the searches you target.",
  ],
};

export const gaWho = {
  heading: "Who Is This Service For?",
  paragraphs: [
    "This service is for UK businesses whose customers search on Google before they enquire. It fits local services, trades, clinics, repair services and other businesses with clear service searches.",
    "Google Ads works best when the landing page matches the ad and makes contact easy. If your page is slow, unclear or hard to use, fix the page before spending on ads.",
  ],
  link: { label: "Explore Web Development", href: "/services/web-development/" },
};

export const gaIncludes = {
  heading: "What Our Google Ads Service Includes",
  intro: "Every quote confirms the exact scope before work starts. Standard management covers the core items below.",
  items: [
    {
      icon: "search" as IconKey,
      title: "Keyword research",
      text: "We research searches linked to your services and locations. Negative keywords help reduce clicks from searches that do not fit your service.",
    },
    {
      icon: "chat" as IconKey,
      title: "Ad copy",
      text: "We write clear ad headlines and descriptions for your services. Final copy follows the approval process agreed in your plan.",
    },
    {
      icon: "target" as IconKey,
      title: "Campaign setup",
      text: "We set up campaign structure, location targeting and budget settings agreed in your plan. Location settings target agreed areas and should be checked in the account before launch.",
    },
    {
      icon: "layers" as IconKey,
      title: "Landing page checks",
      text: "We check that the landing page matches the ad, loads well and makes contact easy. Landing page fixes or new pages are included only where your written plan confirms them.",
    },
    {
      icon: "chart" as IconKey,
      title: "Tracking and reporting plan",
      text: "We agree which actions count as conversions, such as calls, forms or bookings where tracking is available. Tracking setup, checks and reporting frequency are confirmed in writing before launch.",
    },
  ],
};

export const gaLanding = {
  heading: "Landing Page Requirements",
  paragraphs: [
    "A Google Ads landing page should match the search and the ad. It should load quickly, explain the service clearly and make calling or messaging easy.",
    "If the page does not fit the ad, ads can waste budget. We will tell you if page fixes should come before launch.",
  ],
  link: { label: "Explore Web Development", href: "/services/web-development/" },
  /** Campaign planning visual alt text from the image plan. Checklist labels only. */
  visualAlt: "Google Ads keyword and landing page planning checklist",
  checklist: ["Keyword research", "Ad copy", "Landing page checks", "Tracking and reporting plan"],
};

export const gaCosts = {
  heading: "Costs and Ad Spend",
  paragraphs: [
    "You pay two separate costs. The udoso Digital Marketing management fee is confirmed in writing, and Google ad spend is paid to Google separately.",
    "Your fee depends on services, locations, campaign size, landing page needs, tracking needs and reporting scope. Your ad budget depends on your market, competition, service area and goals.",
    "No minimum budget is stated here. A sensible budget is agreed in your written plan before launch.",
  ],
  costGuide: { label: "Read our guide: How much does Google Ads cost in the UK?", href: "/blog/google-ads-cost-uk/" },
  listTitle: "What affects your quote:",
  factors: [
    "Number of services and locations",
    "Competition for target searches",
    "Landing page condition",
    "Tracking setup or checks needed",
    "Reporting scope",
    "Setup work versus monthly management",
  ],
};

export const gaNeed = {
  heading: "What We Need From You",
  paragraphs: [
    "To start, we need your services, locations, website link, landing pages and main goal. We also need access to your Google Ads account, or we agree the account setup route in writing.",
    "Billing must be set up for Google ad spend. You also need to approve ad copy, budget settings and important campaign changes through the agreed process.",
  ],
};

export const gaAccount = {
  heading: "Account Access and Ownership",
  paragraphs: [
    "Account ownership, billing control and access levels are confirmed in writing before launch. Your plan should state who owns the account, who pays Google and what access udoso Digital Marketing needs.",
    "Do not share account passwords in chat or email. Use account access invites or the secure process agreed in your plan.",
  ],
};

export const gaHow = {
  heading: "How It Works",
  steps: [
    {
      number: "1.",
      title: "Tell us your goal",
      text: "Send your services, locations, website link and main goal. A short message is enough to start.",
    },
    {
      number: "2.",
      title: "Research and plan",
      text: "We research keywords, check landing pages and agree tracking, budget settings and final price in writing.",
    },
    {
      number: "3.",
      title: "Launch and manage",
      text: "Campaigns launch after the agreed checks and approvals. We review search terms, ads and budget settings as part of management.",
    },
    {
      number: "4.",
      title: "Report and improve",
      text: "Reports explain spend, clicks, tracked conversions where available and next steps. We do not promise enquiries, sales or return on ad spend.",
    },
  ],
};

export const gaReporting = {
  heading: "Reporting and Honesty",
  paragraphs: [
    "Reports should use your own Google Ads account data. We do not use fake result numbers, copied dashboard screenshots or invented client results.",
    "If tracking is limited, the report must say so clearly. Clicks alone do not prove enquiries or sales.",
  ],
  link: { label: "View Work and Demos", href: "/work/" },
  /** Reporting visual alt text from the image plan. Labels only; no numbers or client results. */
  visualAlt: "Example Google Ads report summary without client results",
  visualRows: ["Spend", "Clicks", "Tracked conversions where available", "Next steps"],
};

export const gaFaqs: FAQ[] = [
  {
    question: "How much does Google Ads management cost?",
    answer:
      "The udoso Digital Marketing fee depends on services, locations, campaign size, landing page needs, tracking needs and reporting scope. Your fee is confirmed in writing before work starts.",
  },
  {
    question: "Is ad spend included in your fee?",
    answer:
      "No. Google ad spend is paid to Google separately. The udoso Digital Marketing fee covers the management scope confirmed in your written plan.",
  },
  {
    question: "How much budget do I need?",
    answer:
      "Your budget depends on your service, area, competition and goals. No minimum budget is stated here; a sensible budget is agreed before launch.",
  },
  {
    question: "Can you guarantee enquiries or sales?",
    answer:
      "No. Google Ads does not guarantee enquiries, sales, return on ad spend or a fixed cost per lead. Results depend on market demand, competition, budget and website quality.",
  },
  {
    question: "Can I show ads only in my local area?",
    answer:
      "Campaigns can target agreed cities, regions or service areas. Location settings should be checked in the account before launch.",
  },
  {
    question: "Do I need a landing page?",
    answer:
      "Yes. The landing page should match the ad, load well and make contact easy. Page fixes or new pages are included only where your written plan confirms them.",
  },
  {
    question: "Is conversion tracking included?",
    answer:
      "Tracking setup, checks and reporting frequency are confirmed in writing before launch. Your plan should state which actions count as conversions and what access is needed.",
  },
  {
    question: "Who owns the Google Ads account?",
    answer:
      "Account ownership, billing control and access levels are confirmed in writing before launch. Your plan should state who owns the account and who pays Google.",
  },
  {
    question: "Should I choose Google Ads or Meta Ads?",
    answer:
      "Choose Google Ads when people already search for your service. Choose Meta Ads when Facebook or Instagram discovery fits your offer better.",
  },
];

export const gaRelated = {
  heading: "Related Services",
  items: [
    {
      icon: "search" as IconKey,
      title: "SEO",
      text: "Technical SEO, keyword research and page improvements for long-term Google visibility.",
      link: { label: "Explore SEO", href: "/services/seo/" },
    },
    {
      icon: "megaphone" as IconKey,
      title: "Meta Ads",
      text: "Facebook and Instagram adverts aimed at enquiries, calls and website visits.",
      link: { label: "Explore Meta Ads", href: "/services/meta-ads/" },
    },
    {
      icon: "code" as IconKey,
      title: "Web Development",
      text: "Mobile-friendly business websites and landing pages with clear contact options.",
      link: { label: "Explore Web Development", href: "/services/web-development/" },
    },
    {
      icon: "phone" as IconKey,
      title: "Mobile App Development",
      text: "Simple iOS and Android apps for booking, ordering and customer contact.",
      link: { label: "Explore Mobile App Development", href: "/services/mobile-app-development/" },
    },
  ],
};

export const gaFinal = {
  heading: "Ready to Start With Google Ads?",
  text: "Send your services, locations, website link and goal. We will check the simplest starting point and confirm the fee in writing.",
  primary: { label: "Get a Quote", href: "/contact/" },
  secondary: { label: "View Services", href: "/services/" },
  offer: {
    title: "Christmas Offer — 20% Off Service Fees",
    text: "The discount applies to udoso Digital Marketing service fees only. Google ad spend is paid to Google separately and is not discounted.",
    button: { label: "Claim 20% Off", href: offerHref },
  },
};
