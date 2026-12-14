import type { LocalPage } from "./types";

/** Blocks shared by pages of the same service. Each page still has its own intro, local, areas and FAQs. */

export const webIncludes = (place: string, extras?: LocalPage["includes"]["items"]): LocalPage["includes"] => ({
  heading: "What a udoso Digital Marketing Website Includes",
  intro: `Every quote lists the exact pages and features before work starts. Most ${place} business websites include the items below.`,
  items: [
    { icon: "phone", title: "Mobile-first design", text: "Pages are designed for phones first, then tablets and desktops, so local customers can read and act quickly." },
    { icon: "call", title: "Call and WhatsApp buttons", text: "Clear buttons let customers call or message you in one tap, from every page." },
    { icon: "pin", title: "Local SEO basics", text: "Page titles, headings, business details and structured data that help Google understand your services and the areas you cover." },
    { icon: "search", title: "Google Business Profile link-up", text: "Your website and Google Business Profile point to each other with the same business details, where you give us access." },
    ...(extras ?? [
      { icon: "chart", title: "Enquiry tracking", text: "Calls, WhatsApp clicks and form messages can be tracked in Google Analytics so you can see what the website brings in." },
      { icon: "code", title: "Fast, secure set-up", text: "Secure hosting, an SSL certificate and image settings that keep pages quick to load. Your domain stays in your name." },
    ]),
  ],
});

export const webHow: LocalPage["how"] = {
  heading: "How It Works",
  steps: [
    { title: "Tell us about your business", text: "Send your business name, services, the areas you cover and any website you like. A short WhatsApp message is enough." },
    { title: "Get a written plan and price", text: "We list the pages, features and timeline in writing. Nothing starts until you are happy with the plan." },
    { title: "We design and build", text: "You see the design before launch and can ask for changes. We write or tidy the page text with you." },
    { title: "Launch and check", text: "We launch, connect Google Search Console and Analytics, and test calls, forms and buttons on real phones." },
  ],
};

export const webPricing = (place: string): LocalPage["pricing"] => ({
  heading: `How Much Does a Website Cost in ${place}?`,
  paragraphs: [
    "The price depends on what your business needs. A simple five-page website for a local trade costs less than a website with online booking, payments or many service and location pages.",
    "There are no hidden fees. Your price, what is included and any monthly costs such as hosting are confirmed in writing before work starts.",
  ],
  factors: [
    "Number of pages",
    "Design and branding needs",
    "Features such as booking, payments or quote forms",
    "Who writes the page text",
    "Local SEO and Google Business Profile scope",
    "Hosting and ongoing support",
  ],
});

export const seoIncludesLocal = (place: string): LocalPage["includes"] => ({
  heading: `What Our ${place} SEO Service Includes`,
  intro: "Every SEO plan confirms the exact scope in writing. Most local SEO plans cover the items below.",
  items: [
    { icon: "code", title: "Technical SEO audit and fixes", text: "We check indexing, page speed, broken links, duplicate pages and mobile issues, then fix what the audit finds." },
    { icon: "search", title: "Local keyword research", text: `We find the searches ${place} customers use for your services, including "near me" and area searches, and map each one to the right page.` },
    { icon: "layers", title: "Service and area pages", text: "We improve titles, headings, page text and internal links so each page clearly matches one service and the areas you really serve." },
    { icon: "pin", title: "Google Business Profile", text: "Categories, services, photos, posts and review requests, so you have a better chance of showing in the map results. Included where access is agreed." },
    { icon: "clipboard", title: "Local citations", text: "Your business name, address and phone number listed the same way on trusted UK directories, so Google sees one consistent business." },
    { icon: "chart", title: "Monthly reports", text: "Plain-English reports from your own Search Console and Analytics data: work done, changes in visibility and next steps." },
  ],
});

export const seoHow: LocalPage["how"] = {
  heading: "How It Works",
  steps: [
    { title: "Tell us your goal", text: "Send your website, services and the areas you want more customers from." },
    { title: "Audit and keyword map", text: "We check the website and competitors, then map target searches to pages. You get the plan and price in writing." },
    { title: "Fix and improve", text: "We fix technical issues, improve pages and set up your Google Business Profile and citations." },
    { title: "Report every month", text: "You get a short monthly report with work completed, changes and what comes next." },
  ],
};

export const seoPricingLocal = (place: string): LocalPage["pricing"] => ({
  heading: `How Much Does SEO Cost in ${place}?`,
  paragraphs: [
    "SEO pricing depends on how competitive your searches are and how much work your website needs. A trade covering one town needs less work than a business competing across a whole city.",
    "We confirm in writing whether your plan is a one-off fix, a monthly service or both, before any work starts.",
  ],
  factors: [
    "Competition for your target searches",
    "Website size and technical condition",
    "Number of services and areas",
    "Page writing needed",
    "Google Business Profile and citation work",
    "Reporting and access available",
  ],
});

export const relatedFromWeb: LocalPage["related"]["items"] = [
  { icon: "search", title: "SEO", text: "Technical fixes, page improvements and local SEO to help customers find you on Google.", href: "/services/seo/", label: "Explore SEO" },
  { icon: "target", title: "Google Ads", text: "Search adverts shown to local people who are looking for your service now.", href: "/services/google-ads/", label: "Explore Google Ads" },
  { icon: "megaphone", title: "Meta Ads", text: "Facebook and Instagram adverts aimed at local enquiries and calls.", href: "/services/meta-ads/", label: "Explore Meta Ads" },
  { icon: "phone", title: "Mobile App Development", text: "Simple iOS and Android apps for booking, ordering and customer contact.", href: "/services/mobile-app-development/", label: "Explore Mobile Apps" },
];

export const relatedFromSeo: LocalPage["related"]["items"] = [
  { icon: "code", title: "Web Development", text: "Fast, mobile-friendly websites built with SEO basics from day one.", href: "/services/web-development/", label: "Explore Web Development" },
  { icon: "target", title: "Google Ads", text: "Get seen on Google straight away while your SEO builds.", href: "/services/google-ads/", label: "Explore Google Ads" },
  { icon: "pin", title: "SEO in Dudley", text: "Local SEO for Dudley, Stourbridge, Halesowen and Brierley Hill businesses.", href: "/seo-agency-dudley/", label: "Explore Dudley SEO" },
  { icon: "search", title: "SEO Services UK", text: "How our SEO service works, what it includes and how we report.", href: "/services/seo/", label: "Explore SEO" },
];

export const ownershipFaq = {
  question: "Will I own my website and domain?",
  answer:
    "Yes. Your domain, website content and business accounts stay under your control. We set everything up openly, so you always know what you own.",
};

export const guaranteeFaq = {
  question: "Can you guarantee first place on Google?",
  answer:
    "No. No honest agency can guarantee rankings, because Google decides them. We improve the things that help, such as technical health, page quality and local signals, and report progress clearly.",
};
