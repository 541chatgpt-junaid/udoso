/**
 * /services/mobile-app-development/ page copy. Source of truth:
 * udoso-mobile-app-development-page-content.md (repository root). Copy is used exactly as written.
 * Do not add prices, timelines, reviews, ratings, client counts, results, download numbers,
 * store-approval guarantees, team claims or contact details that are not in that file.
 *
 * SEO link: the content file lists /services/seo-services/, which is only a permanent redirect.
 * The working canonical SEO route is /services/seo/, so this page links there directly.
 */
import { offerHref } from "@/config/site";
import type { IconKey } from "@/components/Icon";
import type { FAQ } from "./services";

export const maMeta = {
  title: "Mobile App Development UK | udoso Digital Marketing",
  description:
    "iOS and Android apps for UK businesses, from feature planning and testing to App Store and Google Play launch. Clear scope and a written quote.",
  ogTitle: "Mobile App Development UK | udoso Digital Marketing",
  ogDescription: "iOS and Android app development for UK businesses, with clear scope, testing and launch support.",
  path: "/services/mobile-app-development/",
};

export const maHero = {
  eyebrow: "Mobile App Development for UK Businesses",
  h1: "Mobile App Development Services UK",
  paragraphs: [
    "udoso Digital Marketing designs and builds mobile apps for businesses across the UK. We work online, with clear feature planning and a written quote before work starts.",
    "Your app will focus on the actions customers need most, such as booking, ordering, account access or contacting your business.",
  ],
  primary: { label: "Get a Quote", href: "/contact/" },
  secondary: { label: "View Services", href: "/services/" },
  panelLabel: "Example app screens",
  /** Hero app panel alt text from the image plan; matches the visible booking and contact screens. */
  panelAlt: "Example mobile app screens for booking and customer contact",
};

export const maDirect = {
  heading: "What Is udoso Digital Marketing Mobile App Development?",
  paragraphs: [
    "udoso Digital Marketing mobile app development is a service for UK businesses that need an iOS app, an Android app or both. We plan the key features first, then design, build and test the app around your business process.",
    "Features such as bookings, orders, customer accounts, payments and notifications are included only where they are agreed in your written plan. Store approval is decided by Apple and Google, not by udoso.",
  ],
  processAlt: "Mobile app steps from idea to launch",
};

export const maWho = {
  heading: "Who Is This Service For?",
  paragraphs: [
    "This service is for businesses whose customers need repeat mobile actions. Examples include booking appointments, placing orders, managing accounts or receiving service updates.",
    "It can also fit businesses that need a simple internal app for staff tasks. If customers only need information and a contact form, a website may be the simpler first step.",
  ],
};

export const maTypes = {
  heading: "Apps We Can Build",
  items: [
    {
      icon: "clipboard" as IconKey,
      title: "Booking apps",
      text: "Booking apps help customers choose a service, date and time from their phones. The exact booking rules and reminders are confirmed in your plan.",
    },
    {
      icon: "layers" as IconKey,
      title: "Ordering apps",
      text: "Ordering apps help customers browse items, place orders and follow simple order steps. Payment and delivery features are quoted by scope.",
    },
    {
      icon: "chat" as IconKey,
      title: "Customer account apps",
      text: "Account apps give customers a personal area for bookings, orders or service history. Data, login and admin needs are confirmed before build.",
    },
    {
      icon: "check" as IconKey,
      title: "Internal business apps",
      text: "Internal apps support staff tasks such as job updates, checklists or service records. Access rules and data storage are planned before development.",
    },
  ],
};

export const maIncludes = {
  heading: "What Our Mobile App Development Service Includes",
  intro:
    "Every app quote confirms the platforms, screens and features before work starts. The standard service scope covers the core items below.",
  items: [
    {
      icon: "clipboard" as IconKey,
      title: "App planning",
      text: "We confirm who will use the app, what they need to do and which features come first. This keeps the first version focused and clear.",
    },
    {
      icon: "phone" as IconKey,
      title: "iOS and Android design",
      text: "We design simple app screens for iOS and Android. The design focuses on clear buttons, readable text and short customer journeys.",
    },
    {
      icon: "code" as IconKey,
      title: "App build",
      text: "We build the agreed app screens and features for the platforms in your plan. Backend, payment and admin features are included only where the written plan confirms them.",
    },
    {
      icon: "check" as IconKey,
      title: "Testing",
      text: "We test the agreed customer journeys before launch. You review the app and report issues through the approval process agreed in your plan.",
    },
    {
      icon: "arrow" as IconKey,
      title: "Launch support",
      text: "We help prepare the app for the App Store and Google Play. You need your own Apple and Google developer accounts, and store fees are separate.",
    },
  ],
};

export const maNeed = {
  heading: "What We Need From You",
  paragraphs: [
    "To quote and build your app, we need your business name, app goal, target users and must-have features. A logo, brand colours, text and service details help us plan accurately.",
    "You also need to provide feedback during design review and testing. For launch, you need your own Apple and Google developer accounts unless another arrangement is agreed in writing.",
  ],
};

export const maPricing = {
  heading: "How Mobile App Pricing Works",
  paragraphs: [
    "Your price depends on platforms, screens, features, accounts, payments, backend needs and testing scope. A simple app with a few screens needs less work than an app with accounts, orders and admin tools.",
    "Your final price is confirmed in writing before work starts. The quote explains what is included, what is not included and which third-party fees are separate.",
  ],
  costGuide: {
    label: "Read our guide: How much does it cost to build an app in the UK?",
    href: "/blog/how-much-does-it-cost-to-build-an-app-uk/",
  },
  listTitle: "What affects your quote:",
  factors: [
    "iOS, Android or both platforms",
    "Number of screens and user journeys",
    "Bookings, orders or customer accounts",
    "Payments, notifications and integrations",
    "Backend, database and admin needs",
    "Testing, launch and support scope",
  ],
};

export const maHow = {
  heading: "How It Works",
  steps: [
    {
      number: "1.",
      title: "Tell us your app idea",
      short: "Idea",
      icon: "chat" as IconKey,
      text: "Tell us who will use the app and what they need to do in it. A short message with your business name and goal is enough to start.",
    },
    {
      number: "2.",
      title: "Plan and price",
      short: "Plan",
      icon: "clipboard" as IconKey,
      text: "We plan the key features first and confirm the scope and final price in writing. The timeline is agreed after the scope is clear.",
    },
    {
      number: "3.",
      title: "Design and build",
      short: "Build",
      icon: "code" as IconKey,
      text: "We design the app screens, then build the agreed features. You review the design and test builds through the agreed approval process.",
    },
    {
      number: "4.",
      title: "Launch and support",
      short: "Launch",
      icon: "phone" as IconKey,
      text: "We help prepare the app for the App Store and Google Play. Updates and improvements after launch are agreed separately unless your plan includes support.",
    },
  ],
};

export const maTesting = {
  heading: "Testing and Approval",
  paragraphs: [
    "Testing checks the main customer journeys, buttons, forms and account steps in your plan. You review test builds and report issues before launch.",
    "Approval steps and revision scope are confirmed in your written plan. This keeps design changes, bug fixes and new features clear before launch.",
  ],
};

export const maStores = {
  heading: "App Store and Google Play Launch",
  paragraphs: [
    "We help prepare your app listing and launch files for the App Store and Google Play. You need your own Apple and Google developer accounts for store submission.",
    "Apple and Google decide app approval. Store fees and other third-party fees are separate from udoso Digital Marketing service fees.",
  ],
};

export const maAfter = {
  heading: "After Your App Launches",
  paragraphs: [
    "After launch, app updates, new features and improvements are agreed separately unless your plan includes support. Store policy changes and operating system updates may also need maintenance work.",
    "Tell us what support you need before the quote. We will confirm update scope, ownership and account access in writing.",
  ],
};

export const maFaqs: FAQ[] = [
  {
    question: "How much does a mobile app cost?",
    answer:
      "The price depends on platforms, screens, features, accounts, payments, backend needs and testing scope. Your final price is confirmed in writing before work starts.",
  },
  {
    question: "How long will my app take?",
    answer:
      "The timeline is agreed in writing after the scope is confirmed. It depends on features, design approval, testing feedback and store review, so we do not publish one fixed time for every app.",
  },
  {
    question: "Do you build apps for iOS and Android?",
    answer:
      "Yes. udoso Digital Marketing can plan apps for iOS, Android or both. Your written plan confirms the platforms, screens and features before build starts.",
  },
  {
    question: "Can my app take bookings or orders?",
    answer:
      "Yes, where bookings or orders are agreed in your plan. Booking rules, payment needs, notifications and admin access are confirmed before development.",
  },
  {
    question: "Will you help publish my app on the App Store and Google Play?",
    answer:
      "Yes. We help prepare the app for the App Store and Google Play. You need your own developer accounts, store fees are separate, and Apple and Google decide approval.",
  },
  {
    question: "What do I need to provide?",
    answer:
      "Provide your business details, app goal, target users, logo, text and must-have features. You also need to review designs, test builds and provide store account access for launch.",
  },
  {
    question: "Who owns the app and code?",
    answer:
      "Ownership, code access, data access and account control are confirmed in your written plan. Confirm these points before work starts so launch and support responsibilities are clear.",
  },
  {
    question: "What support do I get after launch?",
    answer:
      "Launch support covers the agreed store preparation steps. Updates, new features and improvements after launch are agreed separately unless your plan includes support.",
  },
];

export const maRelated = {
  heading: "Related Services",
  items: [
    {
      icon: "code" as IconKey,
      title: "Web Development",
      text: "Mobile-friendly business websites and landing pages with clear contact options.",
      link: { label: "Explore Web Development", href: "/services/web-development/" },
    },
    {
      icon: "search" as IconKey,
      title: "SEO Services",
      text: "Technical fixes, page improvements and reporting to help you appear on Google.",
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

export const maFinal = {
  heading: "Ready to Start With Mobile App Development?",
  text: "Send your business name, location and app goal. We will recommend the simplest app scope and confirm the price in writing.",
  primary: { label: "Get a Quote", href: "/contact/" },
  secondary: { label: "View Services", href: "/services/" },
  offer: {
    title: "Christmas Offer — 20% Off Service Fees",
    text: "The discount applies to udoso Digital Marketing service fees only. Google and Meta ad spend, store fees and other third-party fees are separate and are not discounted.",
    button: { label: "Claim 20% Off", href: offerHref },
  },
};
