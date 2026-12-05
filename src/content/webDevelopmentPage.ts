/**
 * /services/web-development/ page copy. Source of truth: udoso-web-development-page-content.md
 * (repository root). Copy is used exactly as written there. Do not add prices, timelines, reviews,
 * ratings, client counts, results, team claims or contact details that are not in that file.
 *
 * SEO links: the content file lists /services/seo-services/, which is only a permanent redirect.
 * The working canonical SEO route is /services/seo/, so this page links there directly.
 */
import { offerHref } from "@/config/site";
import type { IconKey } from "@/components/Icon";
import type { FAQ } from "./services";

const SEO_ROUTE = "/services/seo/";

export const wdMeta = {
  title: "Web Development Services UK | udoso Digital Marketing",
  description:
    "udoso Digital Marketing builds mobile-friendly business websites and landing pages for UK businesses, with clear service pages, contact buttons and basic on-page SEO setup.",
  ogTitle: "Web Development Services UK | udoso Digital Marketing",
  ogDescription:
    "Business websites and landing pages for UK businesses, built with clear pages, easy contact options and basic on-page SEO setup.",
  path: "/services/web-development/",
};

export const wdHero = {
  eyebrow: "Web Development for UK Businesses",
  h1: "Web Development Services UK",
  paragraphs: [
    "udoso Digital Marketing builds mobile-friendly business websites and landing pages for businesses across the UK. We work online, with clear scope and a written quote before work starts.",
    "Your website will explain your services clearly and make it easy for visitors to call, message or send an enquiry.",
  ],
  primary: { label: "Get a Quote", href: "/contact/" },
  secondary: { label: "View Website Demos", href: "/work/" },
  panel: [
    "Business websites and landing pages",
    "Mobile-friendly design",
    "Call and contact buttons",
    "Basic on-page SEO setup",
    "Final price confirmed in writing",
  ],
  /** Hero website panel alt text from the image plan (used for the coded panel). */
  panelAlt: "Business website layout on laptop and mobile phone",
};

export const wdDirect = {
  heading: "What Is udoso Digital Marketing Web Development?",
  paragraphs: [
    "udoso Digital Marketing web development is a service for UK businesses that need a new website, a redesign or a landing page. We plan the pages, design the layout and build the website around your services and contact goals.",
    "The service focuses on clear pages, mobile-friendly design and simple contact options. Ongoing SEO, Google Ads and Meta Ads are separate services unless your written quote includes them.",
  ],
  /** Process visual alt text from the image plan. */
  processAlt: "Website build steps from goal to launch",
};

export const wdWho = {
  heading: "Who Is This Service For?",
  paragraphs: [
    "This service is for UK businesses with no website, an old website or a website that does not explain their services clearly. It also fits businesses that need a landing page for adverts or a specific service.",
    "You do not need technical knowledge to start. Send your business name, location, services and goal, and we will recommend the simplest website scope.",
  ],
};

export const wdTypes = {
  heading: "Website Types We Build",
  items: [
    {
      icon: "layers" as IconKey,
      title: "Business websites",
      text: "A business website explains who you are, what you offer and how customers can contact you. It usually includes home, services, about and contact pages.",
    },
    {
      icon: "target" as IconKey,
      title: "Landing pages",
      text: "A landing page focuses on one service or one offer. It is useful when visitors come from Google Ads, Meta Ads or a specific campaign.",
    },
    {
      icon: "code" as IconKey,
      title: "Website redesigns",
      text: "A redesign improves an existing website that looks old, loads poorly or is hard to use. We review the current site first and quote for the changes needed.",
    },
    {
      icon: "clipboard" as IconKey,
      title: "Service websites",
      text: "A service website gives each main service a clear page. This helps visitors find the right service and helps Google understand what the business offers.",
    },
  ],
};

export const wdIncludes = {
  heading: "What Our Web Development Service Includes",
  intro:
    "Every website quote confirms the exact pages and features before work starts. The standard service scope covers the core items below.",
  items: [
    {
      icon: "phone" as IconKey,
      title: "Mobile-friendly design",
      text: "Your website is designed to work clearly on phones, tablets and desktop screens. Text, buttons and contact options stay easy to use on small screens.",
    },
    {
      icon: "layers" as IconKey,
      title: "Clear service pages",
      text: "Each main service gets clear wording, a simple heading structure and a contact path. Visitors should understand the offer without searching through long text.",
    },
    {
      icon: "call" as IconKey,
      title: "Call and contact buttons",
      text: "We add clear call and contact options in the places visitors expect them. Contact forms and message buttons are confirmed in the quote scope.",
    },
    {
      icon: "search" as IconKey,
      title: "Basic on-page SEO setup",
      text: "Basic setup covers page titles, meta descriptions and clear heading structure. Ongoing keyword work, content growth and ranking work belong to the separate SEO service.",
      link: { label: "Explore SEO Services", href: SEO_ROUTE },
    },
    {
      icon: "check" as IconKey,
      title: "Launch checks",
      text: "Before launch, we check page links, contact buttons and mobile layout. Any post-launch changes are handled under the support scope agreed in writing.",
    },
  ],
};

export const wdNeed = {
  heading: "What We Need From You",
  paragraphs: [
    "To quote and build your website, we need your business name, location, services and main goal. A logo, photos and service details help us build faster and more accurately.",
    "If you already have a website or domain, share the link and confirm who can approve changes. If text or photos are missing, tell us before the quote so the scope is clear.",
  ],
};

export const wdPricing = {
  heading: "How Web Development Pricing Works",
  paragraphs: [
    "Your price depends on the number of pages, features, content readiness and design needs. A simple landing page costs less work than a multi-service website with extra features.",
    "Your final price is confirmed in writing before work starts. The quote explains what is included, what is not included and what happens after launch.",
  ],
  listTitle: "What affects your quote:",
  factors: [
    "Number of pages and service sections",
    "Landing page or full website scope",
    "Contact forms and special features",
    "Text, photos and logo readiness",
    "Redesign work on an existing website",
    "Support needed after launch",
  ],
};

export const wdHow = {
  heading: "How It Works",
  steps: [
    {
      number: "1.",
      title: "Tell us your goal",
      short: "Goal",
      icon: "chat" as IconKey,
      text: "Send your business name, location, services and what the website must do. A short message is enough to start.",
    },
    {
      number: "2.",
      title: "Plan and price",
      short: "Plan",
      icon: "clipboard" as IconKey,
      text: "We confirm the pages, features and content needed. You receive a written quote before work starts.",
    },
    {
      number: "3.",
      title: "Design and build",
      short: "Build",
      icon: "code" as IconKey,
      text: "We design and build the website around your services and contact goals. You review the agreed pages before launch.",
    },
    {
      number: "4.",
      title: "Launch and hand over",
      short: "Launch",
      icon: "check" as IconKey,
      text: "We check links, contact buttons and mobile layout before launch. Ongoing changes and improvements are agreed separately unless your quote includes support.",
    },
  ],
};

/** Demo URLs were opened and confirmed to load (HTTP 200) before linking. Screenshots are real captures. */
export const wdDemos = {
  heading: "See Website Demos",
  intro:
    "Demo websites show design and structure before a final website is built. Demos are labelled clearly and are not presented as paid client results.",
  items: [
    {
      name: "Swift Recovery Service",
      text: "Car recovery website demo with clear service and contact sections.",
      url: "https://swift-recovery-service-phi.vercel.app/",
      screenshot: "/images/demos/swift-recovery-service.webp",
    },
    {
      name: "YM Cars Ltd",
      text: "Car rental and sales website demo with vehicle and enquiry sections.",
      url: "https://ym-cars-ltd.vercel.app/",
      screenshot: "/images/demos/ym-cars-ltd.webp",
    },
    {
      name: "RS Performance Derby",
      text: "ECU remapping website demo with service and booking enquiry sections.",
      url: "https://rs-performance-derby.vercel.app/",
      screenshot: "/images/demos/rs-performance-derby.webp",
    },
  ],
  badge: "Demo Website",
  cardLink: "View Demo",
  button: { label: "View Work and Demos", href: "/work/" },
};

export const wdAfter = {
  heading: "After Your Website Launches",
  paragraphs: [
    "After launch, your website should stay accurate and easy to contact from. Tell us if services, prices, opening hours or contact details change.",
    "Ongoing SEO, advert management and page improvements are separate services unless your written quote includes them. This keeps the website scope and ongoing marketing scope clear.",
  ],
};

export const wdFaqs: FAQ[] = [
  {
    question: "How much does a business website cost?",
    answer:
      "The price depends on pages, features, content readiness and design needs. Your final price is confirmed in writing before work starts, with inclusions and exclusions explained in the quote.",
  },
  {
    question: "How long will my website take?",
    answer:
      "The timeline is agreed in writing after the scope is confirmed. It depends on page count, features, content readiness and approval speed, so we do not publish one fixed time for every website.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Yes. Send your current website link and tell us what is not working. We will review the site and quote for a redesign, rebuild or smaller improvement scope.",
  },
  {
    question: "Who writes the website text and provides photos?",
    answer:
      "You can provide your logo, text, photos and service details if you have them. If items are missing, tell us before the quote so the scope and responsibilities are clear.",
  },
  {
    question: "Do you provide domain and hosting?",
    answer:
      "Domain and hosting arrangements are confirmed in your written quote. Do not assume they are included until the quote states the domain, hosting and renewal responsibilities clearly.",
  },
  {
    question: "Can I edit the website myself after launch?",
    answer:
      "Editing access depends on the website setup agreed in your quote. Before launch, we confirm what you can update yourself and what needs developer help.",
  },
  {
    question: "Is SEO included with a new website?",
    answer:
      "Basic on-page SEO setup is included in the standard scope. Ongoing SEO work, such as keyword research, content growth and monthly reporting, is a separate SEO service.",
  },
  {
    question: "What support do I get after launch?",
    answer:
      "Launch checks cover links, contact buttons and mobile layout. Ongoing updates, improvements and marketing support are agreed separately unless your written quote includes them.",
  },
];

export const wdRelated = {
  heading: "Related Services",
  items: [
    {
      icon: "search" as IconKey,
      title: "SEO Services",
      text: "Technical fixes, page improvements and reporting to help you appear on Google.",
      link: { label: "Explore SEO Services", href: SEO_ROUTE },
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

export const wdFinal = {
  heading: "Ready to Build Your Business Website?",
  text: "Send your business name, location and goal. We will recommend the simplest website scope and confirm the price in writing.",
  primary: { label: "Get a Quote", href: "/contact/" },
  secondary: { label: "View Website Demos", href: "/work/" },
  offer: {
    title: "Christmas Offer — 20% Off Service Fees",
    text: "The discount applies to udoso Digital Marketing service fees only. Google and Meta ad spend is separate and is not discounted.",
    button: { label: "Claim 20% Off", href: offerHref },
  },
};
