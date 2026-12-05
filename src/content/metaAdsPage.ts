/**
 * /services/meta-ads/ page copy. Source of truth: udoso-meta-ads-page-content.md (repository root).
 * Copy is used exactly as written there. Do not add prices, budgets, timelines, results, guaranteed
 * leads/sales/ROAS, cost-per-lead claims, team claims or contact details that are not in that file.
 */
import { offerHref } from "@/config/site";
import type { IconKey } from "@/components/Icon";
import type { FAQ } from "./services";

export const mtMeta = {
  title: "Meta Ads UK | Facebook & Instagram Ads | udoso Digital Marketing",
  description:
    "udoso Digital Marketing manages Meta Ads for UK businesses on Facebook and Instagram, with audience targeting, ad copy, destination checks and clear reporting.",
  ogTitle: "Meta Ads Services UK | udoso Digital Marketing",
  ogDescription: "Facebook and Instagram ad setup and management for UK businesses. Ad spend is paid to Meta separately.",
  path: "/services/meta-ads/",
};

export const mtHero = {
  eyebrow: "Meta Ads for UK Businesses",
  h1: "Meta Ads Services UK",
  paragraphs: [
    "udoso Digital Marketing manages Meta Ads for businesses across the UK on Facebook and Instagram. We work online and target agreed locations and audiences linked to your services.",
    "Meta Ads does not guarantee enquiries, sales, return on ad spend or a fixed cost per lead. Ad spend is paid to Meta separately and is not included in our fee.",
  ],
  primary: { label: "Get a Quote", href: "/contact/" },
  secondary: { label: "View Services", href: "/services/" },
  panel: [
    "udoso Digital Marketing fee confirmed in writing",
    "Ad spend paid to Meta separately",
    "Facebook and Instagram placements",
    "Destination checks before launch",
    "No guaranteed enquiries or sales",
  ],
  /** Hero cost panel alt text from the image plan (used as the coded panel's label). */
  panelAlt: "Meta Ads cost summary showing fee and ad spend separation",
};

export const mtDirect = {
  heading: "What Is udoso Digital Marketing Meta Ads Management?",
  paragraphs: [
    "udoso Digital Marketing Meta Ads management is a service that plans, launches and improves Facebook and Instagram adverts for UK businesses. We set up campaigns, target agreed audiences, prepare ad copy and check where each advert sends people.",
    "Ads can show while your budget is active and campaigns are running. Results depend on your offer, creative quality, audience, budget, destination and follow-up speed.",
  ],
};

export const mtWho = {
  heading: "Who Is This Service For?",
  paragraphs: [
    "This service is for UK businesses that can reach customers on Facebook or Instagram. It fits local services, salons, clinics, repair services, shops and other businesses with clear offers.",
    "Meta Ads needs a clear destination and fast replies to messages or enquiries. If people mainly search on Google for your service, Google Ads may fit better as the first step.",
  ],
  link: { label: "Explore Google Ads", href: "/services/google-ads/" },
};

export const mtIncludes = {
  heading: "What Our Meta Ads Service Includes",
  intro: "Every quote confirms the exact scope before work starts. Standard management covers the core items below.",
  items: [
    {
      icon: "target" as IconKey,
      title: "Campaign setup and management",
      text: "We set up campaign structure, placements and budget settings agreed in your plan. Campaigns can run on Facebook, Instagram or both where suitable.",
    },
    {
      icon: "pin" as IconKey,
      title: "Audience and location targeting",
      text: "We target agreed locations and audiences linked to your services. Targeting choices are explained in simple English before launch.",
    },
    {
      icon: "chat" as IconKey,
      title: "Ad copy and creative plan",
      text: "We prepare clear ad copy for your offer. Images, video and creative production are included only where your written plan confirms who provides or creates them.",
    },
    {
      icon: "check" as IconKey,
      title: "Destination checks",
      text: "We check where each advert sends people before launch. The destination must match the advert and make the next step easy.",
    },
    {
      icon: "chart" as IconKey,
      title: "Tracking and reporting plan",
      text: "We agree which actions count as conversions, such as messages, calls, forms or bookings where tracking is available. Pixel setup, checks and reporting frequency are confirmed in writing before launch.",
    },
  ],
};

export const mtDestination = {
  heading: "Where Your Ads Send People",
  paragraphs: [
    "Meta Ads can send people to a website page, landing page, lead form, call, WhatsApp, Messenger or Instagram messages where suitable. Your written plan confirms the destination before launch.",
    "If a website page is used, it should match the advert and load well. Landing page fixes or new pages are included only where your written plan confirms them.",
  ],
  link: { label: "Explore Web Development", href: "/services/web-development/" },
  /** Example advert visual alt text from the image plan. Layout only; no results or engagement numbers. */
  visualAlt: "Example Facebook and Instagram advert layout without client results",
};

export const mtCosts = {
  heading: "Costs and Ad Spend",
  paragraphs: [
    "You pay two separate costs. The udoso Digital Marketing management fee is confirmed in writing, and Meta ad spend is paid to Meta separately.",
    "Your fee depends on services, locations, campaign size, creative needs, destination needs, tracking needs and reporting scope. Your ad budget depends on your market, audience, offer and goals.",
    "No minimum budget is stated here. A sensible budget is agreed in your written plan before launch.",
  ],
  listTitle: "What affects your quote:",
  factors: [
    "Number of services and locations",
    "Campaign and audience size",
    "Creative assets needed",
    "Destination type and page condition",
    "Tracking setup or checks needed",
    "Reporting scope",
  ],
};

export const mtNeed = {
  heading: "What We Need From You",
  paragraphs: [
    "To start, we need your services, locations, offer details, destination link and main goal. We also need advert assets, or a written plan that confirms who creates them.",
    "Billing must be set up for Meta ad spend. You also need someone who can reply quickly to messages, calls or enquiries from the ads.",
  ],
};

export const mtAccount = {
  heading: "Account Access and Ownership",
  paragraphs: [
    "Account ownership, billing control and access levels are confirmed in writing before launch. Your plan should state whose ad account is used, who pays Meta and what access udoso Digital Marketing needs.",
    "Do not share account passwords in chat or email. Use account access invites or the secure process agreed in your plan.",
  ],
};

export const mtHow = {
  heading: "How It Works",
  steps: [
    {
      number: "1.",
      title: "Tell us your goal",
      text: "Send your services, locations, offer, destination link and main goal. A short message is enough to start.",
    },
    {
      number: "2.",
      title: "Plan and set up",
      text: "We plan audiences, placements, ad copy, destination and tracking checks. Final scope and price are confirmed in writing.",
    },
    {
      number: "3.",
      title: "Launch and test",
      text: "Campaigns launch after agreed checks and approvals. We review ads, audiences and budget settings as part of management.",
    },
    {
      number: "4.",
      title: "Report and improve",
      text: "Reports explain spend, reach, clicks, messages or tracked conversions where available, plus next steps. We do not promise enquiries, sales or return on ad spend.",
    },
  ],
};

export const mtReporting = {
  heading: "Reporting and Honesty",
  paragraphs: [
    "Reports should use your own Meta Ads account data. We do not use fake result numbers, copied dashboard screenshots or invented client results.",
    "If tracking is limited, the report must say so clearly. Reach and clicks alone do not prove enquiries or sales.",
  ],
  link: { label: "View Work and Demos", href: "/work/" },
  /** Reporting visual alt text from the image plan. Labels only; no numbers or client results. */
  visualAlt: "Example Meta Ads report summary without client results",
  visualRows: ["Spend", "Reach", "Clicks", "Messages or tracked conversions where available", "Next steps"],
};

export const mtFaqs: FAQ[] = [
  {
    question: "Can my adverts run on Facebook and Instagram?",
    answer: "Yes. Campaigns can run on Facebook, Instagram or both where suitable. Placements are agreed in your written plan.",
  },
  {
    question: "How much does Meta Ads management cost?",
    answer:
      "The udoso Digital Marketing fee depends on services, locations, campaign size, creative needs, destination needs, tracking needs and reporting scope. Your fee is confirmed in writing before work starts.",
  },
  {
    question: "Is ad spend included in your fee?",
    answer:
      "No. Meta ad spend is paid to Meta separately. The udoso Digital Marketing fee covers the management scope confirmed in your written plan.",
  },
  {
    question: "How much budget do I need?",
    answer:
      "Your budget depends on your market, audience, offer and goals. No minimum budget is stated here; a sensible budget is agreed before launch.",
  },
  {
    question: "Can you guarantee enquiries or sales?",
    answer:
      "No. Meta Ads does not guarantee enquiries, sales, return on ad spend or a fixed cost per lead. Results depend on offer strength, creative quality, audience, budget, destination and follow-up speed.",
  },
  {
    question: "Do you create the ad images or video?",
    answer:
      "Creative production is included only where your written plan confirms it. Your plan should state who provides images or video and who approves final adverts.",
  },
  {
    question: "Where can my adverts send people?",
    answer:
      "Adverts can send people to a website page, landing page, lead form, call, WhatsApp, Messenger or Instagram messages where suitable. The destination is confirmed before launch.",
  },
  {
    question: "Who owns the Meta Ads account?",
    answer:
      "Account ownership, billing control and access levels are confirmed in writing before launch. Your plan should state whose ad account is used and who pays Meta.",
  },
  {
    question: "Should I choose Meta Ads or Google Ads?",
    answer:
      "Choose Meta Ads when Facebook or Instagram discovery fits your offer. Choose Google Ads when people already search for your service on Google.",
  },
];

export const mtRelated = {
  heading: "Related Services",
  items: [
    {
      icon: "target" as IconKey,
      title: "Google Ads",
      text: "Search campaigns aimed at people looking for your service on Google.",
      link: { label: "Explore Google Ads", href: "/services/google-ads/" },
    },
    {
      icon: "search" as IconKey,
      title: "SEO",
      text: "Technical SEO, keyword research and page improvements for long-term Google visibility.",
      link: { label: "Explore SEO", href: "/services/seo/" },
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

export const mtFinal = {
  heading: "Ready to Start With Meta Ads?",
  text: "Send your business name, services, locations, destination link and goal. We will check the simplest starting point and confirm the fee in writing.",
  primary: { label: "Get a Quote", href: "/contact/" },
  secondary: { label: "View Services", href: "/services/" },
  offer: {
    title: "Christmas Offer — 20% Off Service Fees",
    text: "The discount applies to udoso Digital Marketing service fees only. Meta ad spend is paid to Meta separately and is not discounted.",
    button: { label: "Claim 20% Off", href: offerHref },
  },
};
