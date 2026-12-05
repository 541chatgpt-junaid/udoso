/**
 * /services/ page copy. Source of truth: udoso-services-page-content.md (repository root).
 * Copy is used exactly as written there. Do not add prices, reviews, ratings, client counts,
 * results or contact details that are not in that file.
 */
import { offerHref } from "@/config/site";
import type { IconKey } from "@/components/Icon";
import type { FAQ } from "./services";

export const servicesMeta = {
  title: "Digital Marketing Services UK | udoso Digital Marketing",
  description:
    "Explore udoso digital marketing services for UK businesses: web development, mobile apps, SEO, Google Ads and Meta Ads. Compare services and get a clear quote.",
  ogTitle: "Digital Marketing Services UK | udoso Digital Marketing",
  ogDescription: "Web development, mobile apps, SEO, Google Ads and Meta Ads for businesses across the UK.",
};

export const hero = {
  eyebrow: "Digital Marketing Services",
  h1: "Digital Marketing Services UK",
  paragraphs: [
    "udoso Digital Marketing provides web development, mobile app development, SEO, Google Ads and Meta Ads for businesses across the UK.",
    "Choose one service or combine services in one clear plan. Start with the service that matches your goal, budget and timeline.",
  ],
  primary: { label: "Get a Quote", href: "/contact/" },
  secondary: { label: "Compare Services", href: "#compare-services" },
};

export const directAnswers: { question: string; paragraphs: string[] }[] = [
  {
    question: "What services does udoso Digital Marketing offer?",
    paragraphs: [
      "udoso Digital Marketing offers five services for UK businesses: web development, mobile app development, SEO, Google Ads and Meta Ads.",
      "Each service can work on its own. Services can also be combined when a business needs a website, search visibility and adverts in one plan.",
    ],
  },
  {
    question: "Which digital marketing service should you choose first?",
    paragraphs: [
      "Choose web development if your website is missing, slow or hard to use. Choose SEO for long-term Google visibility, Google Ads for search traffic while ads run, and Meta Ads to reach people on Facebook and Instagram.",
      "Choose mobile app development when customers need booking, ordering or account features on their phones. If you are not sure, ask for a quote and we will recommend the simplest starting service.",
    ],
  },
];

export type ServiceSection = {
  id: string;
  indexLabel: string;
  heading: string;
  paragraphs: string[];
  includes: string[];
  bestFor: string;
  link: { label: string; href: string };
  /** Service page URL used in ItemList schema (the canonical page). */
  canonicalPath: string;
  icon: IconKey;
  visual: { fileName: string; alt: string; width: number; height: number };
};

export const serviceSections: ServiceSection[] = [
  {
    id: "web-development",
    indexLabel: "Web Development",
    heading: "Web Development for UK Businesses",
    paragraphs: [
      "Web development is for businesses that need a new website or a better website. We build fast, mobile-friendly websites with clear service pages and easy contact options.",
      "Your website should explain what you do, where you work and how customers can contact you. We keep the design simple so visitors can act without confusion.",
    ],
    includes: [
      "Business websites and landing pages",
      "Mobile-friendly, fast-loading design",
      "Call and contact buttons",
      "Basic on-page SEO setup",
    ],
    bestFor: "new businesses, service businesses and businesses with an old or slow website.",
    link: { label: "Explore Web Development", href: "/services/web-development/" },
    canonicalPath: "/services/web-development/",
    icon: "code",
    visual: {
      fileName: "web-development-services-uk.webp",
      alt: "Website design layout on a laptop and mobile phone",
      width: 1200,
      height: 800,
    },
  },
  {
    id: "mobile-app-development",
    indexLabel: "Mobile App Development",
    heading: "Mobile App Development for iOS and Android",
    paragraphs: [
      "Mobile app development is for businesses whose customers need mobile booking, ordering or account features. We design simple apps that focus on the actions customers use most.",
      "The app should be easy to open, easy to understand and quick to use. We plan the main screens first, then build the app around your business process.",
    ],
    includes: [
      "iOS and Android app development",
      "Simple, clear app design",
      "Booking, ordering and contact features",
      "App launch support",
    ],
    bestFor: "businesses with repeat customers, bookings, orders or member accounts.",
    link: { label: "Explore Mobile App Development", href: "/services/mobile-app-development/" },
    canonicalPath: "/services/mobile-app-development/",
    icon: "phone",
    visual: {
      fileName: "mobile-app-development-uk.webp",
      alt: "Mobile app screens for booking and customer contact",
      width: 1200,
      height: 800,
    },
  },
  {
    id: "seo",
    indexLabel: "SEO",
    heading: "SEO Services for Google Visibility",
    paragraphs: [
      "SEO helps your business appear on Google when people search for your services. We improve technical setup, page content and local search signals where they fit your real service area.",
      "SEO takes time, and no honest agency can guarantee a ranking. Our work focuses on clear pages, useful content and monthly reporting so you can see what was done.",
    ],
    includes: [
      "Technical SEO checks and fixes",
      "Keyword and competitor research",
      "Service and location page optimisation",
      "Monthly progress reports",
    ],
    bestFor: "businesses that want long-term visibility from Google searches.",
    // /services/seo-services/ permanently redirects to the existing SEO page at /services/seo/.
    link: { label: "Explore SEO Services", href: "/services/seo-services/" },
    canonicalPath: "/services/seo/",
    icon: "search",
    visual: {
      fileName: "seo-services-uk.webp",
      alt: "SEO page structure and search visibility planning",
      width: 1200,
      height: 800,
    },
  },
  {
    id: "google-ads",
    indexLabel: "Google Ads",
    heading: "Google Ads Management for Search Leads",
    paragraphs: [
      "Google Ads helps your business appear when people search on Google for a service. We set up and manage campaigns around the right searches, locations and budget.",
      "We track calls, forms and other agreed actions where tracking is available. Your ad spend is separate from our management fee and is paid to Google.",
    ],
    includes: [
      "Search campaign setup and management",
      "Keyword and ad copy testing",
      "Location and budget targeting",
      "Conversion tracking and reporting",
    ],
    bestFor: "businesses that want search visibility while ads are running.",
    link: { label: "Explore Google Ads", href: "/services/google-ads/" },
    canonicalPath: "/services/google-ads/",
    icon: "target",
    visual: {
      fileName: "google-ads-management-uk.webp",
      alt: "Google Ads campaign planning on a laptop screen",
      width: 1200,
      height: 800,
    },
  },
  {
    id: "meta-ads",
    indexLabel: "Meta Ads",
    heading: "Meta Ads Management for Facebook and Instagram",
    paragraphs: [
      "Meta Ads help your business reach people on Facebook and Instagram. We plan audiences, adverts and landing actions around one clear goal, such as leads, calls or website visits.",
      "We test advert copy and creative to learn what gets the best response for the budget. Your ad spend is separate from our management fee and is paid to Meta.",
    ],
    includes: [
      "Facebook and Instagram ad campaigns",
      "Audience research and targeting",
      "Ad creative and copy testing",
      "Lead tracking and reporting",
    ],
    bestFor: "businesses that want to reach new customers before they search on Google.",
    link: { label: "Explore Meta Ads", href: "/services/meta-ads/" },
    canonicalPath: "/services/meta-ads/",
    icon: "megaphone",
    visual: {
      fileName: "meta-ads-management-uk.webp",
      alt: "Facebook and Instagram advert planning on a mobile phone",
      width: 1200,
      height: 800,
    },
  },
];

export const compare = {
  heading: "Which Service Is Right for Your Business?",
  rows: [
    { goal: "You need a new website or a better website", service: "Web Development", anchor: "#web-development" },
    { goal: "Your customers need booking, ordering or accounts on mobile", service: "Mobile App Development", anchor: "#mobile-app-development" },
    { goal: "You want long-term visibility from Google searches", service: "SEO", anchor: "#seo" },
    { goal: "You want search visibility while ads are running", service: "Google Ads", anchor: "#google-ads" },
    { goal: "You want to reach customers on Facebook and Instagram", service: "Meta Ads", anchor: "#meta-ads" },
  ],
  note: "Not sure where to start? Tell us your goal and budget. We will recommend the simplest service that fits your business.",
};

export const combine = {
  heading: "Combine Services in One Plan",
  paragraphs: [
    "Many businesses need more than one service. A website can support SEO, Google Ads and Meta Ads by giving every visitor a clear page to land on.",
    "You can start with one service and add another later. We will explain what each service does, what it costs and what happens next before work starts.",
  ],
};

export const howItWorks = {
  heading: "How It Works",
  steps: [
    {
      number: "1.",
      title: "Tell us your goal",
      text: "Share your service, location, budget and what you want to improve. A short message is enough to start.",
    },
    {
      number: "2.",
      title: "We check your current setup",
      text: "We review your website, Google presence or adverts where relevant. Then we suggest the simplest useful next step.",
    },
    {
      number: "3.",
      title: "You get a written quote",
      text: "Your quote explains the service, deliverables and price before work starts. For ads, management fees and ad spend are shown separately.",
    },
    {
      number: "4.",
      title: "We build, launch and report",
      text: "We complete the agreed work and report progress in simple language. You will know what was done and what should happen next.",
    },
  ],
};

export const why = {
  heading: "Why UK Businesses Choose udoso Digital Marketing",
  items: [
    {
      icon: "clipboard" as IconKey,
      title: "Clear service scope",
      text: "Every service starts with a clear scope. You know what is included before you approve the work.",
    },
    {
      icon: "chart" as IconKey,
      title: "Simple reporting",
      text: "Reports focus on work completed, key numbers from your own accounts and next steps. We do not use fake reviews, fake results or copied dashboard numbers.",
    },
    {
      icon: "chat" as IconKey,
      title: "Built for enquiries",
      text: "Websites, SEO pages and adverts are planned around calls, forms and messages. The aim is to make it easy for customers to contact you.",
    },
    {
      icon: "pin" as IconKey,
      title: "Online UK-wide working",
      text: "udoso Digital Marketing works with businesses across the UK online. Meetings, updates and reports are handled online, so location does not block the work.",
    },
  ],
};

export const offer = {
  heading: "Christmas Offer — 20% Off Service Fees",
  paragraphs: [
    "This Christmas, get 20% off udoso Digital Marketing service fees for web development, mobile app development, SEO, Google Ads management and Meta Ads management.",
    "The discount applies to udoso Digital Marketing service fees only. Google and Meta ad spend is separate and is not discounted. Your final price is confirmed in writing before work starts.",
  ],
  button: { label: "Claim 20% Off", href: offerHref },
};

export const servicesFaqs: FAQ[] = [
  {
    question: "What services does udoso Digital Marketing offer?",
    answer:
      "udoso Digital Marketing offers web development, mobile app development, SEO, Google Ads and Meta Ads for businesses across the UK. You can choose one service or combine services in one plan.",
  },
  {
    question: "Which service should I choose first?",
    answer:
      "Choose the service that matches your main problem. If your website is weak, start with web development. If your website is ready, choose SEO, Google Ads or Meta Ads based on how customers find you.",
  },
  {
    question: "Can I combine services?",
    answer:
      "Yes. Services can be combined when the goal needs it. For example, a new website can be launched with SEO setup first, then Google Ads or Meta Ads can be added later.",
  },
  {
    question: "How much do udoso Digital Marketing services cost?",
    answer:
      "Each project is priced after a short check of your needs. Your final price is confirmed in writing before work starts. For Google Ads and Meta Ads, ad spend is separate from the management fee.",
  },
  {
    question: "What happens after I ask for a quote?",
    answer:
      "We review your goal and current setup, then recommend the simplest service that fits. You receive a written quote with the scope and price before you decide.",
  },
  {
    question: "Do you work with businesses across the UK?",
    answer: "Yes. udoso Digital Marketing works online with businesses across the UK. Meetings, updates and reports are handled online.",
  },
  {
    question: "Should I choose SEO or Google Ads first?",
    answer:
      "Choose SEO for long-term Google visibility that builds over time. Choose Google Ads when you want search visibility while your ads are running and your budget allows it.",
  },
  {
    question: "Should I build a website or a mobile app first?",
    answer:
      "Most businesses should start with a website because it supports search, adverts and enquiries. Build a mobile app when customers need repeat mobile actions such as booking, ordering or account access.",
  },
  {
    question: "Does the Christmas offer cover ad spend?",
    answer:
      "No. The Christmas offer gives 20% off udoso Digital Marketing service fees only. Google and Meta ad spend is separate and is not discounted.",
  },
  {
    question: "Do you guarantee rankings, leads or sales?",
    answer:
      "No. No honest agency can guarantee Google rankings, leads or sales. We focus on clear deliverables, correct tracking where available and simple reporting.",
  },
];

export const finalCta = {
  heading: "Ready to Choose Your Service?",
  text: "Tell us your goal and budget. We will recommend the simplest service for your business and confirm the price in writing.",
  primary: { label: "Get a Quote", href: "/contact/" },
  secondary: { label: "Compare Services", href: "#compare-services" },
};
